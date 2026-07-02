import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { google } from 'googleapis';
import { config } from '../config.js';

const SCOPES = ['https://www.googleapis.com/auth/calendar.events'];

// Redirect URI the OAuth flow uses. Locally this is the dashboard's own
// /oauth2callback; in the cloud set OAUTH_REDIRECT_URI to the public URL.
const REDIRECT_URI = config.google.redirectUri;

/**
 * Load the OAuth client credentials. Prefers GOOGLE_CREDENTIALS_JSON (raw or
 * base64) so cloud hosts don't need a file on disk; falls back to the file path.
 */
function loadClientCredentials() {
  // Simplest: client id + secret passed as their own env vars.
  if (config.google.clientId && config.google.clientSecret) {
    return { client_id: config.google.clientId, client_secret: config.google.clientSecret };
  }
  let raw;
  if (config.google.credentialsJson) {
    const txt = config.google.credentialsJson;
    // Accept either raw JSON or a base64-encoded blob.
    const decoded = txt.trim().startsWith('{')
      ? txt
      : Buffer.from(txt, 'base64').toString('utf8');
    raw = JSON.parse(decoded);
  } else {
    if (!fs.existsSync(config.google.credentialsPath)) {
      throw new Error(
        `Google credentials not found. Set GOOGLE_CLIENT_ID + GOOGLE_CLIENT_SECRET ` +
        `(easiest in the cloud), or GOOGLE_CREDENTIALS_JSON, or place the OAuth client ` +
        `JSON at ${config.google.credentialsPath} (see SETUP.md).`
      );
    }
    raw = JSON.parse(fs.readFileSync(config.google.credentialsPath, 'utf8'));
  }
  const creds = raw.installed || raw.web;
  if (!creds) throw new Error('credentials JSON missing "installed"/"web" key.');
  return creds;
}

function makeOAuthClient() {
  const { client_id, client_secret } = loadClientCredentials();
  return new google.auth.OAuth2(client_id, client_secret, REDIRECT_URI);
}

function saveToken(tokens) {
  fs.mkdirSync(path.dirname(config.google.tokenPath), { recursive: true });
  fs.writeFileSync(config.google.tokenPath, JSON.stringify(tokens, null, 2));
}

/** Returns an authorized OAuth2 client if a cached token exists, else null. */
export function getAuthorizedClientSync() {
  if (!fs.existsSync(config.google.tokenPath)) return null;
  const client = makeOAuthClient();
  client.setCredentials(JSON.parse(fs.readFileSync(config.google.tokenPath, 'utf8')));
  client.on('tokens', (t) => {
    const merged = { ...client.credentials, ...t };
    saveToken(merged);
  });
  return client;
}

export function isAuthorized() {
  return fs.existsSync(config.google.tokenPath);
}

export function getConsentUrl() {
  const client = makeOAuthClient();
  return {
    client,
    url: client.generateAuthUrl({ access_type: 'offline', prompt: 'consent', scope: SCOPES }),
  };
}

/**
 * Exchange an authorization code for tokens and cache them. Used by the
 * dashboard's /oauth2callback route (the cloud-friendly path — the user's own
 * browser hits the public redirect URI, so no server-side browser is needed).
 */
export async function exchangeCodeForToken(code) {
  const client = makeOAuthClient();
  const { tokens } = await client.getToken(code);
  client.setCredentials(tokens);
  saveToken(tokens);
  return client;
}

/**
 * Full interactive consent flow for LOCAL CLI use (`npm run auth`). Spins up a
 * tiny local server on the redirect URI's port to catch the code. This path is
 * only for localhost; in the cloud the dashboard's /oauth2callback handles it.
 */
export async function runConsentFlow({ onUrl } = {}) {
  const { client, url } = getConsentUrl();
  if (onUrl) onUrl(url);

  const redirect = new URL(REDIRECT_URI);
  const port = Number(redirect.port) || 80;

  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      if (!req.url.startsWith(redirect.pathname)) {
        res.writeHead(404); res.end(); return;
      }
      try {
        const code = new URL(req.url, REDIRECT_URI).searchParams.get('code');
        const { tokens } = await client.getToken(code);
        client.setCredentials(tokens);
        saveToken(tokens);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h2>✅ Google Calendar connected. You can close this tab and return to the dashboard.</h2>');
        server.close();
        resolve(client);
      } catch (err) {
        res.writeHead(500); res.end('Auth error: ' + err.message);
        server.close();
        reject(err);
      }
    });
    server.listen(port);
  });
}

// CLI: `npm run auth`
if (import.meta.url === `file://${process.argv[1]}`) {
  const open = (await import('open')).default;
  console.log('Opening Google consent screen in your browser…');
  await runConsentFlow({ onUrl: (u) => open(u).catch(() => console.log('Open this URL manually:\n' + u)) });
  console.log('Done. Token saved to', config.google.tokenPath);
  process.exit(0);
}
