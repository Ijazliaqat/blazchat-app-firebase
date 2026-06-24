import { useEffect } from "react";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { HEARTBEAT_INTERVAL_MS } from "../utils/presence";

/**
 * Keeps the signed-in user's presence fresh via a periodic heartbeat.
 * Writes `online` + `lastSeen` on mount, every HEARTBEAT_INTERVAL_MS while
 * the tab is visible, and on visibility/unload changes. Combined with the
 * lastSeen threshold in utils/presence, this stays correct even when an
 * "offline" write is missed (crash, lost connection, killed tab).
 */
export function usePresence(uid) {
  useEffect(() => {
    if (!uid) return;

    const userRef = doc(db, "users", uid);

    const beat = (online) => {
      updateDoc(userRef, { online, lastSeen: serverTimestamp() }).catch((err) =>
        // Expected to fail right after sign-out (rules deny); harmless.
        console.error("usePresence heartbeat error:", err)
      );
    };

    // Immediate beat so the user shows online without waiting a full interval.
    beat(true);

    // Periodic heartbeat -- only while the tab is actually visible.
    const intervalId = setInterval(() => {
      if (document.visibilityState === "visible") beat(true);
    }, HEARTBEAT_INTERVAL_MS);

    // Reflect tab focus changes immediately.
    const handleVisibility = () => {
      beat(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // Best-effort offline marker when the tab closes.
    const handleUnload = () => beat(false);
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("beforeunload", handleUnload);
      beat(false);
    };
  }, [uid]);
}

export default usePresence;
