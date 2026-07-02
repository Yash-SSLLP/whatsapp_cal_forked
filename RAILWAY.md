# Deploying the WhatsApp → Calendar backend to Railway

This runs the **live** backend: it connects to WhatsApp Web (via `whatsapp-web.js`
+ Chromium), auto-detects invites in your chats, parses them, and — after you
confirm on the dashboard — creates Google Calendar events (with 1-day + 4-hour
reminders). The included [`Dockerfile`](./Dockerfile) already bundles Chromium and
the fonts Puppeteer needs, so Railway just builds and runs it.

> ⚠️ **WhatsApp automation is unofficial.** Driving WhatsApp Web with a bot carries
> a real (usually small) risk of your number being flagged/banned, and it can break
> when WhatsApp changes their web client. This app only *reads* the chats you choose
> — it never sends anything — which keeps risk lower, but not zero.

---

## What you'll need
- A **GitHub** account (push this repo there) and a **Railway** account.
- A **Google Cloud** project with an OAuth client (for Calendar). ~10 min, one-time.
- Your **phone with WhatsApp** (to scan a QR once).

---

## Step 1 — Push this repo to GitHub
```bash
git init && git add . && git commit -m "WhatsApp -> Calendar backend"
# create an empty repo on github.com, then:
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## Step 2 — Create the Railway service
1. Railway → **New Project → Deploy from GitHub repo** → pick this repo.
2. Railway reads [`railway.json`](./railway.json) and builds with the **Dockerfile**
   automatically. Let the first build finish (it installs Chromium — a few minutes).

## Step 3 — Add a Volume (so you scan the QR only once)
WhatsApp login + the Google token must survive redeploys.
1. Open the service → **Variables / Settings → Volumes → New Volume**.
2. **Mount path:** `/data`
The Dockerfile already defaults `WHATSAPP_SESSION_PATH=/data/wwebjs_auth` and
`GOOGLE_TOKEN_PATH=/data/tokens/google-token.json`, so the volume is used as-is.

## Step 4 — Get your public URL
Service → **Settings → Networking → Generate Domain**. You'll get something like
`https://your-app.up.railway.app`. Keep it handy for the next two steps.

## Step 5 — Google OAuth (Calendar)
In [Google Cloud Console](https://console.cloud.google.com/):
1. **APIs & Services → Library →** enable **Google Calendar API**.
2. **OAuth consent screen →** External → add your Google account under **Test users**
   (while the app is in "testing" you must be a test user).
3. **Credentials → Create Credentials → OAuth client ID → Web application**.
   - Under **Authorized redirect URIs** add exactly:
     `https://your-app.up.railway.app/oauth2callback`
   - Create, then **Download JSON**.

## Step 6 — Set environment variables on Railway
Service → **Variables** → add:

| Variable | Value |
|---|---|
| `WHATSAPP_MODE` | `whatsapp-web` |
| `DEFAULT_TIMEZONE` | `Asia/Kolkata` (or your IANA zone) |
| `OAUTH_REDIRECT_URI` | `https://your-app.up.railway.app/oauth2callback` |
| `GOOGLE_CLIENT_ID` | your OAuth **client ID** (`…apps.googleusercontent.com`) |
| `GOOGLE_CLIENT_SECRET` | your OAuth **client secret** (`GOCSPX-…`) |
| `GOOGLE_CALENDAR_ID` | `primary` |
| `WHATSAPP_WATCH` | *(optional)* comma-separated chat/group names, e.g. `Family,Invitations` |
| `AUTO_CREATE` | *(optional)* `true` to skip the manual confirm for fully-parsed invites |

Notes:
- `PORT` is provided by Railway automatically — **don't set it**.
- **Leave `PUPPETEER_EXECUTABLE_PATH` unset** — the Docker image already points it at
  the bundled Chromium. (A macOS/Windows Chrome path here will crash the container.)
- Leave `WHATSAPP_WATCH` blank to watch **all** chats (still confirm-gated by default).
- Prefer setting these in Railway's **Variables UI**, not in a committed file — never
  commit real secrets to the repo.

Railway redeploys on save.

## Step 7 — Link WhatsApp + Google (one time)
1. Open `https://your-app.up.railway.app` in a browser.
2. **WhatsApp:** a QR code appears. On your phone: **WhatsApp → Settings → Linked
   Devices → Link a device →** scan it. Status flips to **connected**.
3. **Google:** click **Connect Google** → approve the consent screen → you're
   redirected back and it shows **connected**.

Done. New invites in your watched chats now show up on the dashboard to review &
confirm (or auto-create if you set `AUTO_CREATE=true`). You can also **Share** a
WhatsApp message to the dashboard's share page, or paste text manually.

---

## Using it from your phone
The dashboard is a normal web page — just open the Railway URL on your phone and
add it to your home screen. (The separate offline Android app in [`android/`](./android)
is a *different*, no-backend option; this Railway backend is the always-on automatic one.)

## Troubleshooting
- **QR never appears / crashes on boot:** the service ran out of memory. WhatsApp
  Web + Chromium needs roughly **1 GB RAM** — bump the service's memory in Railway.
- **"Google auth failed" / redirect mismatch:** the `OAUTH_REDIRECT_URI` value, the
  Railway domain, and the **Authorized redirect URI** in Google Cloud must match
  *exactly* (including `https://` and `/oauth2callback`, no trailing slash).
- **Asked to scan the QR again after a redeploy:** the Volume isn't mounted at
  `/data` — re-check Step 3.
- **`403 access_denied` on consent:** add your Google account as a **Test user**
  (Step 5.2), or publish the consent screen.
- **Logs:** Railway → the service → **Deployments → View Logs**.
