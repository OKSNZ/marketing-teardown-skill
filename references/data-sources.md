# Data sources

I run the paid lookups through looot (looot.ai), a pay-per-call data gateway, because one account covers every source below. Any provider with the same data will do. Provider names and prices change, so search the catalogue for the job each time and check the price before the first run. Never guess an endpoint name.

## What each lane needs

| Job | What I use it for | Providers I have used | Rough cost per call |
|---|---|---|---|
| Google results for a query, set to a country | Live buyer searches; finding rivals; finding retailer listings | Serper | Fractions of a cent |
| News search | Press in the last 12 months | Serper | Fractions of a cent |
| Keyword search volume, by country | Brand demand against rivals, with history | DataForSEO | About a cent or less |
| Ranked keywords for a domain | Organic footprint and brand share of traffic | DataForSEO Labs | About a cent |
| Backlink summary and referring domains | Link patterns | DataForSEO | About a cent |
| ChatGPT and Gemini answers, set to a country | Whether the brand is named, and which sources are cited | Cloro | A cent or two |
| Google Ads Transparency | Advertiser name, creatives, first and last shown dates | SearchAPI | Fractions of a cent |
| Meta ad library | Active ads, start dates, copy, landing URLs | SearchAPI | Fractions of a cent |
| TikTok and Instagram profiles and recent posts | Followers, posting pace, engagement | TikHub, ScrapeCreators | About 0.1 to 0.2 cents |
| A page as clean text | Policy pages, product pages, press articles | Any free page reader | Free |

A full three-market teardown has cost me about $0.40 in total.

## Traps I have hit

- **Search volumes are banded.** 480, 590, 1,300 and so on are buckets. Report them as given and say they are banded. Do not read a small gap as a real difference.
- **Modelled traffic is a model.** Ranked-keyword tools estimate visits from position and volume. Call it modelled every time.
- **AI answer checks run one at a time.** Parallel calls to the same engine fail or queue. Each answer is one sample on one day, so say how many questions were asked.
- **Google text ads come back as images.** Download them and read the copy from the image. That is also how you get the ads into the report.
- **Ad library counts can be capped.** A round number such as 200 or 300 may be the listing limit. Say so.
- **The advertiser is often the parent company.** Search by the brand's domain, then by the legal entity named on the site's terms page.
- **Ad libraries show no spend, targeting or results.** A long-running ad is a hint that it works. It is no more than a hint.
- **Catalogue ads inflate counts.** One brand's 400 ads may be a product feed. Compare creative angles as well as totals.
- **Follower counts are per country account.** Global brands run separate local handles. Check you have the local one.
- **Retailer sites often block automated reads.** Use the search result to confirm a listing exists, record the price as not read, and say so. Do not work round the block.
- **Large responses.** Save them to a file and pull out what you need with a script.

## Free sources worth opening every time

- The site's terms, shipping and returns pages. These name the legal entity, the fulfilment partner and the conditions behind any guarantee.
- The national company register for the local entity.
- The parent company's annual report, for revenue and channel statements about the brand.
- An archived copy of the homepage from six months ago, to see what changed.
- The footnotes under every claim.
