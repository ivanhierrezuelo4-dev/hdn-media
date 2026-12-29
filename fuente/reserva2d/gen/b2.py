exec(open('gen/lib.py').read())
short('short108',["Tienes ","UN DEDO FLOTANDO"],{"set":"ciudad","bg":"night","wear":["gafas"]},'dedo108',[
 ("Junta las puntas de tus índices|frente a tu cara,|a un palmo de los ojos.",["*JUNTA TUS ÍNDICES","FRENTE A TU *CARA","A UN *PALMO"],{}),
 ("No los mires:|mira la pared del fondo.|Sepáralos un poquito.",["*NO LOS MIRES","MIRA LA *PARED","*SEPÁRALOS UN POQUITO"],{"tail":30}),
 ("¿Ves eso?|Un pedacito de dedo flotando en el aire,|como una salchicha.|No existe.",["¿*VES ESO?","UN DEDO *FLOTANDO","COMO UNA *SALCHICHA","¡NO *EXISTE!"],{"expr":"sorpresa","tail":20,"sfx":[["ding",4,0.14]]}),
 ("Cada ojo ve tus dedos en otro lugar,|y tu cerebro pega mal las dos vistas.",["CADA OJO VE *DISTINTO","TU CEREBRO PEGA *MAL"],{"e2":"idea"}),
 ("Cierra un ojo|y desaparece.",["CIERRA *UN OJO","Y *DESAPARECE"],{"tail":30,"sfx":[["whoosh","c1",0.14]]}),
 ("¿Te salió la salchicha?|Comenta sí o no.",["¿TE *SALIÓ?","COMENTA *SÍ O NO"],{"expr":"picaro","tail":30}),
],2)
short('short109',["Sopla frío, ","SOPLA CALIENTE"],{"set":"montanas","bg":"cold","wear":["lana"]},'soplo109',[
 ("Pon tu mano|frente a tu boca y sopla|con los labios casi cerrados.",["PON TU *MANO","FRENTE A TU *BOCA","LABIOS CASI *CERRADOS"],{}),
 ("Frío, ¿verdad?|Ahora échale vaho con la boca abierta.|Caliente.",["*FRÍO, ¿VERDAD?","AHORA CON LA BOCA *ABIERTA","¡*CALIENTE!"],{"expr":"sorpresa","tail":14}),
 ("Es el mismo aire|de tus pulmones.|¿Qué cambia?",["EL *MISMO AIRE","DE TUS *PULMONES","¿QUÉ *CAMBIA?"],{"tail":12}),
 ("El chorro rápido y delgado|arrastra aire del cuarto,|que está más frío,|y eso es lo que llega a tu mano.",["CHORRO *RÁPIDO Y DELGADO","ARRASTRA AIRE DEL *CUARTO","QUE ESTÁ MÁS *FRÍO","Y ESO *LLEGA A TU MANO"],{"e2":"idea","sfx":[["whoosh","c1",0.14]]}),
 ("Con la boca abierta sale lento,|casi no se mezcla,|y llega tu aliento tibio.",["BOCA ABIERTA: SALE *LENTO","CASI NO SE *MEZCLA","LLEGA TU ALIENTO *TIBIO"],{}),
 ("¿Lo sentiste?|Comenta frío o caliente.",["¿LO *SENTISTE?","*FRÍO O CALIENTE"],{"expr":"picaro","tail":30}),
],1)
short('short110',["La lengua: ","NO ES DE TUS PADRES"],{"set":"celulas","bg":"rosa","wear":["lentes"]},'lengua110',[
 ("Intenta enrollar la lengua|como un tubo.|¿Pudiste?",["ENROLLA LA *LENGUA","COMO UN *TUBO","¿*PUDISTE?"],{"tail":22}),
 ("En la escuela|te dijeron que|lo decide un solo gen|de tus padres.",["EN LA *ESCUELA","TE DIJERON QUE","ES UN *SOLO GEN","DE TUS PADRES"],{}),
 ("Pero en mil novecientos cincuenta y dos estudiaron|gemelos idénticos,|con los mismos genes,",["PERO EN *1952","GEMELOS *IDÉNTICOS","CON LOS *MISMOS GENES"],{"e2":"idea","tail":2}),
 ("y en uno de cada cinco pares|uno la enrollaba|y el otro no.",["EN *1 DE CADA 5 PARES","UNO *SÍ","Y EL OTRO *NO"],{"expr":"sorpresa","tail":14}),
 ("Y en Japón,|más niños lo lograban a los doce años|que a los seis:|también se aprende.",["Y EN *JAPÓN","MÁS NIÑOS A LOS *12","QUE A LOS *6","TAMBIÉN SE *APRENDE"],{}),
 ("Hasta el científico que propuso|lo del gen se retractó.",["HASTA EL QUE LO *PROPUSO","SE *RETRACTÓ"],{"sfx":[["impact","c1",0.14]]}),
 ("¿Tú puedes?|Comenta sí o no.",["¿TÚ *PUEDES?","COMENTA *SÍ O NO"],{"expr":"picaro","tail":30}),
],0)
short('short115',["Esta cara ","ESTÁ MAL"],{"set":"laboratorio","bg":"violet","wear":["monoculo"]},'cara115',[
 ("Mira esta cara al revés.|Se ve normal, ¿verdad?|Un poco seria, nada raro.",["MIRA ESTA CARA *AL REVÉS","¿SE VE *NORMAL?","NADA *RARO"],{"tail":20}),
 ("Ahora la giro…",["AHORA LA *GIRO"],{"expr":"idea","tail":45,"freeze":True,"sfx":[["whoosh",14,0.2],["impact",40,0.2]]}),
 ("Los ojos y la boca|estaban de cabeza todo el tiempo.",["OJOS Y BOCA","*DE CABEZA"],{"expr":"sorpresa","tail":24}),
 ("Una cara derecha|tu cerebro la lee entera;|al revés solo revisa piezas sueltas,|y cada pieza se ve bien.",["CARA DERECHA:","LA LEE *ENTERA","AL REVÉS: *PIEZAS SUELTAS","CADA UNA SE VE *BIEN"],{"e2":"idea"}),
 ("Se llama efecto Thatcher:|un psicólogo lo descubrió en mil novecientos ochenta|con la foto de una primera ministra.",["EFECTO *THATCHER","DESCUBIERTO EN *1980","CON UNA *PRIMERA MINISTRA"],{}),
 ("¿Lo notaste antes del giro?|Comenta sí o no.",["¿LO *NOTASTE?","COMENTA *SÍ O NO"],{"expr":"picaro","tail":34}),
],2)
short('short116',["Esta rueda ","GIRA AL REVÉS"],{"set":"desierto","bg":"arena","wear":["vaquero"]},'rueda116',[
 ("Esta rueda avanza hacia adelante.|Mírala bien:|parece que gira hacia atrás.|¿Adelante o atrás?",["LA RUEDA *AVANZA","*MÍRALA BIEN","PARECE QUE VA *ATRÁS","¿ADELANTE O *ATRÁS?"],{"tail":22,"freeze":True}),
 ("La rueda no miente;|la cámara sí.|Un video son fotos rápidas,|treinta por segundo.",["LA RUEDA *NO MIENTE","LA *CÁMARA SÍ","SON *FOTOS RÁPIDAS","*30 POR SEGUNDO"],{"e2":"idea","sfx":[["tick","c2",0.2],["tick","c2+8",0.2],["tick","c2+16",0.2]]}),
 ("Si entre foto y foto|cada rayo avanza casi hasta donde estaba el siguiente,",["ENTRE *FOTO Y FOTO","EL RAYO CASI LLEGA AL *SIGUIENTE"],{"tail":2}),
 ("tu cerebro une el rayo más cercano…|que quedó un poquito atrás.",["TU CEREBRO UNE EL *MÁS CERCANO","QUE QUEDÓ *ATRÁS"],{"expr":"sorpresa","tail":22}),
 ("Por eso en las películas|las carretas parecen ir en reversa.",["POR ESO EN LAS *PELÍCULAS","VAN EN *REVERSA"],{}),
 ("¿Ya lo habías visto?|Comenta dónde.",["¿YA LO *HABÍAS VISTO?","COMENTA *DÓNDE"],{"expr":"picaro","tail":34,"freeze":True}),
],0)
