# Twin Lanterns — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/feifei123111/twin-lanterns-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/feifei123111/twin-lanterns-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two lanterns, two pictures, a handful of quiet lies. Each scene is painted
twice from the same list of props, and the right-hand picture applies a few
small edits — a lantern changes colour, a cat turns around, a star goes out,
a gift grows, a shell washes in. Find them all before your score melts.

Built for the make.fun contest
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## How to play

- **Click either picture** where the two disagree — a gold ring marks the
  find on both pictures and the "still hiding" counter ticks down.
- **Hint** (or `H`) sends ripples out from one unfound difference; three
  per scene, 150 points each.
- A **wrong click** costs 5 seconds and 75 points, with a shake and a red
  cross so you know exactly where you guessed.
- `R` restarts the scene, `1`–`6` jump between scenes, `N` moves on after
  a clear. Mouse and keyboard both work; sound is synthesized live and can
  be muted.

## The six scenes

| # | Scene | Differences |
|---|-------|-------------|
| 1 | Lantern Lane | 5 |
| 2 | Harbour Morning | 6 |
| 3 | Garden Tea Party | 6 |
| 4 | The Bakery Window | 7 |
| 5 | Observatory Hill | 7 |
| 6 | Night Market Finale | 8 |

Every scene ends with a settlement card: stars, time, wrong clicks, hints,
score with a time bonus, and a list of what was hiding where. Cleared
scenes earn a tick on the scene picker and your best score per scene is
kept in `localStorage`.

## How it works

One static file — `game/index.html` — no network, no dependencies, no
images. Each backdrop (dusk lane, harbour, garden, bakery window,
observatory hill, night market) and every prop (lanterns, cats, boats,
teapots, telescopes…) is drawn procedurally on canvas. Because a scene is
data — a prop list plus an edit list — the two pictures are guaranteed to
differ in exactly the stated places, and click detection is exact.

`main.ts` is the Node 22 hand-in: it copies `game/` and `screenshots/` to
the output directory and writes `dossier.json` via `buildDossier` from
`vendor/makefun-game.ts` (copied from the contest kit unchanged).

## License

MIT — see `LICENSE`.
