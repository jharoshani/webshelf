const ratings = new Map();

/**
 * Returns the in-memory rating (0-5) for an app during the current session.
 * Resets to 0 on page refresh.
 */
export function getAppRating(appId) {
  return ratings.get(appId) ?? 0;
}

/**
 * Stores a 1-5 rating in memory for the current session.
 */
export function setAppRating(appId, value) {
  const normalized = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
  ratings.set(appId, normalized);
  return normalized;
}
