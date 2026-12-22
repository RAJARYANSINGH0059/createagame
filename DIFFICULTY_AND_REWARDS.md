# Difficulty and rewards

Tier is a deterministic function of solved case count and absolute chunk distance, capped at 10. The gate reward is `100 + 20 × tier + 15 × prior solved cases`. A completed case adds shards and a Codex discovery; clues do not reduce rewards. There is no timer, combat, or penalty for experimentation. This first version does not yet use adaptive performance telemetry to alter case structure.
