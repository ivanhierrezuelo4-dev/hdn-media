import json, re
STYLE="Lee únicamente el guion que sigue, literalmente, en español de México. Tono curioso y enérgico, ritmo ágil de video corto, frases encadenadas sin pausas largas y dicción clara; conserva cada palabra. No pronuncies estas instrucciones:"
ENTER=['cut','whip','iris','cut','whip','iris','cut','whip']
CAM=[(1.0,540,860,1.07,540,800),(1.08,500,820,1.0,560,860),(1.0,540,900,1.1,540,780),(1.07,580,840,1.01,520,860),(1.0,540,860,1.08,540,820)]
def short(sid,title,look,prop,scenes,thumb):
    out=[]
    for i,s in enumerate(scenes):
        mvo,texts,o=s
        segs=mvo.split("|"); assert len(segs)==len(texts),(sid,i)
        vo=" ".join(x.strip() for x in segs)
        caps=[[t,len(re.findall(r"\w+",x))] for t,x in zip(texts,segs)]
        n=len(re.findall(r'\w+',vo)); m=sum(c[1] for c in caps)
        assert n==m,(sid,i,n,m,re.findall(r'\w+',vo))
        z0,x0,y0,z1,x1,y1=CAM[i%len(CAM)]
        expr=o.get('expr','curioso'); e2=o.get('e2',expr)
        mid='c1' if len(caps)>1 else 20
        sc={"vo":vo,"caps":caps,"tail":o.get('tail',8),"enter":ENTER[i%len(ENTER)] if i else 'cut',
          "cam":[{"z":z0,"cx":x0,"cy":y0},{"at":mid,"z":z1,"cx":x1,"cy":y1,"damp":30,"stiff":25}],
          "nodo":[{"x":165,"y":1300,"s":0.6,"expr":expr,"look":[0.7,-0.6],"point":0},{"at":18,"expr":e2,"point":1,"aim":-35,"tilt":5 if i%2 else -5}],
          "props":[{"t":prop,"x":540,"y":o.get('py',780),"s":1,"pop":False,"mode":i,"k":0,"set":[{"at":f"c{j}","k":j} for j in range(1,len(caps))]}],
          "sfx":o.get('sfx',[])}
        if o.get("freeze"): sc["freeze"]=True
        if i==len(scenes)-1: sc["habla"]=True
        out.append(sc)
    d={"title":title,"handle":"@hechodenada","voice":"gemini:Orus","rate":"+8%","style":STYLE,"look":look,"thumb":{"scene":thumb,"at":"c1+10"},"scenes":out}
    json.dump(d,open(f'shorts/{sid}.json','w'),ensure_ascii=False,indent=1)

