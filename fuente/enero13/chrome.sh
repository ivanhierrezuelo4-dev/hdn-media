#!/bin/bash
# Quita el "sin proxy" que Remotion fuerza y usa el proxy HTTPS del contenedor (TLS se sigue verificando).
a=(); for x in "$@"; do case "$x" in --no-proxy-server|--proxy-server=*|--proxy-bypass-list=*) ;; *) a+=("$x");; esac; done
exec /opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell --proxy-server="$HTTPS_PROXY" --proxy-bypass-list="localhost;127.0.0.1" "${a[@]}"
