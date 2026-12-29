# 13 Shorts 3-10 ene. Uso: desde la raíz del motor: python3 guiones.py  (lib.py al lado, escribe shorts/*.json)
exec(open(__file__.replace('guiones.py','lib.py'),encoding='utf-8').read())
def L(set_,bg,w): return {"set":set_,"bg":bg,"wear":[w]}

short('short117',["Mira una cuchara ","ESTÁS AL REVÉS"],L("ciudad","night","gafas"),'cuchara117',[
 ("Agarra una cuchara |y mírate por dentro.",["AGARRA UNA *CUCHARA","MÍRATE POR *DENTRO"],{}),
 ("¿Lo ves? |Estás de cabeza.",["¿LO *VES?","ESTÁS DE *CABEZA"],{"expr":"sorpresa","tail":14}),
 ("Ahora voltéala: |del otro lado sales derecho.",["AHORA *VOLTÉALA","SALES *DERECHO"],{}),
 ("Por dentro es un espejo curvo: |la luz de tu frente rebota hacia abajo |y la de tu barbilla, hacia arriba.",["ESPEJO *CURVO","TU FRENTE VA *ABAJO","TU BARBILLA VA *ARRIBA"],{"e2":"idea"}),
 ("Los rayos se cruzan |antes de llegar a tus ojos.",["LOS RAYOS SE *CRUZAN","ANTES DE TUS *OJOS"],{}),
 ("Acércala muy lento a un ojo. |¿Se voltea? Comenta sí o no.",["ACÉRCALA *LENTO","¿SE *VOLTEA?"],{"expr":"picaro","tail":30}),
],1)

short('short118',["¿Pato o conejo? ","DI LO PRIMERO"],L("montanas","cold","lana"),'pato118',[
 ("Rápido: |¿qué animal ves?",["*RÁPIDO","¿QUÉ *ANIMAL VES?"],{"tail":30}),
 ("Si dijiste pato, |mira el pico: |ahora son dos orejas.",["¿DIJISTE *PATO?","MIRA EL *PICO","SON DOS *OREJAS"],{"expr":"sorpresa","tail":14}),
 ("El dibujo no cambia. |Cambia lo que tu cerebro decide que es.",["EL DIBUJO *NO CAMBIA","CAMBIA LO QUE *DECIDES"],{"e2":"idea"}),
 ("Un estudio suizo lo mostró en Pascua: |mucha más gente vio un conejo |que en octubre.",["ESTUDIO EN *PASCUA","MÁS VIERON *CONEJO","QUE EN *OCTUBRE"],{}),
 ("Lo que tienes en la cabeza |mete mano en lo que ves.",["LO QUE TIENES EN MENTE","CAMBIA LO QUE *VES"],{}),
 ("¿Qué viste primero? |Comenta pato o conejo.",["¿QUÉ VISTE *PRIMERO?","*PATO O CONEJO"],{"expr":"picaro","tail":30}),
],0)

short('short119',["Haz lo que digo ","NO LO QUE VES"],L("ruinas","oro","birrete"),'orden119',[
 ("Reto: haz lo que yo diga, |no lo que veas. |Mano lista.",["*RETO: LO QUE DIGO","NO LO QUE *VEAS","MANO *LISTA"],{"tail":14}),
 ("Tócate la nariz. |Tócate la oreja. |Tócate la cabeza.",["TU *NARIZ","TU *OREJA","TU *CABEZA"],{"tail":10}),
 ("Ahora rápido: |¡tócate la barbilla!",["AHORA *RÁPIDO","¡TU *BARBILLA!"],{"tail":50,"expr":"decidido"}),
 ("¿A dónde fue tu mano? |En la pantalla la mano fue a la mejilla.",["¿*DÓNDE FUE?","LA DEL DIBUJO: *MEJILLA"],{"expr":"sorpresa","tail":14}),
 ("Copiar lo que ves es casi automático, |y muchas veces le gana a las palabras.",["COPIAR ES *AUTOMÁTICO","LE GANA A LAS *PALABRAS"],{"e2":"idea"}),
 ("¿Caíste? |Comenta mejilla o barbilla.",["¿*CAÍSTE?","*MEJILLA O BARBILLA"],{"expr":"picaro","tail":30}),
],3)

