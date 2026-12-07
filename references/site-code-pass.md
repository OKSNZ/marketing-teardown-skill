# Site code pass

What the site loads tells you things no data provider sells: which ad channels are wired up, what the business measures, which tools run the funnel, and which purchase option is pushed. It takes about ten minutes and costs nothing.

Everything here reads public pages in a normal browser. It clicks nothing, logs in to nothing and does not try to get past any block. If the page that loads is a bot check, record the site as blocked and stop.

## 1. Start an isolated browser

Use a throwaway profile so none of your own cookies or logins are involved. Check the port is free first.

```sh
curl -s -m 3 http://127.0.0.1:9333/json/version || echo "port free"

# macOS
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --remote-debugging-port=9333 --user-data-dir="$PWD/captures/chrome-profile" \
  --no-first-run --window-size=1440,900 about:blank &
```

On Linux the binary is usually `google-chrome` or `chromium`. On Windows, use the full path to `chrome.exe`.

If the port is already in use, another Chrome is running there. Pick another port and pass `--port` to the script. Do not close a browser you did not start.

## 2. Read the pages that matter

Read the homepage and the best-selling product or the pricing page. Add the cart or a landing page from an ad if the first two raise a question.

```sh
node scripts/cdp_read.mjs --url https://example.com/ --out captures/home.json
node scripts/cdp_read.mjs --url https://example.com/products/best-seller --out captures/product.json
```

Each file holds:

| Field | What it tells you |
|---|---|
| `thirdPartyHosts`, `thirdPartyScripts` | The tools actually loading: email, reviews, chat, loyalty, subscriptions, attribution, session recording |
| `tagManagerIds` | The tag manager container to read in step 3 |
| `localStorageKeys`, `sessionStorageKeys`, `cookieNames` | Tools that leave a named key, such as attribution or chat |
| `selectedOptions` | Which size and purchase option is pre-selected. This is the default the brand wants |
| `mainText` | The offer as a shopper sees it, including prices inside the buy box |
| `structuredData` | The review count and rating the page declares to search engines |
| `dialogs` | Any pop-up that fired, with its offer |
| `outboundLinks` | Retailers, marketplaces, social accounts and sister sites |
| `headings`, `announcement` | The order of the page and the top-bar offer |
| `shopify` | Store handle and theme, if it is a Shopify store |

Compare `structuredData` with the review count shown in `mainText`. When the headline says tens of thousands and the page's own data says a hundred, the headline is borrowed from somewhere else. Find out where.

## 3. Read the tag manager container

The container file is public for any site that uses Google Tag Manager.

```sh
python3 scripts/gtm_events.py GTM-XXXXXXX
```

Read three things:

- **Event names.** These are the actions the business has chosen to measure. Events for retailer clicks, store-finder use or "add to marketplace" show a brand that sends buyers elsewhere on purpose. An event for purchase type shows the subscription split is watched.
- **Lookup tables.** A table mapping country domains to analytics IDs gives you the full list of markets on one template. A table mapping link patterns to labels often names the retailers.
- **Vendor words.** A hint only. A word like "facebook" may sit in a link-click rule, so read the context before calling it a pixel.

## 4. List the pixels (Shopify stores)

```sh
python3 scripts/shopify_pixels.py captures/home.json
```

This prints the store's pixel list with IDs: the ad platforms, analytics, and custom pixels by name. For other platforms, search `inlineScripts` in the JSON for the usual calls (`fbq(`, `ttq.`, `gtag(`, `pintrk(`).

A pixel shows a channel is set up for measurement. It does not show ads are running there. The ad libraries in lane B answer that.

## 5. Close up and write it down

```sh
pkill -f "captures/chrome-profile"
```

Write `sources/D-site-code.md` with: headlines, platform, a table of job against tool, the pixel table, what they measure, the product page read top to bottom, and gaps.

Always state these limits:

- How many pages were read.
- That the session gave no cookie consent, so consent-gated tags may not have fired.
- That a clean session of a few seconds cannot rule out pop-ups on a delay, on exit or for returning visitors.

## If you use REA

REA (Reverse Engineer Anything, `rea-agents` on npm) is worth adding when you want a signed evidence record or need to analyse a site's JavaScript bundle. Point `rea inspect-web-page` at the same debug port with `--include-script-sources`. It keeps first-party scripts only and does not name third-party hosts, which is why the script above exists. REA needs Node 24.
