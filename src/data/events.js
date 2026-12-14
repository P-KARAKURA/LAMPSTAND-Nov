// Time-limited announcements. The banner and "Happening now" card hide themselves after `until`.
export const santaCamp = {
  path: '/somewhere-in-africa#santa-camp',
  until: '2026-12-21T23:59:59+02:00', // end of December 21, Kigali time
}

export function isUpcoming(event, now = new Date()) {
  return now <= new Date(event.until)
}