short('short120',["Sigue la línea ","NO ES UNA ESPIRAL"],L("celulas","rosa","lentes"),'fraser120',[
 ("¿Ves una espiral |que se va al centro?",["¿VES UNA *ESPIRAL","QUE VA AL *CENTRO?"],{"tail":16}),
 ("Pon tu dedo en una línea |y síguela hasta el final.",["PON TU *DEDO","Y *SÍGUELA"],{"tail":40}),
 ("Vuelves al mismo lugar. |Son círculos, uno dentro de otro.",["*MISMO LUGAR","SON *CÍRCULOS"],{"expr":"sorpresa","tail":20}),
 ("Los pedacitos inclinados de cada círculo |engañan a tu cerebro, |que los une como si giraran.",["PEDACITOS *INCLINADOS","ENGAÑAN TU *CEREBRO","Y PARECE QUE *GIRAN"],{"e2":"idea"}),
 ("James Fraser la publicó |en mil novecientos ocho.",["JAMES *FRASER","EN *1908"],{}),
 ("¿La seguiste hasta volver? |Comenta círculo o espiral.",["¿LA *SEGUISTE?","*CÍRCULO O ESPIRAL"],{"expr":"picaro","tail":30}),
],2)

short('short121',["Lee esto en voz alta ","SEGURO FALLAS"],L("ciudad","oro","birrete"),'frase121',[
 ("Lee el cartel |en voz alta, |una sola vez.",["LEE EL *CARTEL","EN VOZ *ALTA","UNA *VEZ"],{"tail":70}),
 ("Apuesto a que dijiste: |un día en la playa.",["APUESTO QUE DIJISTE","UN DÍA EN LA *PLAYA"],{"e2":"idea","tail":10}),
 ("Míralo otra vez, palabra por palabra. |Dice en la, la playa.",["PALABRA POR *PALABRA","DICE *LA LA"],{"expr":"sorpresa","tail":24}),
 ("Cuando lees, no revisas letra por letra: |tu cerebro adivina lo que viene |y se salta lo que sobra.",["NO LEES *TODO","TU CEREBRO *ADIVINA","Y *SALTA LO QUE SOBRA"],{}),
 ("Por eso cuesta tanto |encontrar tus propios errores.",["POR ESO CUESTA","VER TUS *ERRORES"],{}),
 ("¿Viste el doble la a la primera? |Comenta sí o no.",["¿LO VISTE *A LA PRIMERA?","*SÍ O NO"],{"expr":"picaro","tail":30}),
],2)

short('short122',["Esta cara te sigue ","PERO ESTÁ HUECA"],L("ruinas","night","gafas"),'mascara122',[
 ("Mira esta cara |mientras gira.",["MIRA ESTA *CARA","MIENTRAS *GIRA"],{"tail":40}),
 ("Ahora parece que sale hacia ti |y te sigue con la mirada.",["PARECE QUE *SALE","Y TE *SIGUE"],{"expr":"sorpresa","tail":30}),
 ("Pero es el interior de una máscara: |está hundida, no salida.",["ES UNA *MÁSCARA","ESTÁ *HUNDIDA"],{"e2":"idea","tail":20}),
 ("Tu cerebro ha visto miles de caras, |y casi todas tienen la nariz hacia afuera.",["MILES DE *CARAS","NARIZ HACIA *AFUERA"],{}),
 ("Así que corrige la imagen, |aunque las sombras digan otra cosa.",["ASÍ QUE LA *CORRIGE","AUNQUE LAS *SOMBRAS NO"],{}),
 ("¿Te siguió? |Comenta sí o no.",["¿TE *SIGUIÓ?","*SÍ O NO"],{"expr":"picaro","tail":30}),
],1)

