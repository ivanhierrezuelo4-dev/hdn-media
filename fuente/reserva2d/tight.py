import json,sys,glob
sys.path.insert(0,'scripts')
from make import tighten
s=sys.argv[1]; p=f'out/{s}/vo.json'; c=json.load(open(p,encoding='utf-8'))
for k,ws in c.items(): c[k]=tighten(f'out/{s}/vo_{k}.wav',ws,keep=0.11)
json.dump(c,open(p,'w',encoding='utf-8'),ensure_ascii=False)
