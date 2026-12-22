# Scoring

The game score at completion is `clamp(0, 1000, round(progress × 6 + correctDecisions × 35 − contextDebt × 2 + correctlyBatchedSignals × 9))`.

- Correct action: NOW adds 18 work points and 5 debt; BATCH adds 22 work points and reduces debt by 3; MUTE adds 22 work points and reduces debt by 2.
- Wrong action: adds 4 work points so the session can recover, while debt rises by 12 for NOW, 8 for BATCH, or 14 for MUTE.
- Work progress and debt are clamped to 0–100. Debt is an intentionally simplified game mechanic, not a measurement of real cognition.
- Correctly batched messages add a small score bonus. The browser stores the best result locally.
