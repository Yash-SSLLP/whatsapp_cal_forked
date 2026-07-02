# WhatsApp → Google Calendar backend, containerized for Railway (or any Docker host).
#
# whatsapp-web.js drives WhatsApp Web through Puppeteer, which needs a real
# Chromium + fonts. We install the system Chromium and point Puppeteer at it
# (PUPPETEER_EXECUTABLE_PATH) instead of downloading its own copy.

FROM node:20-bookworm-slim

# Both skip vars: newer Puppeteer reads PUPPETEER_SKIP_DOWNLOAD, older ones
# (pulled transitively by whatsapp-web.js) read PUPPETEER_SKIP_CHROMIUM_DOWNLOAD.
ENV PUPPETEER_SKIP_DOWNLOAD=true \
    PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium \
    NODE_ENV=production

# Chromium + fonts (Latin, Indic scripts and emoji, so QR + rendering work).
RUN apt-get update && apt-get install -y --no-install-recommends \
      chromium \
      ca-certificates \
      dumb-init \
      fonts-liberation \
      fonts-noto-core \
      fonts-noto-color-emoji \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install production dependencies against the lockfile first (better layer caching).
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# App source.
COPY . .

# Session (WhatsApp login) + Google token live on a mounted volume so they
# survive redeploys. Attach a Railway volume at /data (see RAILWAY.md).
ENV WHATSAPP_SESSION_PATH=/data/wwebjs_auth \
    GOOGLE_TOKEN_PATH=/data/tokens/google-token.json
RUN mkdir -p /data

# Railway injects PORT; the app already binds to it (falls back to 3000).
EXPOSE 3000

# dumb-init reaps the zombie Chromium processes Puppeteer can leave behind.
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "src/index.js"]
