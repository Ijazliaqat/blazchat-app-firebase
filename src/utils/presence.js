// How often a signed-in client writes a heartbeat to its own user doc.
export const HEARTBEAT_INTERVAL_MS = 30000;

// A user is considered "online" if their last heartbeat is newer than this.
// Must be larger than HEARTBEAT_INTERVAL_MS so a single missed beat doesn't
// flip an active user to offline.
export const ONLINE_THRESHOLD_MS = 60000;

/**
 * Decide whether a user is online from their stored presence fields.
 * Robust to missed "offline" writes: if heartbeats stop, the user is
 * treated as offline once lastSeen ages past the threshold.
 *
 * @param {{ online?: boolean, lastSeen?: any }} presence
 */
export function isUserOnline(presence) {
  if (!presence || !presence.online || !presence.lastSeen) return false;

  const { lastSeen } = presence;
  // Firestore Timestamp -> Date, or accept a raw date/number.
  const date = lastSeen.toDate ? lastSeen.toDate() : new Date(lastSeen);
  if (Number.isNaN(date.getTime())) return false;

  return Date.now() - date.getTime() < ONLINE_THRESHOLD_MS;
}
