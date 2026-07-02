// Browser-safe Google Calendar "create event" link builder.
//
// Identical output to src/google/calendar.js#calendarTemplateLink, but kept in a
// separate module so the offline bundle never imports `googleapis` (which is a
// Node-only dependency and can't run in a WebView).

export function calendarTemplateLink(draft) {
  const fmt = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const params = new URLSearchParams({ action: 'TEMPLATE', text: draft.title || 'Event' });
  if (draft.start) {
    const end = draft.end || new Date(new Date(draft.start).getTime() + 2 * 60 * 60 * 1000).toISOString();
    params.set('dates', `${fmt(draft.start)}/${fmt(end)}`);
  }
  const loc = draft.location?.value || draft.location?.mapsLink;
  if (loc) params.set('location', loc);
  const details = [
    draft.host && `Host: ${draft.host}`,
    draft.location?.mapsLink && `Map: ${draft.location.mapsLink}`,
    draft.notes,
  ]
    .filter(Boolean)
    .join('\n');
  if (details) params.set('details', details);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
