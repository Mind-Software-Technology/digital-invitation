/**
 * Builds a Google Calendar deep-link URL for the wedding event.
 */
export function buildGoogleCalendarUrl({ title, startIso, endIso, location, details }) {
  const formatCalDate = (iso) =>
    new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${formatCalDate(startIso)}/${formatCalDate(endIso)}`,
    location,
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
