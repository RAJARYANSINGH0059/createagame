# Testing

Vitest checks 128-bit seed shape, same-input determinism, coordinate variation, model class output, bounded features, missing-model fallback, negative chunk math, 3×3 active chunk bounds, height-function repeatability, 300 generated case validations, all 36 solution combinations, wrong-state rejection, and reward scaling.

Offline model validation: 9,000 synthetic examples (7,200 training / 1,800 held-out), 28 CPU epochs, 85.89% held-out accuracy and 81.94% independent evaluation accuracy. Metrics describe the synthetic target task only.

Run `npm run test`, `npm run build`, or `npm run check`. Live/browser checks are manual: app launch, chunk loading, keyboard travel, clue reveal, tool settings, gate response, and UI panels. Long-duration memory profiling, mobile device testing, cross-device uniqueness, accessibility audit, and full co-op playtest remain outstanding.
