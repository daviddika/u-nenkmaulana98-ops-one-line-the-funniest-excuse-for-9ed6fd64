# u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64

[![u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/daviddika/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/daviddika/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

An entry for [One Line: The Funniest Excuse for Being Late](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64) on make.fun. No traffic, no alarm clock, no oversleeping — this lateness is a domestic dispute. A robot vacuum has left with one shoe, and the remaining shoe is now subject to a custody negotiation nobody asked for and nobody can win. Delivered deadpan, because the alternative is admitting you argued with an appliance and lost.

## The excuse

> Sorry I'm late — my Roomba eloped with my left shoe, and I spent an hour negotiating custody of the right one.

(110 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the excuse from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. Before writing, the program validates the gate: non-blank, exactly one line, 1 to 200 characters.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
