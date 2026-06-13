/**
 * formatDate - Converts a Firestore Timestamp or JS Date into a
 * human-readable string with relative time for recent dates.
 *
 * Examples:
 *   - Just now        (< 1 minute ago)
 *   - 5 minutes ago   (< 1 hour ago)
 *   - 2 hours ago     (< today midnight)
 *   - Yesterday 3:42 PM
 *   - Mar 12, 2025 9:15 AM
 */

/**
 * @param {import("firebase/firestore").Timestamp | Date | {seconds: number} | null} timestamp
 * @returns {string}
 */
export function formatDate(timestamp) {
  if (!timestamp) return "";

  // Normalize to a JS Date -------------------------------------------------
  let date;
  if (typeof timestamp.toDate === "function") {
    // Firestore Timestamp
    date = timestamp.toDate();
  } else if (timestamp instanceof Date) {
    date = timestamp;
  } else if (typeof timestamp.seconds === "number") {
    // Plain object with seconds (e.g. from serverTimestamp pending write)
    date = new Date(timestamp.seconds * 1000);
  } else {
    return "";
  }

  const now = new Date();
  const diffMs = now - date;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);

  // ---- Relative time for "today" ------------------------------------------
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  if (isToday) {
    if (diffSeconds < 60) return "Just now";
    if (diffMinutes < 60) {
      return `${diffMinutes} minute${diffMinutes === 1 ? "" : "s"} ago`;
    }
    return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
  }

  // ---- Yesterday -----------------------------------------------------------
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  const timeString = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  if (isYesterday) {
    return `Yesterday ${timeString}`;
  }

  // ---- Older dates ---------------------------------------------------------
  const dateString = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return `${dateString} ${timeString}`;
}

export default formatDate;
