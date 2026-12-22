"""Evaluate and report the saved local World Weaver model."""
import json, random
from pathlib import Path
import torch
from torch import nn
ROOT=Path(__file__).resolve().parents[1]
model=json.loads((ROOT/'src'/'modelWeights.json').read_text(encoding='utf-8'))
class M(nn.Module):
 def __init__(self):
  super().__init__(); self.a=nn.Linear(model['inputSize'],model['hiddenSize']); self.b=nn.Linear(model['hiddenSize'],model['outputSize'])
 def forward(self,x): return self.b(torch.relu(self.a(x)))
net=M(); net.a.weight.data=torch.tensor(model['w1']);net.a.bias.data=torch.tensor(model['b1']);net.b.weight.data=torch.tensor(model['w2']);net.b.bias.data=torch.tensor(model['b2'])
r=random.Random(model['training']['seed']+1); xs=[];ys=[]
for _ in range(1800):
 v=[r.random() for _ in range(15)]; p=r.random(); xs.append(v+[p]);ys.append(max(range(15),key=lambda i:v[i]*(1-.08*p)+r.random()*.08*p))
with torch.no_grad(): pred=net(torch.tensor(xs,dtype=torch.float32)).argmax(1); acc=(pred==torch.tensor(ys)).float().mean().item()
report={**model['training'],'independentEvaluationExamples':1800,'independentAccuracy':acc}
(ROOT/'training'/'evaluation.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps(report))
