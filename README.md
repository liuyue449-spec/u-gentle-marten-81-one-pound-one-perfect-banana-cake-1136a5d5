# u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5

[![make.fun · u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/liuyue449-spec/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/liuyue449-spec/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

One Pound, One Perfect Banana Cake — a program that writes one complete
classic banana cake recipe (one pound each of flour, butter, sugar,
eggs and very ripe bananas, every amount also in grams) to
`entry.txt`: oven temperature, pan, ordered mixing and baking steps
with times, doneness signs, two variation ideas and three fail-proof
tips (moist crumb, even rise, banana flavour that comes through).
The text is 990 characters, inside the gate's 1–1000 limit.

## Run it

```sh
node main.ts
```

This writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` when set, otherwise
to `/output/entry.txt`. It self-checks the 1–1000 character gate and
prints the character and byte counts.

## Files

- `main.ts` — the entrypoint; builds the recipe from labelled sections
  and writes it out (Node 22.18+ runs it directly, no install step).
- `LICENSE` — MIT.

## Recipe (what the program writes)

> One Pound, One Perfect Banana Cake — heat oven to 350°F (175°C);
> 1 lb (454 g) each of flour, butter, sugar, eggs and very ripe
> bananas; beat, fold, bake 60–70 min; two variations and three tips.
> The full text is in the output file — 990 characters.

---

Built for the make.fun bounty
[One Pound, One Perfect Banana Cake](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5).
