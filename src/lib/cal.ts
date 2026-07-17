/**
 * Cal.com booking helpers.
 * Set NEXT_PUBLIC_CAL_LINK to a full URL (https://cal.com/you/30min)
 * or a path (you/30min). Availability (Mon–Fri, free slots) is controlled
 * in your Cal.com event settings — the embed shows those slots automatically.
 */

function rawCalLink() {
  return process.env.NEXT_PUBLIC_CAL_LINK?.trim() ?? "";
}

/** Path used by @calcom/embed-react (e.g. "username/30min") */
export function getCalEmbedPath(): string | null {
  const raw = rawCalLink();
  if (!raw) return null;

  return raw
    .replace(/^https?:\/\/(www\.)?cal\.com\//i, "")
    .replace(/^\//, "")
    .split("?")[0]
    .replace(/\/$/, "") || null;
}

/** Full booking URL for <a href> */
export function getCalBookingUrl(): string | null {
  const raw = rawCalLink();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;

  const path = getCalEmbedPath();
  return path ? `https://cal.com/${path}` : null;
}