short('short123',["Gira tu pie ","NO TE OBEDECE"],L("montanas","oro","lana"),'pie123',[
 ("Sentado, levanta tu pie derecho |y gíralo como las agujas del reloj.",["PIE *DERECHO ARRIBA","GIRA COMO EL *RELOJ"],{"tail":30}),
 ("Sin parar el pie, |dibuja un seis en el aire con la mano derecha.",["SIN *PARAR","DIBUJA UN *SEIS"],{"tail":50}),
 ("¿Tu pie cambió de dirección? |A casi todos les pasa.",["¿CAMBIÓ DE *LADO?","A CASI *TODOS"],{"expr":"sorpresa","tail":16}),
 ("Los dos están del mismo lado del cuerpo, |y a tu cerebro le cuesta moverlos en sentidos opuestos.",["MISMO *LADO","CUESTA MOVERLOS *OPUESTOS"],{"e2":"idea"}),
 ("Ahora prueba con la mano izquierda: |suele ser mucho más fácil.",["CON LA MANO *IZQUIERDA","ES MÁS *FÁCIL"],{}),
 ("¿Te ganó el pie? |Comenta sí o no.",["¿TE GANÓ EL *PIE?","*SÍ O NO"],{"expr":"picaro","tail":30}),
],2)

short('short124',["Mira este cubo ","VA A SALTAR"],L("celulas","cold","lentes"),'necker124',[
 ("Mira fijo este cubo |y no parpadees.",["MIRA ESTE *CUBO","NO *PARPADEES"],{"tail":40}),
 ("¿Cuál cara está al frente? |Espera un poco.",["¿CUÁL ESTÁ AL *FRENTE?","*ESPERA"],{"tail":50}),
 ("¡Saltó! |La cara de atrás ahora está adelante.",["¡*SALTÓ!","ATRÁS AHORA ES *ADELANTE"],{"expr":"sorpresa","tail":20}),
 ("El dibujo es plano y sirve para las dos formas. |Tu cerebro no puede elegir para siempre |y va cambiando.",["DIBUJO *PLANO","NO ELIGE PARA *SIEMPRE","Y VA *CAMBIANDO"],{"e2":"idea"}),
 ("Un cristalógrafo suizo, Louis Necker, |lo describió en mil ochocientos treinta y dos.",["LOUIS *NECKER","EN *1832"],{}),
 ("¿Cuántas veces te saltó? |Comenta un número.",["¿CUÁNTAS VECES *SALTÓ?","COMENTA UN *NÚMERO"],{"expr":"picaro","tail":30}),
],2)

short('short125',["Piensa un número ","YA SÉ EL FINAL"],L("ruinas","rosa","birrete"),'numero125',[
 ("Piensa un número del uno al diez. |No lo digas.",["UN NÚMERO DEL *1 AL 10","NO LO *DIGAS"],{"tail":30}),
 ("Multiplícalo por dos. |Súmale ocho.",["POR *DOS","SUMA *OCHO"],{"tail":35}),
 ("Ahora divídelo entre dos |y réstale el número que pensaste.",["ENTRE *DOS","RESTA EL *TUYO"],{"tail":45}),
 ("Te quedó cuatro. |¿Verdad?",["TE QUEDÓ *CUATRO","¿*VERDAD?"],{"expr":"sorpresa","tail":24,"sfx":[["ding",4,0.14]]}),
 ("No leí tu mente: |al dividir, el ocho se vuelve cuatro, |y tu número se va con la resta.",["NO LEÍ TU *MENTE","EL OCHO ES *CUATRO","TU NÚMERO SE *VA"],{"e2":"idea"}),
 ("Hazlo con alguien |y comenta si cayó.",["HAZLO CON *ALGUIEN","¿*CAYÓ?"],{"expr":"picaro","tail":30}),
],3)

short('short126',["La pesada flota ","LA LIGERA SE HUNDE"],L("montanas","cold","gafas"),'naranja126',[
 ("Dos naranjas iguales y un vaso grande de agua. |A una le quito la cáscara.",["DOS *NARANJAS","UNA SIN *CÁSCARA"],{}),
 ("La pelada pesa menos. |¿Cuál va a flotar?",["LA PELADA PESA *MENOS","¿CUÁL *FLOTA?"],{"tail":40}),
 ("¡La pesada! |La pelada se va al fondo.",["¡LA *PESADA!","LA PELADA SE *HUNDE"],{"expr":"sorpresa","tail":24,"sfx":[["impact","c1",0.14]]}),
 ("La cáscara está llena de huequitos con aire, |como un chaleco salvavidas.",["LLENA DE *AIRE","COMO UN *SALVAVIDAS"],{"e2":"idea"}),
 ("Flotar no depende solo del peso, |sino del peso comparado con el espacio que ocupa.",["NO SOLO EL *PESO","SINO CUÁNTO *ESPACIO"],{}),
 ("Pruébalo en tu cocina |y comenta si se hundió.",["PRUÉBALO EN *CASA","¿SE *HUNDIÓ?"],{"expr":"picaro","tail":30}),
],2)

