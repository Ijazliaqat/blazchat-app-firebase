import { useEffect } from "react";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

/**
 * usePresence – Fire-and-forget side-effect hook that keeps the
 * current user's Firestore document in sync with their online /
 * offline state.
 *
 * On mount  → sets `online: true`
 * On unmount / beforeunload → sets `online: false`, `lastSeen: serverTimestamp()`
 *
 * @param {string | null | undefined} uid - The currently authenticated user's UID.
 */
export function usePresence(uid) {
  useEffect(() => {
    if (!uid) return;

    const userRef = doc(db, "users", uid);

    // ---- Go online -------------------------------------------------------
    const goOnline = () => {
      updateDoc(userRef, { online: true }).catch((err) =>
        console.error("usePresence goOnline error:", err)
      );
    };

    // ---- Go offline ------------------------------------------------------
    const goOffline = () => {
      updateDoc(userRef, {
        online: false,
        lastSeen: serverTimestamp(),
      }).catch((err) =>
        console.error("usePresence goOffline error:", err)
      );
    };

    // Set online immediately
    goOnline();

    // Listen for the tab/window closing
    window.addEventListener("beforeunload", goOffline);

    // Cleanup: unsubscribe the event listener and mark offline
    return () => {
      window.removeEventListener("beforeunload", goOffline);
      goOffline();
    };
  }, [uid]);
}

export default usePresence;
