[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/vlovichot/boost-x-daily-20261207-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/vlovichot/boost-x-daily-20261207-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

# boost-x-daily-20261207-2000 — entry

This repository is the entry for the make.fun bounty **boost-x-daily-20261207-2000** ("Boost make.fun's newest posts on X").

## The entry

Four quote posts published from [@sjwlowic](https://x.com/sjwlowic) on X, each quoting a different recent post surfaced by [@makefunai](https://x.com/makefunai):

1. https://x.com/sjwlowic/status/2130104775098384614 — quoting @0xPaulius's Creator Hunter post
2. https://x.com/sjwlowic/status/2130105061326176364 — quoting @gilhildebrand's Subscribr post
3. https://x.com/sjwlowic/status/2130105341132337389 — quoting Meng To's Aura post
4. https://x.com/sjwlowic/status/2130105625669664981 — quoting Simon Jo's Comnyang post

Each post is written in its own words, mentions make.fun and carries the play code `makefun-aqua-motel-cabin`. All four quoted posts were liked.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`), validates that it holds exactly 4 well-formed, mutually distinct X post URLs (`x.com/<handle>/status/<15–20 digit id>`), copies it to `MAKEFUN_OUTPUT_DIR` (default `/output`), reads the copy back and verifies it is byte-identical to the source, then prints each post. It exits 0 when everything checks out and 1 otherwise.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Bounty details

- Prize pool: $100 across 50 paid places (1st place $20)
- Deadline: 2026-12-08T20:00Z (2026-12-09 05:00 JST)
- Results by: 2026-12-22
- Bounty page: https://make.fun/bounty/boost-x-daily-20261207-2000
