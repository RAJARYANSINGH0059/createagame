# SIGNAL//NOISE — THE FOCUS ROOM

A compact 3D browser game about deciding which interruptions deserve your attention. Read the message, look at the surrounding context, then place it in **NOW**, **BATCH**, or **MUTE**. Protecting focus leaves room for the assignment; reflexive switching creates Context-Switch Debt.

## Play

**Live game:** [signal-noise-focus-room.vercel.app](https://signal-noise-focus-room.vercel.app/)

Choose one of three short shifts: **Exam Tomorrow**, **Group Project Chaos**, or **Deadline Storm**. Each has locally authored messages with evidence and a ground-truth best response. The Echo Lens reveals the rationale twice per shift. Focus Mode protects a brief work interval. Your decisions change assignment progress, debt, the room’s atmosphere, and the final score. Your personal best is saved in this browser.

The 3D room is a stylised study diorama. Orbit with pointer drag; use the clearly labeled decision buttons for reliable mouse, keyboard, and touch access. No account, API key, or external game service is needed.

## Technology

React, TypeScript, Vite, Three.js, React Three Fiber, Drei, and lucide-react. No external AI; scenarios and scoring run locally.

## Run locally

```sh
npm install
npm run dev
npm run test
npm run build
```

## Scoring

The score is bounded from 0 to 1,000 and combines completed work, correct decisions, context debt, and messages safely batched. The debt is a game abstraction, not a clinical measure. See [SCORING.md](SCORING.md).

## Validation

Scenario data and decision outcomes are covered by Vitest tests. The room is generated from local geometry and does not require model or texture downloads. See [TESTING.md](TESTING.md).

## Known limitations

The room is an interactive 3D scene and can be orbited, while decisions use accessible UI buttons rather than dragging notification objects into physical stations. The Focus Mode timer is short and visual. Audio is not included. No external player study has been conducted. The Devpost thumbnail is provided as SVG; convert it to PNG/JPG for platforms that require raster images.

## Credits

All game writing, scenario data, and geometry are original for this project. Fonts are loaded from Google Fonts with browser fallbacks; gameplay remains usable without them. See [ASSET_CREDITS.md](ASSET_CREDITS.md).
