#!/usr/bin/env bash
# Prépare le projet Android : copie l'appli web (racine du dépôt) dans apk/www, crée le projet Android, met l'icône et la version.
set -euo pipefail
cd "$(dirname "$0")"
VERSION="${1:-1.0.0}"; CODE="${2:-1}"
rm -rf www android node_modules && mkdir www
for f in index.html manifest.webmanifest confidentialite.html css js fonts icons vendor; do
  if [ -e "../$f" ]; then cp -r "../$f" www/; else echo "Fichier absent (ignoré) : $f"; fi
done
test -f www/index.html || { echo "ERREUR : index.html introuvable à la racine du dépôt"; exit 1; }
npm install --no-audit --no-fund
npx cap add android
python3 -c "import PIL" 2>/dev/null || python3 -m pip install --quiet --break-system-packages pillow || python3 -m pip install --quiet pillow
python3 icones.py ../icons/icon-512.png android/app/src/main/res
rm -rf android/app/src/main/res/mipmap-anydpi-v26
# Autorisations : installer une mise à jour, notifications à l'heure exacte
MANIFEST=android/app/src/main/AndroidManifest.xml
sed -i 's#</manifest>#    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />\n    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />\n    <uses-permission android:name="android.permission.USE_BIOMETRIC" />\n    <uses-permission android:name="android.permission.USE_FINGERPRINT" />\n</manifest>#' "$MANIFEST"
grep -n "uses-permission" "$MANIFEST"
sed -i "s/versionCode 1/versionCode $CODE/; s/versionName \"1.0\"/versionName \"$VERSION\"/" android/app/build.gradle
grep -n "versionCode\|versionName\|applicationId" android/app/build.gradle
npx cap sync android
chmod +x android/gradlew
echo "Projet Android prêt."
