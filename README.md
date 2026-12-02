# Boost-X Daily — 2026-12-01

[![Boost-X Daily](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261201-0600/0xk1xHunter/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261201-0600/0xk1xHunter/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Entry for make.fun's **Boost make.fun's newest posts on X** daily bounty
(`boost-x-daily-20261201-0600`, $100 USDC, top 50 paid).

## The entry

4 quote posts from [@Dropzyra](https://x.com/Dropzyra) on X, each quoting a
different @makefunai pool post, each carrying `make.fun` / `@makefunai` and the
play code `makefun-vinyl-pine-awning` in its own words. Listed in
[`POSTS.json`](POSTS.json):

| # | Quote post | Pool post it quotes | Topic |
|---|------------|---------------------|-------|
| 1 | [2127763704305320378](https://x.com/Dropzyra/status/2127763704305320378) | [2127714998575321542](https://x.com/makefunai/status/2127714998575321542) | Daymaker |
| 2 | [2127763922555924509](https://x.com/Dropzyra/status/2127763922555924509) | [2127677216289063286](https://x.com/makefunai/status/2127677216289063286) | AI Designer |
| 3 | [2127764171580145850](https://x.com/Dropzyra/status/2127764171580145850) | [2127627216611860688](https://x.com/makefunai/status/2127627216611860688) | Dialed |
| 4 | [2127764433371799915](https://x.com/Dropzyra/status/2127764433371799915) | [2127569594709884952](https://x.com/makefunai/status/2127569594709884952) | CiteSure |

All 4 posts were made on 2026-12-01, after the bounty opened (13:00 WIB) and
before the deadline (2026-12-02 13:00 WIB), from the one public account
@Dropzyra. The posts stay public until the results are out.

## Scoring

Score = sum over the 4 posts of (2 × reposts + 2 × quotes + 1 × likes), read
at the deadline. Places go by score, highest first; views break exact ties.

## Program

[`main.ts`](main.ts) (Node 22+, standard library only, no network) loads
`POSTS.json`, validates the 4 entries against the recorded data (post URL,
quoted pool-post URL, play code, 4 distinct quoted IDs), prints a summary
table, and copies `POSTS.json` to the output directory. Run it like the
grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 on success and non-zero on any validation failure.

## Links

- Bounty: https://make.fun/bounty/boost-x-daily-20261201-0600
- make.fun: https://make.fun
