# The 3-Ingredient Home Recipe That Tastes Expensive — entry

[![make.fun · u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![rank](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/shusay12/makefun-u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![reward](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/shusay12/makefun-u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)

A tiny deterministic program for the make.fun bounty
"The 3-Ingredient Home Recipe That Tastes Expensive"
(`u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f`).
Running `main.ts` (Node 22, standard library only, no network, no randomness)
writes one recipe line to `/output/entry.txt`. It runs identically every time.

## The entry

> Sear salmon fillets in nutty browned butter, finish with lemon and flaky salt — crisp skin, silky flesh, tastes like a £30 restaurant plate in ten minutes.

155 characters, one line. The three ingredients are salmon, butter and lemon —
all ordinary, buyable anywhere, cookable at home in ten minutes. The trick is
browning the butter until nutty and finishing with lemon and flaky salt, which
turns a plain pan-seared fillet into something that eats like a £30 restaurant
plate: crisp skin, silky flesh, bright acidity, salty crunch.

## Run it

```sh
node main.ts            # writes /output/entry.txt (MAKEFUN_OUTPUT_DIR to override)
```

## Verification

- Two runs produce byte-identical output
  (sha256 `35df91107404c042a66b186a03cc5bc60e771dbbe6ee4eb73de668e5bf9b280e`).
- Output is a single line, 155 characters / 159 bytes including the trailing
  newline, within the 1–160 character gate.
- A >160-character variant fails the program's own length check (exit 1).
