#!/usr/bin/env bash
# Signe l'APK avec la clé gardée dans les « secrets » de GitHub.
set -euo pipefail
cd "$(dirname "$0")"
VERSION="${VERSION:-1.0.0}"
KS="$RUNNER_TEMP/carnet-prof.keystore"
echo "$KEYSTORE_B64" | base64 -d > "$KS"
BT="$(ls "$ANDROID_HOME/build-tools" | sort -V | tail -1)"
APKSIGNER="$ANDROID_HOME/build-tools/$BT/apksigner"
BRUT="android/app/build/outputs/apk/release/app-release-unsigned.apk"
test -f "$BRUT" || { echo "ERREUR : APK non signé introuvable ($BRUT)"; ls -R android/app/build/outputs || true; exit 1; }
"$APKSIGNER" sign --ks "$KS" --ks-key-alias "$KEY_ALIAS" --ks-pass env:KS_PASS --key-pass env:KEY_PASS --out "carnet-prof-$VERSION.apk" "$BRUT"
"$APKSIGNER" verify --print-certs "carnet-prof-$VERSION.apk"
rm -f "$KS"
ls -la "carnet-prof-$VERSION.apk"
