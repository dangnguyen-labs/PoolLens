# PoolLens
Solana liquidity research for editors checking a high-volume leaderboard before publication.

## Reproduce the demo
Open index.html in a browser. No server, account, API key or wallet is needed. The included 13 December 2026 snapshot is deliberately frozen so reviewers can reproduce the video. Switch between the 100 and 1,000 SOL floors, then choose No 1h volume and Research brief. Download the note or export the selected pools. Only one table filter operates at once. The colored bar always measures the full sample.

To refresh, install Node.js 20+ and curl, run node refresh.mjs from this folder, then reload index.html. The script fetches both feeds before replacing snapshot.js. On a rate limit, wait and retry. For static hosting, serve this folder as-is. No build step or private keys. Refreshing replaces the example and changes the numbers.

## How CoinGecko API is used
[Data provided by CoinGecko](https://www.coingecko.com/). The [market endpoint](https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=solana) sets the USD cutoff and converts pool reserves into SOL equivalents. The last column before turnover measures relative 24h return in percent as 100 × ((100 + base USD return)/(100 + SOL USD return) − 1). The two feeds have independent update times.

## How Solana is used
[GeckoTerminal](https://api.geckoterminal.com/api/v2/networks/solana/pools) provides actual Solana DEX pool addresses, venues, reserves, volume and price changes. A pool address, rather than a symbol, identifies a row. This is a read-only analysis of one ranked page. No trade execution. Missing reserve or volume excludes a row. Reported zero activity can reflect feed gaps.

## Finding
In the included sample, 10 of 19 pools below a 100 SOL reserve threshold accounted for 52.3% of sampled 24h volume. At 1,000 SOL the share reached 66.4%. The leading pool reported less than five US cents in current reserves. A rolling sum divided by a near-zero snapshot can be enormous. Check pool history before drawing conclusions. These are neither ecosystem-wide figures nor evidence of manipulation.

## Screenshots
![Overview](overview.png)
![Threshold sensitivity](reserves.png)
![Exportable brief](brief.png)

Built during Long Tail in December 2026 with AI coding assistance. Original implementation for Analytics, Data & Media.
