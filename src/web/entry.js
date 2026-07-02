// Entry point for the offline (no-backend) Android bundle.
//
// It reuses the exact same detection/parsing logic as the server — detector.js,
// parser.js, the i18n normalizers and the location classifier — so multilingual
// (English / Hinglish / Hindi / regional) support is identical. Everything runs
// inside the WebView; nothing is sent to a server.
//
// esbuild rewrites every `config.js` import to `config.browser.js` (see
// scripts/build-web.mjs) so no dotenv / node:path ends up in the bundle.

import { detectInvite } from '../invite/detector.js';
import { parseInvite } from '../invite/parser.js';
import { classifyLocation, mapsSearchLink } from '../invite/location.js';
import { calendarTemplateLink } from './calendar-link.js';

globalThis.InviteKit = {
  detectInvite,
  parseInvite,
  classifyLocation,
  mapsSearchLink,
  calendarTemplateLink,
};
