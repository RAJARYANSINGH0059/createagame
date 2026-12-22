# Puzzle system

Each frontier case is a three-anchor alignment: one of three tones, one of four gravity directions, and one of three prism spectra. There are 36 candidate combinations. `solveCase` enumerates the finite search space and returns the unique target combination; `validateCase` confirms each target is in range and the solver finds all three actions before display. A wrong test preserves the current experiment and returns evidence text rather than locking the case.

Five case-family labels and ten named case titles are selected deterministically per descriptor. The three clues describe the generated settings. Echo, Resonance, Gravity and Prism each expose or test relevant evidence. The proof applies to this bounded setting puzzle; it is not a general graph-search solver for arbitrary multi-step physical puzzles.
