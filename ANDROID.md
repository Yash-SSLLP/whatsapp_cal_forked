# Getting the Android app (.apk)

The Android app is now **fully self-contained** — it runs entirely on the phone with
**no backend, no server, no Google login, and no internet**. The invite detection and
`chrono-node` date parsing are bundled into the app and run inside its WebView; confirmed
events are written straight into the phone's calendar (with 1-day + 4-hour reminders).

There is **no hosting step** anymore. See [android/README.md](./android/README.md) for
full details; the short version:

## Build it (Android SDK + JDK 17+)
```bash
npm install            # once, to get chrono-node + esbuild
npm run build:web      # bundle the parser into android/app/src/main/assets/www/
cd android
./gradlew assembleRelease
# → android/app/build/outputs/apk/release/app-release.apk  (signed)
```

No Android SDK locally? Push the repo and run the **Build Android APK** GitHub Actions
workflow (`.github/workflows/android-build.yml`) and download the APK artifact, or open
the `android/` folder in Android Studio and **Build → Build APK(s)**.

## Install on an Android 13+ phone
1. Copy the `.apk` to the phone (or open the download link on it).
2. Tap it → allow **Install unknown apps** for your browser/Files app if prompted.
3. Open it once; the first time you add an event, allow the **Calendar** permission so
   reminders can be set automatically.

## Use it
- **Open the app** → paste invite text → **Read invite** → review → **Add to Calendar**.
- **From WhatsApp** (or anywhere): tap **Share** on an invite → choose **Invite → Calendar**
  → review the details → add. The event lands in your phone's calendar.

Everything is on-device. Nothing is uploaded.
