# Testing

Vitest checks 128-bit seed shape, same-input determinism, coordinate variation, all 15 biome classes, five topology families, five weather states, bounded features and landmarks, missing-model fallback, negative chunk math, 3×3 chunk bounds, shared-edge height samples, 300 generated case validations, all 36 solution combinations, varied case fingerprints, wrong-state rejection, and reward scaling.

Offline model validation: 9,000 synthetic examples (7,200 training / 1,800 held-out), 28 CPU epochs, 85.89% held-out accuracy and 81.94% independent evaluation accuracy. Metrics describe the synthetic target task only.

Run `npm run test`, `npm run build`, or `npm run check`. Browser checks covered desktop and narrow viewport layouts, new/resumed expeditions, challenge-save isolation, startup-disabled controls, both observers crossing chunk boundaries, both clue roles and tool permissions, all five tools, wrong and correct gate states, score/Codex updates, challenge seeds, map, archive download including case records, and runtime console errors. A real mobile device, long-duration memory profiling, cross-device uniqueness, accessibility audit, and external-player testing remain outstanding.
