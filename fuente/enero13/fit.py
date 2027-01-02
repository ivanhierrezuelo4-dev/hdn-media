import json,re,subprocess,sys
def rate(i):
    d=json.load(open(f'shorts/short{i}.build.json'));sc=d['scenes'];n=sum(len(s['vo'].split()) for s in sc)
    return n/((sc[-1]['start']+sc[-1]['words'][-1][1]-sc[0]['start']-sc[0]['words'][0][0])/d['fps']),d['total']/d['fps']
for i in sys.argv[1:]:
    p=f'shorts/short{i}.json';d=json.load(open(p))
    for cap in (None,18,12,8,5):
        if cap:
            for s in d['scenes'][:-1]: s['tail']=min(s.get('tail',8),cap)
            json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)
            subprocess.run(f'python3 scripts/make.py short{i} build >/dev/null 2>&1',shell=True,check=True)
        r,t=rate(i)
        if r>=2.72: break
    print(i,'cap',cap,f'{r:.2f} {t:.1f}s')
