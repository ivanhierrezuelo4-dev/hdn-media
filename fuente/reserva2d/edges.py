import json,sys,re,difflib,unicodedata
sys.path.insert(0,'scripts'); import asr
n=lambda w:''.join(c for c in unicodedata.normalize('NFD',w.lower()) if c.isalnum())
r=lambda a,b:difflib.SequenceMatcher(None,a,b).ratio()
for s in range(108,117):
    d=json.load(open(f'shorts/short{s}.build.json'))
    for i,sc in enumerate(d['scenes']):
        h=[n(w) for _,_,w in asr.words(sc['wav']) if n(w)]; v=[n(w) for w in re.findall(r'\w+',sc['vo'])]
        if not h or r(h[0],v[0])<0.6 or r(h[-1],v[-1])<0.6: print(s,i,'guion',v[0],v[-1],'| oído',h[:2],h[-2:])
