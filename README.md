# Boost-X — boost-x-daily-20261217-2000

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261217-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261217-2000/Dansam97/boost-x-daily-20261217-2000/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261217-2000/Dansam97/boost-x-daily-20261217-2000/reward.svg)

Entry for the make.fun Boost-X bounty:
[https://make.fun/c/boost-x-daily-20261217-2000](https://make.fun/c/boost-x-daily-20261217-2000)

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. This
repository is a Boost-X entry: it hands in the addresses of up to four posts
on X, each one a quote of or a direct reply to a different recent post from
[@makefunai](https://x.com/makefunai), written in its own words with the
bounty's play code. Places go by engagement score — 2 points per repost and
per quote, 1 point per like, summed over the posts.

## Layout

- `POSTS.json` — the list of X post addresses being entered.
- `main.ts` — Node standard library only; copies `POSTS.json` from
  `MAKEFUN_BOT_DIR` (default `/bot`) into `MAKEFUN_OUTPUT_DIR`
  (default `/output`), creating the output folder if needed. Exit 0 on
  success, exit 1 with a message on stderr if the copy fails.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

Join make.fun with referral code `p62m1pd8`: https://make.fun/?ref=p62m1pd8
