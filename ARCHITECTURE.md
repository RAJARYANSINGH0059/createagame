# Architecture

- `src/engine.ts`: seeded randomness, World Weaver inference, deterministic descriptors, chunk coordinates, case generation and finite puzzle validation.
- `src/archive.ts`: IndexedDB region and case archives, SHA-256 region fingerprint rejection, deterministic revisit and versioned export.
- `src/World.tsx`: terrain mesh construction, five landmark families, both observers’ nearby chunk streaming, player movement, gate tool response and lighting.
- `src/App.tsx`: expedition/save state, tool interaction, case feedback, co-op roles, map, Codex, and history export.
- `src/modelWeights.json`: trained MLP weights consumed locally.
- `training/`: deterministic synthetic dataset, local CPU training and independent evaluation scripts.

Runtime dependencies are React, Three.js, React Three Fiber, Drei, and lucide-react. No external API key, model endpoint, or multiplayer backend is used. Google Fonts are optional and have system fallbacks.
