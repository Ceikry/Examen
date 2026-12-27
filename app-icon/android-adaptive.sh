#!/bin/sh
# Renders the Android adaptive icon layers. Run after `npx tauri icon app-icon/icon.svg --ios-color "#2d2048"`,
# which overwrites the foreground with the full tile icon. Requires Inkscape.
set -e
cd "$(dirname "$0")/.."
RES=src-tauri/gen/android/app/src/main/res
for d in mdpi:108 hdpi:162 xhdpi:216 xxhdpi:324 xxxhdpi:432; do
  dir=${d%%:*}; px=${d##*:}
  inkscape app-icon/android-foreground.svg --export-type=png --export-width="$px" --export-filename="$RES/mipmap-$dir/ic_launcher_foreground.png" 2>/dev/null
  inkscape app-icon/android-monochrome.svg --export-type=png --export-width="$px" --export-filename="$RES/mipmap-$dir/ic_launcher_monochrome.png" 2>/dev/null
done
cat > "$RES/mipmap-anydpi-v26/ic_launcher.xml" <<'XML'
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <background android:drawable="@color/ic_launcher_background"/>
  <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
  <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>
</adaptive-icon>
XML
echo "Android adaptive icon updated"
