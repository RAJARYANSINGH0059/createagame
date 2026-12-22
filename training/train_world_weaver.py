"""Create synthetic world descriptors and train the local World Weaver classifier."""
from pathlib import Path
import json, random, csv
import torch
from torch import nn

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'src' / 'modelWeights.json'
DATA = ROOT / 'training' / 'world_weaver_dataset.csv'
SEED = 20261222
N = 9000
INPUT = 16
CLASSES = 15
HIDDEN = 32

class Weaver(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(nn.Linear(INPUT, HIDDEN), nn.ReLU(), nn.Linear(HIDDEN, CLASSES))
    def forward(self, x): return self.net(x)


def examples(n, seed):
    r = random.Random(seed)
    xs, ys = [], []
    for _ in range(n):
        # Fifteen seed-derived candidate scores plus a progression feature.
        scores = [r.random() for _ in range(15)]
        progression = r.random()
        # Smoothly temper extremes at high difficulty so later expeditions mix novel options.
        adjusted = [v * (1.0 - 0.08 * progression) + r.random() * 0.08 * progression for v in scores]
        label = max(range(15), key=lambda i: adjusted[i])
        xs.append(adjusted + [progression])
        ys.append(label)
    return torch.tensor(xs, dtype=torch.float32), torch.tensor(ys, dtype=torch.long)


def main():
    random.seed(SEED); torch.manual_seed(SEED); torch.set_num_threads(1)
    x, y = examples(N, SEED)
    order = torch.randperm(N)
    train_i, test_i = order[:7200], order[7200:]
    DATA.parent.mkdir(parents=True, exist_ok=True)
    with DATA.open('w', newline='', encoding='utf-8') as f:
        w = csv.writer(f); w.writerow([f'f{i}' for i in range(INPUT)] + ['biome_index'])
        for row, label in zip(x.tolist(), y.tolist()): w.writerow([f'{v:.7f}' for v in row] + [label])
    model = Weaver(); opt = torch.optim.AdamW(model.parameters(), lr=0.012, weight_decay=0.0002)
    loss_fn = nn.CrossEntropyLoss()
    for epoch in range(28):
        model.train()
        for batch in train_i.split(256):
            logits = model(x[batch]); loss = loss_fn(logits, y[batch]); opt.zero_grad(); loss.backward(); opt.step()
    model.eval()
    with torch.no_grad():
        logits = model(x[test_i]); accuracy = (logits.argmax(1) == y[test_i]).float().mean().item()
        loss = loss_fn(logits, y[test_i]).item()
    layers = list(model.net)
    payload = {
      'version':'world-weaver-1.0.0','inputSize':INPUT,'hiddenSize':HIDDEN,'outputSize':CLASSES,
      'w1':layers[0].weight.detach().tolist(),'b1':layers[0].bias.detach().tolist(),
      'w2':layers[2].weight.detach().tolist(),'b2':layers[2].bias.detach().tolist(),
      'training':{'dataset':'synthetic seed-score descriptors','examples':N,'trainExamples':len(train_i),'testExamples':len(test_i),'epochs':28,'seed':SEED,'testAccuracy':accuracy,'testCrossEntropy':loss,'framework':f'PyTorch {torch.__version__} CPU'}
    }
    OUT.write_text(json.dumps(payload, separators=(',',':')), encoding='utf-8')
    print(json.dumps({'weights':str(OUT),'dataset':str(DATA),'accuracy':round(accuracy,4),'testCrossEntropy':round(loss,4),'examples':N}))

if __name__ == '__main__': main()
