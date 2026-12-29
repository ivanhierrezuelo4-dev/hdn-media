import json,sys,re,difflib,unicodedata
sys.path.insert(0,'scripts'); import asr
n=lambda s:[ ''.join(c for c in unicodedata.normalize('NFD',w.lower()) if c.isalnum()) for w in re.findall(r'\w+',s)]
for s in sys.argv[1:]:
    d=json.load(open(f'shorts/short{s}.build.json'))
    for i,sc in enumerate(d['scenes']):
        h=' '.join(w for _,_,w in asr.words(sc['wav'])); r=difflib.SequenceMatcher(None,n(sc['vo']),n(h),autojunk=False).ratio()
        if r<0.93: print(s,i,f'{r:.0%}',h)
