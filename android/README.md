# Invite → Calendar (offline Android app)

A small **fully offline** Android app (min **Android 13**, target Android 14). It needs
**no server, no backend, no Google login, and no internet** — everything runs on the phone.

## What it does
1. **Read an invite** — paste invite text, or **Share** a WhatsApp message into the app.
2. **Parse on-device** — the same multilingual engine as the web version (English,
   Hinglish, Hindi and other Indian scripts) runs inside the app's WebView, extracting
   the title, date, time and location. Vague fields are flagged **needs input**.
3. **Add to your calendar** — after you review/edit, the event is written straight into
   the phone's calendar (with **1-day + 4-hour reminders**) via Android's calendar
   provider. If you decline the calendar permission, it opens your calendar app's
   "new event" screen pre-filled instead.

Nothing leaves the phone. The only optional network use is the *"Open in Google
Calendar (web)"* link, if you choose it.

### How it's built (no backend)
- `assets/www/` — the offline UI (`index.html`, `app.css`, `app.js`).
- `assets/www/parser.bundle.js` — the detection + `chrono-node` parsing pipeline from
  `src/` bundled to a browser IIFE by `scripts/build-web.mjs` (global `InviteKit`).
- `MainActivity.kt` — loads the bundled page and exposes a tiny `AndroidCal` bridge
  that writes the confirmed event to the device calendar.

Rebuild the web bundle after editing anything under `src/`:
```bash
npm run build:web        # → android/app/src/main/assets/www/parser.bundle.js
```

---

## Building the APK

### Command line (Android SDK + JDK 17+)
```bash
npm run build:web                 # refresh the on-device parser bundle
cd android
./gradlew assembleRelease         # signed → app/build/outputs/apk/release/app-release.apk
#   or: ./gradlew assembleDebug   # → app/build/outputs/apk/debug/app-debug.apk
```
> Gradle must run on JDK 17–21. If your default `java` is older, point `JAVA_HOME`
> at a JDK 17+ before building, e.g. on Windows PowerShell:
> `$env:JAVA_HOME="C:\Program Files\Java\jdk-21.0.11"; .\gradlew.bat assembleRelease`
> (or uncomment `org.gradle.java.home` in `android/gradle.properties` locally — but
> don't commit a machine path, it would override the JDK on CI).

The release APK is signed with the bundled `app/invitecal.jks` (fine for personal use;
not a Play Store key).

### Android Studio
Open the `android/` folder, let Gradle sync, then **Build → Build APK(s)**.

### GitHub Actions (no local tools)
Push the repo and run the **Build Android APK** workflow
(`.github/workflows/android-build.yml`); download the APK artifact.

---

## Installing on your phone (Android 13+)
1. Copy `app-release.apk` to the phone (USB, Drive, email to yourself, etc.).
2. Open it with the Files app → allow **Install unknown apps** for that app when asked.
3. Install. You'll see **Invite → Calendar** in your launcher and Share sheet.

## Using it
- **Open the app** → paste invite text → **Read invite** → review → **Add to Calendar**.
  The first time, allow the **Calendar** permission so reminders can be set automatically.
- **From WhatsApp** → open a message → ⋮ / Share → **Invite → Calendar** → review → add.

---

## Project facts
- `applicationId` / namespace: `com.sequencesurface.invitecal`
- minSdk 33 (Android 13), targetSdk 34, compileSdk 34
- Kotlin 1.9.24, Android Gradle Plugin 8.5.2, Gradle 8.7
- Permissions: `READ_CALENDAR`, `WRITE_CALENDAR` (to save events + reminders),
  `INTERNET` (only for the optional Google Calendar web link).
- No third-party SDKs, no analytics, no server.
