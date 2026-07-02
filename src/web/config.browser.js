// Browser-safe stand-in for src/config.js used only by the offline Android bundle.
// The Node config pulls in dotenv + node:path, which don't exist in a WebView.
// The offline app only needs a timezone and the "auto" location behaviour, so we
// keep a tiny static object and let the UI pass a real timezone at parse time.

export const config = {
  google: {
    // Overwritten at runtime by the app with the device timezone.
    timezone:
      (typeof Intl !== 'undefined' &&
        Intl.DateTimeFormat().resolvedOptions().timeZone) ||
      'UTC',
    calendarId: 'primary',
  },
  location: {
    // The offline app never calls Google Places; vague locations are turned into
    // a plain Maps search link on the device instead.
    mode: 'manual',
    placesApiKey: '',
    defaultRegion: '',
    defaultLocation: '',
  },
  reminders: [24 * 60, 4 * 60], // 1 day + 4 hours before
};

export function watchListMatches() {
  return true;
}
