import json, re
STYLE="Lee únicamente el guion que sigue, literalmente, en español de México. Tono curioso y enérgico, ritmo ágil de video corto, frases encadenadas sin pausas largas y dicción clara; conserva cada palabra. No pronuncies estas instrucciones:"
ENTER=['cut','whip','iris','cut','whip','iris','cut','whip']
CAM=[(1.0,540,860,1.07,540,800),(1.08,500,820,1.0,560,860),(1.0,540,900,1.1,540,780),(1.07,580,840,1.01,520,860),(1.0,540,860,1.08,540,820)]
def short(sid,title,look,prop,scenes,thumb):
    out=[]
    for i,s in enumerate(scenes):
        vo,caps,o=s
        n=len(re.findall(r'\w+',vo)); m=sum(c[1] for c in caps)
        assert n==m,(sid,i,n,m,re.findall(r'\w+',vo))
        z0,x0,y0,z1,x1,y1=CAM[i%len(CAM)]
        expr=o.get('expr','curioso'); e2=o.get('e2',expr)
        mid='c1' if len(caps)>1 else 20
        sc={"vo":vo,"caps":caps,"tail":o.get('tail',8),"enter":ENTER[i%len(ENTER)] if i else 'cut',
          "cam":[{"z":z0,"cx":x0,"cy":y0},{"at":mid,"z":z1,"cx":x1,"cy":y1,"damp":30,"stiff":25}],
          "nodo":[{"x":165,"y":1300,"s":0.6,"expr":expr,"look":[0.7,-0.6],"point":0},{"at":18,"expr":e2,"point":1,"aim":-35,"tilt":5 if i%2 else -5}],
          "props":[{"t":prop,"x":540,"y":o.get('py',780),"s":1,"pop":False,"mode":i}],
          "sfx":o.get('sfx',[])}
        if i==len(scenes)-1: sc["habla"]=True
        out.append(sc)
    d={"title":title,"handle":"@hechodenada","voice":"gemini:Orus","rate":"+8%","style":STYLE,"look":look,"thumb":{"scene":thumb,"at":"c1+10"},"scenes":out}
    json.dump(d,open(f'shorts/{sid}.json','w'),ensure_ascii=False,indent=1)

short('short108',["Tienes ","UN DEDO FLOTANDO"],{"set":"ciudad","bg":"night","wear":["gafas"]},'dedo108',[
 ("Junta las puntas de tus índices frente a tu cara, a un palmo de los ojos.",[["*JUNTA TUS ÍNDICES",6],["FRENTE A TU *CARA",4],["A UN *PALMO",6]],{}),
 ("No los mires: mira la pared del fondo. Sepáralos un poquito.",[["*NO LOS MIRES",3],["MIRA LA *PARED",5],["*SEPÁRALOS UN POQUITO",3]],{"tail":30}),
 ("¿Ves eso? Un pedacito de dedo flotando en el aire, como una salchicha. No existe.",[["¿*VES ESO?",2],["UN DEDO *FLOTANDO",8],["COMO UNA *SALCHICHA",3],["¡NO *EXISTE!",2]],{"expr":"sorpresa","tail":20,"sfx":[["ding",4,0.14]]}),
 ("Cada ojo ve tus dedos en otro lugar, y tu cerebro pega mal las dos vistas.",[["CADA OJO VE *DISTINTO",8],["TU CEREBRO PEGA *MAL",8]],{"e2":"idea"}),
 ("Cierra un ojo y desaparece.",[["CIERRA *UN OJO",3],["Y *DESAPARECE",2]],{"tail":30,"sfx":[["whoosh","c1",0.14]]}),
 ("¿Te salió la salchicha? Comenta sí o no.",[["¿TE *SALIÓ?",4],["COMENTA *SÍ O NO",4]],{"expr":"picaro","tail":30}),
],2)

