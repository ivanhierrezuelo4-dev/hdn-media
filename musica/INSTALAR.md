# Banco de música y SFX — instalar y usar (desde el lote siguiente a los Shorts 93-104)

Carpeta en el PC: `C:\Users\ivanj\video solo claude code\musica\`
(copiar aquí `banco.json`, `elegir.py`, `mezclar.py`, `LICENCIAS.md`; crear `pistas\`, `sfx\`, `largos\`).

## 1. Descargar (una sola vez)
Abrir cada página de `LICENCIAS.md` en un navegador, confirmar que NO tiene el escudo "Content ID Registered",
pulsar "Descarga gratuita" y guardar con el nombre del id: `pistas\cur01.mp3`, `sfx\whoosh1.mp3`, etc.
(Pixabay bloquea descargas por script: hace falta navegador.) Revisión: `python musica\elegir.py --estado`.

## 2. En cada Short (CP2, después de la voz verificada)
```
python musica\elegir.py short105 --tipo pruebalo_en_ti > build\short105\musica.json
python musica\mezclar.py --voz build\short105\voz.wav --eleccion build\short105\musica.json ^
   --sfx gancho@0.0 revelacion@<seg de la revelación> transicion@<seg cambio escena> ... ^
   --out build\short105\mezcla.wav
```
- `--tipo` sale del JSON del Short (tabla `tipos` en banco.json). Sin tipo claro: `--animo curioso|energia|calma`.
- La mezcla reemplaza la música vieja de `make.py` (score.py u otra): el render toma `mezcla.wav` como audio.
- `mezclar.py` BLOQUEA si la música no queda 18-22 dB bajo la voz o el total no queda en -14 LUFS.
- La regla de audio sigue igual: la voz entra ya verificada (sin instrucción del TTS, primera palabra primero);
  mezclar.py no la toca. Después del render, `scripts/qa/audio.py` corre como siempre.
- SFX: 1 en el gancho, 1 en la revelación, whoosh en cambios de escena (máximo 1 cada 4 s).

## 3. Antes de programar
Subir como privado/oculto en YouTube Studio y esperar el chequeo de derechos de autor.
Si hay reclamo: `python musica\elegir.py --reclamo <id> "Content ID de X en short107"` (sale del banco, entra la reserva),
volver a mezclar y renderizar. Un video ya mezclado repite la misma pista si se vuelve a correr elegir.py; para cambiarla,
borrar su fila en `musica\uso.csv` antes.

## 4. Largos
YouTube Audio Library (Studio > Biblioteca de audio, filtro "Atribución no requerida"), guardar en `musica\largos\` y anotar
en la tabla de largos de `LICENCIAS.md`. Mezclar igual con `mezclar.py --pista musica\largos\<archivo>.mp3`.
