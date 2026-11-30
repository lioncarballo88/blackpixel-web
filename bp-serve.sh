#!/usr/bin/env bash
set -u

cd /vscode-vfs/github/lioncarballo88/blackpixel-web/bin || { echo "ERROR: cannot cd into bin"; exit 1; }

echo "PWD=$(pwd)"
echo "===LIST_START==="
ls -la | head -40
echo "===LIST_END==="

LOG=/vscode-vfs/github/lioncarballo88/blackpixel-web/bp-serve.log

for PORT in 8000 8010 5500; do
  if curl -s --max-time 2 -o /dev/null "http://127.0.0.1:${PORT}/" 2>/dev/null; then
    echo "SKIP: port ${PORT} already responding"
    continue
  fi

  if command -v python3 >/dev/null 2>&1; then
    CMD="python3 -m http.server ${PORT}"
    nohup python3 -m http.server "${PORT}" > "${LOG}" 2>&1 < /dev/null &
  elif command -v python >/dev/null 2>&1; then
    CMD="python -m http.server ${PORT}"
    nohup python -m http.server "${PORT}" > "${LOG}" 2>&1 < /dev/null &
  elif command -v npx >/dev/null 2>&1; then
    CMD="npx --yes serve -l ${PORT}"
    nohup npx --yes serve -l "${PORT}" > "${LOG}" 2>&1 < /dev/null &
  else
    echo "ERROR: no python3, python, or npx found"
    exit 1
  fi

  PID=$!
  disown "${PID}" 2>/dev/null || disown 2>/dev/null || true
  echo "STARTED: ${CMD} (pid=${PID})"
  sleep 3

  CODE=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "http://127.0.0.1:${PORT}/" || echo "ERR")
  echo "HTTP_CODE=${CODE}"

  if [ "${CODE}" = "200" ] || [ "${CODE}" = "304" ]; then
    echo "===FIRST_LINE_START==="
    curl -s --max-time 5 "http://127.0.0.1:${PORT}/" | head -n 1
    echo "===FIRST_LINE_END==="
    echo "===LOG_TAIL_START==="
    tail -n 30 "${LOG}" 2>/dev/null
    echo "===LOG_TAIL_END==="
    echo "RESULT: SUCCESS port=${PORT} command=\"${CMD}\""
    exit 0
  else
    echo "RESULT: FAILED port=${PORT} code=${CODE}"
    echo "===LOG_TAIL_START==="
    tail -n 30 "${LOG}" 2>/dev/null
    echo "===LOG_TAIL_END==="
    kill "${PID}" 2>/dev/null || true
  fi
done

echo "RESULT: ALL_PORTS_FAILED"
exit 1