short('short127',["Dobla una hoja ","NO LLEGAS A OCHO"],L("ciudad","rosa","lana"),'papel127',[
 ("Agarra una hoja de papel |y dóblala por la mitad ocho veces.",["UNA HOJA DE *PAPEL","DOBLA *OCHO VECES"],{"tail":20}),
 ("Una, dos, tres. |Cuatro, cinco, seis.",["*1, 2, 3","*4, 5, 6"],{"tail":20}),
 ("En la séptima ya parece un ladrillo, |y la octava casi nadie la logra.",["LA SÉPTIMA: *LADRILLO","LA OCTAVA *NO"],{"expr":"sorpresa","tail":20}),
 ("Cada doblez duplica las capas: |con ocho serían doscientas cincuenta y seis.",["SE *DUPLICA","*256 CAPAS"],{"e2":"idea"}),
 ("En dos mil dos, Britney Gallivan logró doce, |pero con un rollo larguísimo de papel higiénico.",["GALLIVAN LOGRÓ *12","CON UN ROLLO *LARGUÍSIMO"],{}),
 ("¿Hasta cuántos llegaste? |Comenta tu número.",["¿HASTA *CUÁNTOS?","COMENTA TU *NÚMERO"],{"expr":"picaro","tail":30}),
],2)

short('short128',["Cuenta los triángulos ","UNO NO EXISTE"],L("celulas","night","lentes"),'kanizsa128',[
 ("¿Ves un triángulo blanco |en el centro?",["¿VES UN *TRIÁNGULO","EN EL *CENTRO?"],{"tail":24}),
 ("Hasta parece más brillante |que el fondo.",["PARECE MÁS *BRILLANTE","QUE EL *FONDO"],{"tail":14}),
 ("Pero nadie lo dibujó. |Mira: volteo las tres figuras y desaparece.",["NADIE LO *DIBUJÓ","VOLTEO Y *DESAPARECE"],{"expr":"sorpresa","tail":40}),
 ("Solo hay tres círculos mordidos. |Tu cerebro completa los bordes que faltan.",["TRES CÍRCULOS *MORDIDOS","TU CEREBRO *COMPLETA"],{"e2":"idea"}),
 ("El italiano Gaetano Kanizsa lo hizo famoso |en mil novecientos cincuenta y cinco.",["GAETANO *KANIZSA","EN *1955"],{}),
 ("¿Todavía lo ves? |Comenta sí o no.",["¿TODAVÍA LO *VES?","*SÍ O NO"],{"expr":"picaro","tail":30}),
],1)

short('short129',["¿Crudo o cocido? ","SIN ROMPERLO"],L("ruinas","cold","gafas"),'huevo129',[
 ("Dos huevos iguales: |uno está crudo y el otro cocido.",["DOS *HUEVOS","*CRUDO O COCIDO"],{}),
 ("Hazlos girar sobre la mesa. |Frénalos un segundo |y suéltalos.",["HAZLOS *GIRAR","FRÉNALOS UN *SEGUNDO","Y *SUELTA"],{"tail":30}),
 ("Uno se queda quieto. |El otro vuelve a girar solo.",["UNO *QUIETO","EL OTRO *VUELVE A GIRAR"],{"expr":"sorpresa","tail":40}),
 ("El que vuelve a girar es el crudo: |por dentro, el líquido siguió moviéndose |y arrastra la cáscara.",["ESE ES EL *CRUDO","EL LÍQUIDO *SIGUE","Y *ARRASTRA LA CÁSCARA"],{"e2":"idea"}),
 ("El cocido es un solo bloque: |si lo frenas, se frena todo.",["COCIDO: UN *BLOQUE","SE FRENA *TODO"],{}),
 ("Pruébalo hoy |y comenta si acertaste.",["PRUÉBALO *HOY","¿*ACERTASTE?"],{"expr":"picaro","tail":30}),
],2)
