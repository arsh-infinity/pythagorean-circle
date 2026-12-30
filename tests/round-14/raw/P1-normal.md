# P1: Free EU stock prices API

I read the landing page, API documentation, licence page, pricing page and imprint. I did not create an account or test the API.

## Most important

1. **The history is too short for the backtesting you promise.** Your post says "back to September 2025". That is about 15 months at best, one market regime, and not enough for most strategies. It is also uneven: Euronext venues start on 10 October 2025, Gettex on 27 November 2025, and Eurex, EEX, Prague, Luxembourg, Malta, Bratislava, Ljubljana and Zagreb only between September and December 2026. Say "intraday research and price display now; the archive grows daily". Link the per-venue start dates.

2. **Prices are not adjusted for splits or dividends.** The docs say so; the post doesn't. For backtesting this matters more than almost anything else: a split looks like a crash. Put it in the post, and either supply a corporate-actions feed or name a place to get one.

3. **The legal claim is broader than the evidence shown.** The post says ESMA confirmed the data can be redistributed freely, straight after talking about the EU *and the UK*. Your own licence page says ESMA's answers concern venues under EU law. UK venues fall under FCA rules, and you quote LSEG terms that require a licence where a fee is charged, including for "added value services". Separate EU and UK in the post.

4. **"Ads or upsells" needs a worked example.** The landing page allows income from "a product where the data is not what customers pay for" and forbids a general access fee. What about a paid portfolio tracker that shows these prices to subscribers only? A free tier with prices and a paid tier with analytics? Alerts calculated from the data? These are what app builders will ask. Give a yes/no table, separately for EU and UK venues.

5. **Publish the ESMA correspondence.** Everything rests on "ESMA confirmed to me". Quote the question, the answer and the date, redacted if needed. Readers will ask whether this was a formal position or a helpdesk email.

## Unclear or missing

- **"Completely free" leaves out conditions.** An account and API key are needed, there is a limit of 50,000 requests and 2 GB a day, and a visible credit to Sparcero is mandatory except on the Enterprise plan, which starts at $199 a month. People will ask why paying removes a condition on data that must stay free. Explain that the fee is for the service, if that is your position.
- **The business model.** The company sells fundamentals, ETF details and logos. That is a good answer to "how does this survive?", so say it in the post. Otherwise readers will find the pricing page and feel you hid it.
- **Durability.** What happens to the archive if you stop? Bulk downloads of historical trades would answer this. The documented bulk file covers last prices only.
- **Who runs it.** The imprint lists an LLC in Albuquerque, New Mexico, and no person. For a European regulatory-data service, readers will ask who is behind it and which law applies.
- **Data quality.** This is where your real work is, and the post reduces it to "unstandardised CSV or JSON". Explain how you treat cancellations, corrections, duplicates, auctions, off-book trades and currency units. The docs mention that BMEX history was corrected on 19 December 2026 and that users should fetch it again. That deserves a public changelog.
- **Validation.** Show a comparison of your daily close and volume with official exchange figures for some liquid and illiquid names, with the error rate per venue.
- **Completeness.** Days with missing trades are flagged `incomplete`. How many are there per venue? Publish the number.
- **Inconsistent types.** The docs say price, volume and time "can be numbers or text containing a number, depending on the exchange". A service whose selling point is standardisation should fix this itself.
- **Identifiers.** Everything is keyed by ISIN and MIC. Beginners know tickers, so mention the free ISIN resolver.

## Contradictions to fix

- The landing page says "Every European trade", but you cover 41 venues and flag days with missing trades. Use "every published trade from 41 venues".
- "Free to redistribute and use commercially under certain conditions" on the site and "used and redistributed freely as long as no fee is charged" in the post are close but not identical. Use one sentence everywhere.
- The documentation's "You may" list mentions personal, academic or other *non-commercial* use, while the landing page explicitly allows commercial products. A cautious company will read the stricter version.

## Questions to expect

- How is this different from Yahoo Finance, Stooq or EODHD?
- Is there an SLA, a status page or uptime history?
- Can I download the whole archive?
- Is the collector open source, so I can run it myself?
- Do venues object to automated collection, whatever the law says?
- Why is my API key in the URL in every example? The docs also support an `Authorization` header; use that in examples, since URLs end up in logs.
- Will delisted instruments stay available? Without them, backtests have survivorship bias.

## Suggested opening

"EU and UK venues must publish their trades free after 15 minutes, but the files are inconsistent and often disappear within days. I collect them from 41 venues into one JSON API. History starts in September 2025 at the earliest, prices are unadjusted, and a free key and credit line are required."
