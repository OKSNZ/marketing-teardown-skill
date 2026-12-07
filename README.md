# Marketing Teardown

A Claude Code skill by Ollie Kirk-Smith.

Give it a brand's URL and say who the teardown is for. It works out how that brand goes to market, from public evidence only, and writes one report that opens with the strategy and shows the real ads beside rivals' ads.

## What you get

- The go-to-market strategy in a sentence, with the order of moves behind it.
- Three markets read side by side: the brand's home market, the latest market it entered, and yours.
- Its ads as images, beside rivals' ads.
- Brand search demand, buyer search positions and AI answer presence against rivals.
- Unit price at every seller.
- Each proof claim beside what actually sits behind it.
- What the site's code shows: tools, pixels and what the business measures.
- A plain list of what was not checked.

## What you need

- Claude Code.
- A looot.ai account with a few dollars of credit, connected to Claude Code as an MCP server. A full run has cost me about $0.40. Another data provider works if you adapt `references/data-sources.md`.
- Google Chrome and Node 22 or later, for the site code pass.
- Python 3, for two small helper scripts. No packages to install.

## Install

```sh
git clone https://github.com/OKSNZ/marketing-teardown-skill ~/.claude/skills/marketing-teardown
```

For one project only, clone it into that project's `.claude/skills/marketing-teardown` instead. Start a new Claude Code session. To update later, run `git pull` in that folder.

## Use

```
Run a marketing teardown on https://example.com for a brand competing in Australia.
```

Say who the reader is and where they compete. Set a data budget if you want one other than $1.

## What is in the folder

| File | Purpose |
|---|---|
| `SKILL.md` | The method and its rules |
| `references/lane-briefs.md` | The research briefs, ready to fill in |
| `references/site-code-pass.md` | How to read a site's tracking and tools in a browser |
| `references/report-structure.md` | The report's order and writing rules |
| `references/data-sources.md` | The data each lane needs, with the traps |
| `scripts/cdp_read.mjs` | Reads one page in headless Chrome and saves what matters |
| `scripts/gtm_events.py` | Reads a public tag manager container |
| `scripts/shopify_pixels.py` | Lists a Shopify store's installed pixels |

## Limits

This reads public pages and public ad libraries. It does not log in anywhere, and it does not work round bot checks or paywalls. Ad libraries show no spend or results, search volumes are banded, and AI answers are single samples. The report says so wherever it matters.

Check your data provider's terms before selling access to the tool itself. Selling the reports you produce is a different matter.

## Licence

MIT. See `LICENSE`.
