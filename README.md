# Turkey Run — Escape Thanksgiving!

[![make.fun](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/haidildariell/turkey-run-game-v1/rank.svg)](https://make.fun/bounty/turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/haidildariell/turkey-run-game-v1/reward.svg)](https://make.fun/bounty/turkey-run-game-01)

https://make.fun/bounty/turkey-run-game-01

You are a turkey. Farmer Gus wants you for Thanksgiving dinner. Run!

## How to play

- **Space / Click** — jump (press again mid-air for a double jump)
- **Down / S** — duck under the flying carving knife
- **R** — restart after you are caught or escape
- **M** — mute the sound

Dodge the red-hot **OVEN** (jump it) and the **CARVING KNIFE** (duck it, or dodge the falling one). Grab **CORN** (+50) and **FEATHERS** (+25) to build your score and combo. You have 3 hearts — every hit lets Farmer Gus close in. Survive **3000 m** through the farmyard, the cornfield and the kitchen to **ESCAPE**. Get caught three times and you are dinner.

## Run it

```sh
node serve.ts
# open http://localhost:8080/
```

No network, no build step, no libraries — vanilla JS + canvas, all art drawn in code. Sound is synthesized with WebAudio.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
