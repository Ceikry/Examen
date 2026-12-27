# Examen

A Catholic examination of conscience and confession guide, built with Tauri 2 (Rust) and Svelte 5.

- Opens each examination with a randomly chosen traditional prayer to the Holy Spirit / before confession.
- Walks through ~130 questions (Ten Commandments, Precepts of the Church, the Church's laws on marriage) one at a time. Questions for married people, parents, students, people living with their parents, and employers appear only if they apply.
- Two ways to examine: **guided** (one question at a time, opening with prayer) or **from a list** (every question grouped by section, with search; tick only what applies).
- **Yes / No** for each question. **Yes** asks how many times (with an "about" option for estimates) and takes an optional note.
- The **?** next to each question shows whether it is grave matter, can be grave, or is ordinarily venial, why, and the Catechism (CCC), Scripture, Canon Law, and magisterial citations.
- Ends with a random Act of Contrition, then generates a step-by-step confession script. The script uses the time since your last confession ("It has been 14 months since my last confession"), lists sins of grave matter first, and adds guidance where a sin needs it (for example, a concealed sin or a Church penalty).
- Scripts are kept in the app until you delete them, one at a time or all confessed ones at once. **Save a copy** exports a `.txt`:
  - **Desktop:** a native Save dialog, starting in Documents.
  - **Android:** straight into the public **Downloads** folder.
  - **iOS:** the app's Documents folder, shown in the Files app under *On My iPhone › Examen*.
- Tracks your last confession date. **I've made this confession** updates it.
- Unfinished examinations are saved as you go and can be resumed.

Everything is stored locally in `examen.json` in the app's data directory (e.g. `~/.local/share/com.ceikry.examen/` on Linux). Nothing is sent over the network.

## Sources

Questions are merged and de-duplicated from three documents: *An Examination of Conscience for Adults*, *Examination of Conscience* (Ascension), and *A Detailed Catholic Examination of Conscience* (2nd ed.). Gravity labels and citations were checked against the Catechism of the Catholic Church, the 1983 Code of Canon Law (with the 2021 revision of Book VI), and Scripture (RSV-CE numbering, with NABRE numbering noted where it differs).

## Project layout

```
src/lib/questions.ts   question bank: text, confession wording, gravity, citations
src/lib/prayers.ts     opening prayers, acts of contrition, thanksgiving
src/lib/script.ts      confession script builder and .txt export
src/lib/api.ts         calls into Rust (falls back to localStorage in a plain browser)
src/components/        Svelte UI
src-tauri/src/store.rs JSON persistence
src-tauri/src/export.rs  save dialog (desktop) / Downloads (Android) / Documents (iOS)
src-tauri/gen/android/app/src/main/java/com/ceikry/examen/DownloadsPlugin.kt
                       MediaStore writer for Android Downloads
src-tauri/Info.ios.plist  exposes the Documents folder to the iOS Files app
```

## Develop

```bash
npm install
npm run tauri dev        # desktop app with hot reload
npm run dev              # UI only, in a browser (uses localStorage)
npm run check            # Svelte/TypeScript checks
cd src-tauri && cargo test
```

## Build

```bash
npm run tauri build                       # desktop installers (deb/rpm/AppImage, msi, dmg)

export ANDROID_HOME=$HOME/Android/Sdk
export NDK_HOME=$ANDROID_HOME/ndk/<version>
npm run tauri android build -- --apk      # release APK/AAB (needs signing config)
npm run tauri android dev                 # run on a device/emulator

npm run tauri ios init && npm run tauri ios build   # macOS + Xcode only
```

### Icons

`app-icon/icon.svg` is the source icon. After changing it, regenerate every platform's icons, then the Android adaptive icon layers (cross on a solid background, plus a themed/monochrome layer):

```bash
npx tauri icon app-icon/icon.svg --ios-color "#2d2048"
app-icon/android-adaptive.sh          # needs Inkscape
```