short('short109',["Sopla frío, ","SOPLA CALIENTE"],{"set":"montanas","bg":"cold","wear":["lana"]},'soplo109',[
 ("Pon tu mano frente a tu boca y sopla con los labios casi cerrados.",[["PON TU *MANO",3],["FRENTE A TU *BOCA",4],["LABIOS CASI *CERRADOS",7]],{}),
 ("Frío, ¿verdad? Ahora échale vaho con la boca abierta. Caliente.",[["*FRÍO, ¿VERDAD?",2],["AHORA CON LA BOCA *ABIERTA",7],["¡*CALIENTE!",1]],{"expr":"sorpresa","tail":14}),
 ("Es el mismo aire de tus pulmones. ¿Qué cambia?",[["EL *MISMO AIRE",4],["DE TUS *PULMONES",3],["¿QUÉ *CAMBIA?",2]],{"tail":12}),
 ("El chorro rápido y delgado arrastra aire del cuarto, que está más frío, y eso es lo que llega a tu mano.",[["CHORRO *RÁPIDO Y DELGADO",5],["ARRASTRA AIRE DEL *CUARTO",4],["QUE ESTÁ MÁS *FRÍO",4],["Y ESO *LLEGA A TU MANO",8]],{"e2":"idea","sfx":[["whoosh","c1",0.14]]}),
 ("Con la boca abierta sale lento, casi no se mezcla, y llega tu aliento tibio.",[["BOCA ABIERTA: SALE *LENTO",6],["CASI NO SE *MEZCLA",4],["LLEGA TU ALIENTO *TIBIO",5]],{}),
 ("¿Lo sentiste? Comenta frío o caliente.",[["¿LO *SENTISTE?",2],["*FRÍO O CALIENTE",4]],{"expr":"picaro","tail":30}),
],1)

short('short110',["Enrolla la lengua ","NO ES DE TUS PADRES"],{"set":"celulas","bg":"rosa","wear":["lentes"]},'lengua110',[
 ("Intenta enrollar la lengua como un tubo. ¿Pudiste?",[["ENROLLA LA *LENGUA",4],["COMO UN *TUBO",3],["¿*PUDISTE?",1]],{"tail":22}),
 ("En la escuela te dijeron que lo decide un solo gen de tus padres.",[["EN LA *ESCUELA",3],["TE DIJERON QUE",3],["ES UN *SOLO GEN",5],["DE TUS PADRES",3]],{}),
 ("Pero en mil novecientos cincuenta y dos estudiaron gemelos idénticos, con los mismos genes,",[["PERO EN *1952",8],["GEMELOS *IDÉNTICOS",3],["CON LOS *MISMOS GENES",4]],{"e2":"idea","tail":4}),
 ("y en uno de cada cinco pares uno la enrollaba y el otro no.",[["EN *1 DE CADA 5 PARES",7],["UNO *SÍ",3],["Y EL OTRO *NO",4]],{"expr":"sorpresa","tail":14}),
 ("Y en Japón, más niños lo lograban a los doce años que a los seis: también se aprende.",[["Y EN *JAPÓN",3],["MÁS NIÑOS A LOS *12",8],["QUE A LOS *6",4],["TAMBIÉN SE *APRENDE",3]],{}),
 ("Hasta el científico que propuso lo del gen se retractó.",[["HASTA EL QUE LO *PROPUSO",5],["SE *RETRACTÓ",5]],{"sfx":[["impact","c1",0.14]]}),
 ("¿Tú puedes? Comenta sí o no.",[["¿TÚ *PUEDES?",2],["COMENTA *SÍ O NO",4]],{"expr":"picaro","tail":30}),
],0)

short('short111',["Di el color, ","NO LA PALABRA"],{"set":"ruinas","bg":"oro","wear":["birrete"]},'stroop111',[
 ("Reto: di en voz alta el color de cada palabra, no lo que dice.",[["*RETO",1],["DI EL *COLOR",7],["NO LO QUE *DICE",5]],{}),
 ("¡Rápido!",[["¡*RÁPIDO!",1]],{"expr":"decidido","tail":125,"sfx":[["tick",20,0.2],["tick",35,0.2],["tick",50,0.2],["tick",65,0.2],["tick",80,0.2],["tick",95,0.2],["tick",110,0.2],["tick",125,0.2]]}),
 ("¿Te trabaste? Es normal. Leer ya es automático en tu cerebro, y la palabra se adelanta al color.",[["¿TE *TRABASTE?",2],["ES *NORMAL",2],["LEER ES *AUTOMÁTICO",7],["LA PALABRA SE *ADELANTA",7]],{"e2":"idea"}),
 ("Se llama efecto Stroop. En mil novecientos treinta y cinco, John Ridley Stroop midió que sus voluntarios tardaban",[["EFECTO *STROOP",4],["EN *1935",7],["STROOP LO *MIDIÓ",4],["SUS VOLUNTARIOS",4]],{"tail":2}),
 ("unos cuarenta y siete segundos más en nombrar cien colores así que con simples cuadros de color.",[["*47 SEGUNDOS MÁS",6],["EN NOMBRAR *100 COLORES",5],["QUE CON SIMPLES *CUADROS",7]],{"expr":"sorpresa","sfx":[["ding",4,0.14]]}),
 ("Intenta otra vez. ¿Cuántos fallaste? Comenta un número.",[["INTENTA *OTRA VEZ",3],["¿CUÁNTOS *FALLASTE?",2],["COMENTA UN *NÚMERO",3]],{"expr":"picaro","tail":40}),
],0)
