#!/usr/bin/env node
// Read one page from a Chrome that is already running with --remote-debugging-port.
// Opens the URL in a new tab, waits for it to settle, saves what a marketer needs
// to a JSON file, then closes the tab. Reads only; it clicks nothing.
//
// Usage: node cdp_read.mjs --url https://example.com/ --out page.json [--port 9333] [--wait 9000]
// Needs Node 22 or later (uses the built-in WebSocket).

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => {
    if (a.startsWith('--')) acc.push([a.slice(2), all[i + 1]]);
    return acc;
  }, [])
);
const port = args.port || '9333';
const url = args.url;
const out = args.out;
const wait = Number(args.wait || 9000);
if (!url || !out) {
  console.error('Usage: node cdp_read.mjs --url <url> --out <file.json> [--port 9333] [--wait 9000]');
  process.exit(2);
}

const base = `http://127.0.0.1:${port}`;

const IN_PAGE = `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  await sleep(${wait});
  window.scrollTo(0, document.body.scrollHeight);
  await sleep(2500);
  window.scrollTo(0, 0);
  const text = (e) => ((e && (e.innerText || e.textContent)) || '').trim().replace(/\\s+/g, ' ');
  const own = location.hostname.replace(/^www\\./, '');
  const hosts = {};
  for (const e of performance.getEntriesByType('resource')) {
    try { const h = new URL(e.name).hostname; hosts[h] = (hosts[h] || 0) + 1; } catch (err) {}
  }
  const ld = [];
  for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const j = JSON.parse(s.textContent);
      const nodes = Array.isArray(j) ? j : (j['@graph'] || [j]);
      for (const n of nodes) {
        const t = n['@type'];
        if (n.aggregateRating) ld.push({ type: t, aggregateRating: n.aggregateRating });
        else if (t === 'Product' && n.offers) ld.push({ type: t, name: n.name, offers: n.offers, gtin: n.gtin || n.gtin13 });
        else if (t === 'FAQPage') ld.push({ type: t, questions: (n.mainEntity || []).map((q) => q.name) });
        else if (t !== 'ImageObject') ld.push({ type: t });
      }
    } catch (err) {}
  }
  const main = document.querySelector('main') || document.body;
  return JSON.stringify({
    url: location.href,
    title: document.title,
    metaDescription: (document.querySelector('meta[name=description]') || {}).content || null,
    headings: [...document.querySelectorAll('h1,h2')].map(text).filter(Boolean).slice(0, 40),
    announcement: [...new Set([...document.querySelectorAll('[class*=announcement],[class*=ticker]')].map(text).filter(Boolean))].slice(0, 4).map((s) => s.slice(0, 240)),
    mainText: main.innerText.split('\\n').map((l) => l.trim()).filter((l) => l && !/^Open media \\d+ in modal$/.test(l)).join('\\n').slice(0, 9000),
    selectedOptions: [...main.querySelectorAll('input[type=radio]:checked')].map((e) => e.name + ' = ' + text(e.closest('label') || e.parentElement).slice(0, 120)),
    dialogs: [...document.querySelectorAll('[role=dialog],[aria-modal=true]')].map((e) => text(e).slice(0, 300)).filter(Boolean).slice(0, 5),
    forms: [...document.forms].map((f) => ({ action: (f.action || '').slice(0, 120), fields: [...f.elements].map((e) => e.name).filter(Boolean).slice(0, 10) })).slice(0, 15),
    outboundLinks: [...new Set([...document.querySelectorAll('a[href^=http]')].map((a) => a.href).filter((h) => !h.includes(own)).map((h) => h.slice(0, 160)))].slice(0, 60),
    thirdPartyHosts: Object.fromEntries(Object.entries(hosts).filter(([h]) => !h.includes(own)).sort((a, b) => b[1] - a[1])),
    thirdPartyScripts: [...new Set([...document.scripts].map((s) => s.src).filter((s) => s && !s.includes(own)).map((s) => s.split('?')[0].slice(0, 180)))],
    inlineScripts: [...document.scripts].filter((s) => !s.src && s.type !== 'application/ld+json').map((s) => s.textContent).join('\\n/*--*/\\n').slice(0, 600000),
    tagManagerIds: Object.keys(window.google_tag_manager || {}).filter((k) => /^(GTM-|G-|AW-|DC-|GT-)/.test(k)),
    localStorageKeys: (() => { try { return Object.keys(localStorage); } catch (err) { return []; } })(),
    sessionStorageKeys: (() => { try { return Object.keys(sessionStorage); } catch (err) { return []; } })(),
    cookieNames: document.cookie.split('; ').map((c) => c.split('=')[0]).filter(Boolean),
    shopify: window.Shopify ? { shop: window.Shopify.shop, theme: window.Shopify.theme, currency: window.Shopify.currency } : null,
    structuredData: ld.slice(0, 30),
  });
})()`;

async function main() {
  let tab;
  try {
    const res = await fetch(`${base}/json/new?about:blank`, { method: 'PUT' });
    tab = await res.json();
  } catch (err) {
    console.error(`Could not reach Chrome on port ${port}. Start it with --remote-debugging-port=${port} first.`);
    process.exit(1);
  }
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = () => reject(new Error('WebSocket error talking to Chrome'));
  });
  let nextId = 0;
  const pending = new Map();
  const waiters = [];
  ws.onmessage = (m) => {
    const r = JSON.parse(m.data);
    if (r.id && pending.has(r.id)) { pending.get(r.id)(r); pending.delete(r.id); }
    if (r.method) for (const w of waiters.filter((x) => x.method === r.method)) w.resolve();
  };
  const send = (method, params = {}) => new Promise((resolve) => {
    const id = ++nextId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
  const once = (method, ms) => new Promise((resolve) => {
    waiters.push({ method, resolve });
    setTimeout(resolve, ms);
  });

  await send('Page.enable');
  const loaded = once('Page.loadEventFired', 45000);
  await send('Page.navigate', { url });
  await loaded;

  // A redirect or a late navigation destroys the page context; try twice.
  let reply;
  for (let attempt = 1; attempt <= 2; attempt++) {
    reply = await send('Runtime.evaluate', { expression: IN_PAGE, awaitPromise: true, returnByValue: true });
    if (reply.result && reply.result.result && typeof reply.result.result.value === 'string') break;
  }
  const result = reply.result;
  try { ws.close(); } catch (err) {}
  await fetch(`${base}/json/close/${tab.id}`).catch(() => {});

  if (!result || !result.result || typeof result.result.value !== 'string') {
    console.error('The page did not return data:', String(JSON.stringify(reply)).slice(0, 400));
    process.exit(1);
  }
  const data = JSON.parse(result.result.value);
  const fs = await import('node:fs');
  fs.writeFileSync(out, JSON.stringify(data, null, 1));
  const blocked = /verif|just a moment|access denied|attention required/i.test(data.title || '');
  console.log(`Saved ${out}`);
  console.log(`Title: ${data.title}`);
  console.log(`Third-party hosts: ${Object.keys(data.thirdPartyHosts).length}; tag manager ids: ${data.tagManagerIds.join(', ') || 'none seen'}`);
  if (blocked) console.log('WARNING: this looks like a bot-check page, not the site. Record it as blocked and move on.');
}

main().catch((err) => { console.error(err.message); process.exit(1); });
