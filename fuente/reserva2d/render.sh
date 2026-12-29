export ASR_MODEL=/home/user/models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8
for s in "$@"; do python3 scripts/make.py short$s final > out/short$s/render.log 2>&1 || echo FAIL $s; python3 /mnt/project-files/canal/mods/candado-audio/candado.py check out/short$s/short$s.mp4 --guion shorts/short$s.json 2>&1 | tail -6; echo "== done $s"; done
