# ODD SIGNAL — The Unwritten Frontier

**Explore the rules reality forgot to write.** Odd Signal is a local-first, procedural 3D exploration and puzzle game about coordination failures caused by fragmented information and conflicting assumptions.

## Play

Production: [odd-signal-frontier.vercel.app](https://odd-signal-frontier.vercel.app/)

Continue a saved run, start a fresh expedition, or open a challenge link. Walk with **WASD** and experiment with five tools: Echo Lens, Resonance Probe, Gravity Shifter, Prism, and Chrono Marker. Every signal gate has three hidden settings. The tools reveal different evidence and alter the 3D gate. Test the combination, open the gate, earn shards, and add its rule to the Codex. Walk past a chunk edge to stream the next deterministic region.

Turn on **Dual Observer** for local shared-keyboard exploration: Observer A uses WASD, Observer B uses arrow keys. Their tool ownership and clue permissions are asymmetric; A can reveal the rule and gravity notes, B can reveal the spectrum note. Both players’ nearby regions stream, and a shared camera follows them while keeping them close enough to explore together. Challenge links carry an expedition seed and coordinates.

## Screenshots and gameplay video

The captioned gameplay tour below is an animated GIF assembled from live gameplay captures. Its subtitles describe the goal visible in each scene: starting an expedition, surveying a gate, testing a clue with Echo Lens, and checking the streamed neighborhood in the atlas.

![Captioned Odd Signal gameplay tour: start an expedition, observe a signal gate, test the Echo Lens, and open the world atlas](public/media/odd-signal-captioned-tour.gif)

<p align="center">
  <img src="public/media/odd-signal-title.jpg" alt="Odd Signal title screen with the larger game logo and expedition controls" width="48%" />
  <img src="public/media/odd-signal-gameplay.jpg" alt="Live 3D frontier with a signal gate and case panel" width="48%" />
</p>
<p align="center"><sub>Title screen — start or continue an expedition.</sub> &nbsp; <sub>Frontier — inspect the generated biome and gate settings.</sub></p>

<p align="center">
  <img src="public/media/odd-signal-experiment.jpg" alt="Echo Lens experiment revealing a field note about the resonance anchor" width="48%" />
  <img src="public/media/odd-signal-atlas.jpg" alt="Local atlas showing the active region and streamed neighbors" width="48%" />
</p>
<p align="center"><sub>Experiment — use Echo Lens and read the newly revealed clue.</sub> &nbsp; <sub>Atlas — inspect the active chunk and nearby frontier regions.</sub></p>

## World Weaver

World Weaver is a compact 16→32→15 feed-forward classifier trained locally with PyTorch on 9,000 synthetic seed-score descriptors (7,200 train, 1,800 held-out; 28 epochs). It predicts one of 15 biome classes from 15 seeded candidate scores and expedition progression. The checked-in JSON weights are used for browser inference. Held-out accuracy was 85.9%; an independent 1,800-example check reached 81.9%. These are synthetic-data metrics, not evidence of human-level world design. The model proposes the biome; deterministic geometry and the puzzle validator remain authoritative. Invalid or missing weights fall back to a deterministic biome choice.

Regenerate/evaluate locally with `python training/train_world_weaver.py` and `python training/evaluate_model.py` (PyTorch required only for training). The deployed game uses bundled JSON weights and makes no inference API calls.

## Generation and memory

Each expedition seed is 128-bit and created with Web Crypto. Chunk coordinates and seed determine the terrain and descriptor. The player loads a 3×3 chunk neighborhood; moving away unmounts old geometry. Terrain heights derive from one continuous coordinate function, so chunk edges share height samples. Fifteen biome families alter landmark geometry, palette, weather and case descriptor.

IndexedDB stores accepted descriptors by expedition coordinate and SHA-256 structural fingerprint. A fingerprint already present in the local archive is rejected and regenerated with a salted candidate. The versioned archive exports both region and puzzle-case fingerprints and is local to this browser profile. This prevents a stored local environment repeat; it cannot guarantee uniqueness across other devices. Finite browser storage also cannot hold an infinite record, so export the history archive before clearing site data.

## Cases and progression

Each generated gate combines a resonance value (3 choices), gravity vector (4), and spectrum (3): 36 possible combinations. A deterministic enumerative solver verifies one reachable target before a case is shown. Five narrative families and ten named case titles rotate through the stream. Difficulty rises with solved cases and distance, capped at tier 10. Gate rewards add signal shards and a Codex entry. Progress is saved in localStorage; region fingerprints are saved separately in IndexedDB.

## Run locally

```sh
npm install
npm run dev
npm run test
npm run build
```

## Controls

- Observer A: WASD.
- Observer B in Dual Observer: arrow keys.
- Tool buttons: mouse, touch, or keyboard focus and Enter/Space.
- Case gates: **TEST THE GATE** after aligning the three anchors.
- Atlas, Codex, and World History: top-right buttons.

## Testing

Vitest covers deterministic generation, all biome and topology labels, bounded chunk neighborhoods, model outputs, terrain edge sampling, case validation, solver reachability, wrong/partial states, and reward scaling. See [TESTING.md](TESTING.md) for the browser audit. No external player study is claimed.

## Limitations

The game streams an endless grid but currently uses one continuous terrain function and five landmark topology families rather than a fully authored ecosystem for each of the 15 biomes. Physics tools affect the gate and puzzle state; there is no general rigid-body sandbox. Local co-op shares one browser and one view; it is not online multiplayer. The solver validates a small three-setting combination puzzle, not arbitrary generated multi-step state graphs. The SVG thumbnail must be converted to PNG/JPG for submission sites that require raster images.

## Credits

Original game writing, procedural geometry, and SVG thumbnail. Icons use lucide-react. Fonts use optional Google Fonts with system fallbacks. No stock media or external game API is used.
