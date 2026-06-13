import { useState, useEffect } from "react";
import { formatDate } from "../../utils/formatDate";

/**
 * TimeAgo -- Displays a relative time string that auto-updates every
 * 60 seconds for recent timestamps.
 *
 * @param {{ timestamp: import("firebase/firestore").Timestamp | Date | null }} props
 */
export default function TimeAgo({ timestamp }) {
  const [display, setDisplay] = useState(() => formatDate(timestamp));

  useEffect(() => {
    // Re-compute immediately when timestamp changes
    setDisplay(formatDate(timestamp));

    if (!timestamp) return;

    // Refresh every 60 seconds so relative strings stay current
    const interval = setInterval(() => {
      setDisplay(formatDate(timestamp));
    }, 60_000);

    return () => clearInterval(interval);
  }, [timestamp]);

  if (!display) return null;

  return (
    <time className="text-xs text-gray-400 whitespace-nowrap" title={display}>
      {display}
    </time>
  );
}
