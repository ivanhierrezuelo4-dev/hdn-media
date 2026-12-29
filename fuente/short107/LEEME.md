# short107 «Vas a hacer crecer a Nodo» (29-dic-2026, hecho en la nube)
- shorts/short107.json -> shorts/ del PC; props107.tsx -> src/nodo/utileria/ (+ `import './props107';` en index.ts).
- Short.tsx: nueva opción de escena `"freeze": true` (plano clavado para ilusiones: sin push-in, sin vaivén, fondo quieto). Reemplaza src/nodo/Short.tsx.
- vo_long.py (align): 1) el ASR escribe "5" y el guion "cinco" -> se pasan cifras a palabras antes de alinear; 2) el final de la última palabra se busca cerca de su fin (antes se comía "cinco"/"diez" en los conteos). Reemplaza scripts/vo_long.py.
- QA: qa.md PASA (100 % guion, 0 palabras de más, 1.ª voz "Vas" a 0,24 s, -14,1 LUFS).
