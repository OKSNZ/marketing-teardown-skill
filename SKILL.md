---
name: marketing-teardown
description: Tear down how a brand goes to market, from public evidence only - its strategy, offer, ads beside rivals' ads, search and AI answer presence, pricing across retailers, proof claims, social, and what its site code reveals about tracking and channels. Use when the user says "teardown", "tear down this brand", "marketing teardown", "GTM teardown", "reverse engineer their marketing", "how does this company get customers", "what is their go-to-market", or gives a competitor's URL and asks what they are doing and where they are weak. Produces evidence files and one report that opens with the strategy. Not for auditing your own site's SEO or conversion rate, and not for writing copy.
---

# Marketing Teardown

A method by Ollie Kirk-Smith for working out how a company actually gets customers, using only what it leaves in public.

I built this because most competitor reviews are channel audits. They tell you a brand has 51 ads and 3,700 followers and stop there. What you need to know is the plan those numbers add up to: how the brand enters a market, in what order, what each channel is for, and what it is leaving undefended. This method gets you there for well under a dollar of data spend.

## What you produce

1. One evidence file per research lane, with a source and date on every figure.
2. One report that opens with the strategy in a sentence, then shows the evidence behind it.
3. The real ads, saved as images and shown beside rivals' ads.

## The rules

These are the difference between a teardown someone can act on and one that reads well and misleads.

- **Strategy first.** If the report cannot say the go-to-market in one sentence, it is not finished. Channel findings are the evidence, not the answer.
- **Show the ads.** Download the creatives and put them beside the rivals'. A line saying "they run 94 Google ads" teaches nobody anything.
- **Three markets, not one.** Read the home market (the mature playbook), the most recent market they entered (how they launch), and the reader's own market (where they stand today). Each one corrects the other two.
- **Never invent or estimate a number.** Every figure carries its source and the date pulled. If the data is banded, modelled or sampled, say so beside the figure.
- **Open the source.** Never cite a search result summary. If a page will not open, say so and leave the claim out or mark it unverified.
- **The rendered page wins.** A text fetch cannot see the buy box. For price, pack size and the default purchase option, trust a real browser over any scrape.
- **A miss is not proof.** An ad library returning nothing does not mean no ads. Try the parent company and other domains, then report "none found".
- **Mark every inference.** Facts and readings must be tellable apart at a glance.
- **Stay outside the fence.** Public pages and public libraries only. Never work round bot protection, logins or paywalls.
- **Cap the spend before you start.** Set a dollar cap per lane and keep a running tally.

## Before you start

You need three things. If the user has given them, do not ask again.

1. **The subject:** a brand and its main URL.
2. **The reader:** who the teardown is for and where they compete. This sets which market matters most and how the takeaways are framed. If you do not know what the reader sells, say what you assumed.
3. **A data budget.** The default is 1 US dollar in total. A full three-market run costs about 40 cents.

Pick 4 or 5 rivals from the live search results in each market. Do not carry one market's rivals into another: the brands that matter in the UK are not the ones that matter in Australia.

Set-up is in `README.md`. The data each lane needs, with prices and traps, is in `references/data-sources.md`.

## The method

### 1. Free first look (5 minutes)

Read the homepage and one product or pricing page with a plain page reader. Note the platform, the headline claim, the offer, and who owns the brand. Check whether the brand runs other country sites. This costs nothing and shapes the lane briefs.

### 2. Three lanes in parallel

Hand each lane to its own research agent, with one output file each and a dollar cap. The full briefs are in `references/lane-briefs.md`. Fill in the brand, market, rivals and file paths, then launch all three at once.

| Lane | Covers | Output |
|---|---|---|
| A | Brand search demand against rivals, organic footprint, live buyer searches, AI answers, links, content | `sources/A-search-ai-links.md` |
| B | Google and Meta ads beside rivals' ads, TikTok and Instagram, creators and affiliates, press | `sources/B-ads-social-press.md` plus `ads/` images |
| C | Site structure, offer and price ladder, subscription terms, guarantee small print, reviews off site, price at every retailer, company facts from filings | `sources/C-site-offer-reviews.md` |

One file, one owner. Lanes never edit each other's files.

### 3. Site code pass

While the lanes run, read the site in a real browser yourself. This finds what no data provider sells: the pixels installed, the events the brand measures, the tools it runs, and which purchase option is pre-selected. Steps and scripts are in `references/site-code-pass.md`.

The tag manager container is the richest source. Event names and lookup tables tell you what the business cares about. A site that tracks clicks out to named retailers is telling you its own store exists partly to feed them.

### 4. The other two markets

Once the first market is in, run a narrower pass on each of the other two. Use the same lanes, lighter. For the home market, ask how the brand got big and what exists there that has not reached the newer markets. For the reader's market, ask how far the brand has got and who the local leaders are. Briefs are in `references/lane-briefs.md`.

### 5. Reconcile before you write

Lanes will disagree. Settle each conflict or flag it in the report:

- Text fetch against rendered page: the rendered page wins.
- Headline review counts against the page's own structured data: report both. The gap is usually a finding.
- A claim against its footnote: read the footnote. Sample sizes of 50 to 80 are common behind big percentages.
- A promise against its policy page: read the policy. Guarantees often carry conditions the headline leaves out.
- Own-site price against retailer price: work out the unit price at each seller, and check pack sizes match first.

### 6. Write the report, strategy first

Structure and wording rules are in `references/report-structure.md`. The order is: the strategy, the reader's own market, then the evidence by theme, then takeaways, then limits.

Test the strategy section against the evidence from all three markets. If the reader's market did not follow the pattern you inferred from the first one, say so and revise. That correction is usually the most useful thing in the report.

### 7. Deliver

Publish the report as one page with the ad images inline. Keep the evidence files beside it. Close with what was not checked, what could not be opened, and the total data spend.

## Honesty checks before it goes out

- Could a reader tell every fact from every inference?
- Does every chart say what it measures and which direction is good?
- Is the unit the same on every row of every comparison?
- Have you said what ad libraries do not show (spend, targeting, results)?
- Are private individuals' names left out (reviewers, creators)?
- Does the takeaways section say what it assumed about the reader?
