# Examen

A Catholic examination of conscience app for desktop and Android. Built with [Tauri v2](https://tauri.app/).

Examen guides you through a traditional examination of conscience, helps you track sins, and generates a confession script with the full Rite of Reconciliation.

## Features

- **Guided Examen Flow** — Begin with a traditional pre-examination prayer (randomly selected from a library), then walk through each sin as a yes/no question. Counts accumulate across multiple examinations.
- **87 sins** organized by the **Ten Commandments**, each tagged as mortal or venial
- **Scripture & Catechism references** — Every sin includes inline citations from the Douay-Rheims Bible and/or the Catechism of the Catholic Church, pre-fetched and bundled for instant offline access
- **Confession script generator** — Produces the full Rite of Reconciliation dialogue including a randomly selected Act of Contrition from a library of traditional prayers
- **Track instances** with counts and optional comments
- **Mark sins as confessed** individually or in bulk
- **Google Drive sync** (optional) — Sign in with Google to sync data across devices. Data is cached in-memory for instant response and synced in the background.
- **Offline-first** — All data persists locally. Google Drive is a background sync layer, not a dependency.
- **Cross-platform** — Windows, Android (macOS/Linux/iOS possible with Tauri v2)

## Downloads

### Windows
- [**Examen_1.0.0_x64-setup.exe**](https://github.com/Ceikry/Examen/releases/latest/download/Examen_1.0.0_x64-setup.exe) — NSIS installer (3.8 MB)
- [**Examen_1.0.0_x64_en-US.msi**](https://github.com/Ceikry/Examen/releases/latest/download/Examen_1.0.0_x64_en-US.msi) — MSI installer (5.5 MB)
- [**examination-of-conscience.exe**](https://github.com/Ceikry/Examen/releases/latest/download/examination-of-conscience.exe) — Portable executable (16 MB, no install needed)

### Android
- [**examen-release.apk**](https://github.com/Ceikry/Examen/releases/latest/download/examen-release.apk) — Universal APK (18 MB, sideload)

## Screenshots

*Coming soon*

## Google Drive Setup (Optional)

To enable cross-device sync:

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project and enable the **Google Drive API**
3. Create **OAuth 2.0 credentials** (Desktop application type)
4. Configure the OAuth consent screen with `drive.file` and `userinfo.email` scopes
5. Copy your `client_id` and `client_secret` into `google-credentials.json` and `src/google-credentials.json`

## Building from Source

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Rust](https://rustup.rs/) (stable toolchain)
- [Tauri CLI](https://tauri.app/): `npm install -g @tauri-apps/cli@^2`

### Desktop

```bash
npm install
npx tauri build
```

Outputs are in `src-tauri/target/release/` and `src-tauri/target/release/bundle/`.

### Android

Additional prerequisites:
- Android SDK with NDK r25+
- Java 17+
- Set `ANDROID_HOME`, `NDK_HOME`, `JAVA_HOME`
- Add Android Rust targets: `rustup target add aarch64-linux-android`

```bash
npx tauri android init
npx tauri android build
```

### Updating References

To re-fetch all Scripture and Catechism references:

```bash
node fetch-references.js
```

This pre-fetches 127 references (Douay-Rheims Bible via jsDelivr CDN, CCC via scborromeo.org) into `src/references.json`.

## Architecture

```
src/                    # Frontend (HTML/CSS/JS)
  index.html            # Main UI
  main.js               # App logic, sin database, examen flow, Google auth
  styles.css            # Parchment theme, responsive layout
  references.json       # Pre-fetched CCC & Scripture texts
  google-credentials.json
src-tauri/              # Tauri backend (Rust)
  src/lib.rs            # OAuth listener, CCC fetcher, URL opener
  Cargo.toml
  tauri.conf.json
  capabilities/
  icons/
```

## License

MIT
