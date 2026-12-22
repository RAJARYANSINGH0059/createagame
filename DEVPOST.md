# Devpost draft

**Project name:** ODD SIGNAL: The Unwritten Frontier

**Elevator pitch:** Explore a procedural 3D universe, test strange physical rules, and combine partial clues to solve gates alone or in local co-op.

**Two sentences:** Group projects and shared tasks often break down because people have incomplete information, conflicting assumptions and difficulty coordinating their decisions. ODD SIGNAL turns this everyday problem into a 3D experimental world where players share discoveries, test hypotheses and combine perspectives to solve challenges.

**Description:** ODD SIGNAL explores a familiar coordination problem: people act on incomplete information and mistake an assumption for a shared fact. In a fractured 3D frontier, each signal gate responds to a tone, a gravity direction and a light spectrum. Players investigate the anchors with five tools, compare clues, test combinations and record solved rules in a local Codex. The world is seeded and streams a bounded neighborhood of chunks while the Observer travels. A compact World Weaver MLP trained on synthetic seed-score descriptors proposes biome families locally; deterministic geometry, a finite case solver and an IndexedDB fingerprint archive remain authoritative. Dual Observer mode shares one browser and gives the two keyboard-controlled Observers different clue permissions. The game uses no hosted inference API or game backend. Model metrics are on synthetic data and do not claim human-level understanding. No external player study is claimed.

**AI mode:** Local synthetic-data-trained World Weaver MLP proposes biome classes from seeded features; bundled weights run in-browser. The deterministic generator and puzzle validator provide fallback and acceptance checks.

**Built with:** React, TypeScript, Vite, Three.js, React Three Fiber, Drei, PyTorch (offline training), Web Audio API, IndexedDB, WebGL.
