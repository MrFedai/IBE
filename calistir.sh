#!/usr/bin/env bash
# Uygulamayı açar: Node'u bulur, gerekirse paketleri kurar, sunucuyu başlatıp tarayıcıyı açar.
set -euo pipefail
cd "$(dirname "$0")"

if ! command -v npm >/dev/null; then
  # Bu makinede Node, Gradle'ın indirdiği kopyada duruyor.
  yerel=$(ls -d "$HOME"/dev/gradle/nodejs/node-*/bin 2>/dev/null | sort -V | tail -1 || true)
  [ -n "$yerel" ] || { echo "Node.js bulunamadı. Kur: https://nodejs.org (22 ya da üstü)"; exit 1; }
  export PATH="$yerel:$PATH"
fi
echo "Node $(node -v)"

if [ ! -d node_modules ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  echo "Paketler kuruluyor…"
  npm ci --progress=true
fi
echo "Açılıyor: http://localhost:5180 (durdurmak için Ctrl+C)"
exec npm run dev -- --open
