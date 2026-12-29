exec(open('gen/lib.py').read())
short('short111',["Di el color, ","NO LA PALABRA"],{"set":"ruinas","bg":"oro","wear":["birrete"]},'stroop111',[
 ("Reto:|di en voz alta el color de cada palabra,|no lo que dice.",["*RETO","DI EL *COLOR","NO LO QUE *DICE"],{}),
 ("¡Rápido!",["¡*RÁPIDO!"],{"expr":"decidido","tail":42,"sfx":[["tick",t,0.2] for t in range(12,56,7)]}),
 ("¿Te trabaste?|Es normal.|Leer ya es automático en tu cerebro,|y la palabra se adelanta al color.",["¿TE *TRABASTE?","ES *NORMAL","LEER ES *AUTOMÁTICO","LA PALABRA SE *ADELANTA"],{"e2":"idea"}),
 ("Se llama efecto Stroop.|En mil novecientos treinta y cinco,|John Ridley Stroop midió|que sus voluntarios tardaban",["EFECTO *STROOP","EN *1935","STROOP LO *MIDIÓ","SUS VOLUNTARIOS"],{"tail":2}),
 ("unos cuarenta y siete segundos más|en nombrar cien colores así|que con simples cuadros de color.",["*47 SEGUNDOS MÁS","EN NOMBRAR *100 COLORES","QUE CON SIMPLES *CUADROS"],{"expr":"sorpresa","sfx":[["ding",4,0.14]]}),
 ("Intenta otra vez.|¿Cuántos fallaste?|Comenta un número.",["INTENTA *OTRA VEZ","¿CUÁNTOS *FALLASTE?","COMENTA UN *NÚMERO"],{"expr":"picaro","tail":40}),
],0)
short('short112',["Estas líneas ","SON RECTAS"],{"set":"ciudad","bg":"night","wear":["gafas"]},'cafe112',[
 ("Estas líneas grises se ven torcidas,|como cuñas.|¿Cuál está inclinada?|Comenta un número.",["SE VEN *TORCIDAS","COMO *CUÑAS","¿CUÁL ESTÁ *INCLINADA?","COMENTA UN *NÚMERO"],{"tail":20}),
 ("Respuesta: ninguna.|Pongo una regla y otra:|todas son perfectamente paralelas.",["RESPUESTA: *NINGUNA","PONGO UNA *REGLA","TODAS SON *PARALELAS"],{"expr":"sorpresa","tail":16,"sfx":[["whoosh","c1",0.14],["ding","c2",0.12]]}),
 ("Lo descubrieron en la pared|de un café|en Bristol, Inglaterra.",["LO VIERON EN LA *PARED","DE UN *CAFÉ","EN *BRISTOL"],{"e2":"idea"}),
 ("Los cuadros negros y blancos,|separados por una línea delgada,|engañan a las neuronas que detectan bordes.",["CUADROS *NEGROS Y BLANCOS","Y UNA LÍNEA *DELGADA","ENGAÑAN A TUS *NEURONAS"],{}),
 ("Si la línea fuera gruesa,|el truco se acaba.",["SI LA LÍNEA ES *GRUESA","ADIÓS *TRUCO"],{"tail":26,"sfx":[["whoosh","c1",0.14]]}),
 ("¿Cuál habías dicho|que estaba chueca?",["¿CUÁL *DIJISTE","QUE ESTABA *CHUECA?"],{"expr":"picaro","tail":30}),
],0)
short('short113',["¿Cuál círculo ","ES MÁS GRANDE?"],{"set":"bosque","bg":"selva","wear":["explorador"]},'circ113',[
 ("¿Cuál círculo naranja|es más grande?",["¿CUÁL *NARANJA","ES MÁS *GRANDE?"],{"tail":6}),
 ("¿El A, rodeado de círculos grandes,|o el B, rodeado de chiquitos?|Comenta A o B.",["*A: ENTRE GRANDES","*B: ENTRE CHIQUITOS","COMENTA *A O B"],{"tail":30}),
 ("Les quito lo de alrededor:|son idénticos.",["QUITO LO DE *ALREDEDOR","¡SON *IDÉNTICOS!"],{"expr":"sorpresa","tail":30,"sfx":[["whoosh",4,0.14],["ding","c1",0.14]]}),
 ("Tu cerebro no mide|el tamaño solo:|lo compara|con lo que tiene cerca.",["TU CEREBRO *NO MIDE","EL TAMAÑO *SOLO","LO *COMPARA","CON LO QUE TIENE *CERCA"],{"e2":"idea"}),
 ("Junto a gigantes se ve chico;|junto a enanos, grande.",["CON GIGANTES: *CHICO","CON ENANOS: *GRANDE"],{}),
 ("Es la ilusión de Ebbinghaus|y tiene más de cien años.",["ILUSIÓN DE *EBBINGHAUS","MÁS DE *100 AÑOS"],{}),
 ("¿Cuál habías escogido?",["¿CUÁL *ESCOGISTE?"],{"expr":"picaro","tail":34}),
],2)
short('short114',["¿Cuál mesa ","ES MÁS LARGA?"],{"set":"playa","bg":"warm","wear":["gorra"]},'mesa114',[
 ("¿Cuál mesa es más larga,|la A o la B?|Comenta antes de que te muestre.",["¿CUÁL ES MÁS *LARGA?","¿LA *A O LA B?","COMENTA *ANTES"],{"tail":30}),
 ("Tomo la tabla de la A,|la giro|y la pongo encima de la B.",["TOMO LA *TABLA A","LA *GIRO","Y LA PONGO *SOBRE B"],{"tail":30,"sfx":[["whoosh","c1",0.16],["thump","c2+20",0.3]]}),
 ("Es exactamente la misma.|Mismo largo,|mismo ancho.",["ES LA *MISMA","MISMO *LARGO","MISMO *ANCHO"],{"expr":"sorpresa","tail":20,"sfx":[["ding",4,0.14]]}),
 ("Tu cerebro ve una mesa en tres D|y estira la que|apunta hacia el fondo.",["TU CEREBRO VE *3D","Y *ESTIRA LA QUE","VA HACIA EL *FONDO"],{"e2":"idea"}),
 ("La dibujó el psicólogo Roger Shepard,|y lo peor:|aunque ya lo sabes,|la sigues viendo más larga.",["LA DIBUJÓ *ROGER SHEPARD","Y LO *PEOR:","AUNQUE YA LO *SABES","LA SIGUES VIENDO *LARGA"],{}),
 ("Mírala otra vez.|¿Cuál habías dicho?",["*MÍRALA OTRA VEZ","¿CUÁL *DIJISTE?"],{"expr":"picaro","tail":34}),
],0)
