# World Weaver model

Architecture: feed-forward MLP, 16 inputs → 32 ReLU hidden units → 15 logits. It consumes 15 seeded candidate scores plus normalized expedition progression and predicts a biome class. `src/modelWeights.json` contains the trained weights and metadata; the browser computes the layers directly without network inference or a runtime dependency.

Training: `training/train_world_weaver.py` creates 9,000 deterministic synthetic score descriptors, uses 7,200 examples for training and 1,800 held-out examples, and trains for 28 epochs using PyTorch 2.15 CPU. Held-out accuracy: 85.89%, cross entropy 0.4562. `training/evaluate_model.py` checks another 1,800 examples at 81.94% accuracy. The target is the maximum of seeded candidate scores with a small progression-dependent perturbation. This measures imitation of that synthetic rule only; it is not human play data, semantic understanding, or open-ended generative intelligence.

Browser inference maps a seed/coordinate to 15 deterministic candidate scores and feeds the saved MLP. The prediction chooses the biome/topology family. Seeded procedural code creates the rest. Missing or malformed weights fall back to a deterministic class. The solver and local uniqueness archive still validate case/layout acceptance. The model does not author arbitrary case rules.
