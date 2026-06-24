import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthContext";
import { isUserOnline, ONLINE_THRESHOLD_MS } from "../utils/presence";

const PresenceContext = createContext({ isOnline: () => false });

export function usePresenceMap() {
  return useContext(PresenceContext);
}

/**
 * Subscribes to the users collection (once, while authenticated) and exposes
 * a live isOnline(uid) helper based on the lastSeen threshold. A periodic
 * tick re-renders consumers so users flip to offline once their heartbeat
 * goes stale, even without a new snapshot.
 */
export function PresenceProvider({ children }) {
  const { user } = useAuth();
  const [presence, setPresence] = useState({});
  const [, setTick] = useState(0);

  // Live presence data for all users.
  useEffect(() => {
    if (!user) {
      setPresence({});
      return;
    }

    const unsubscribe = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        const map = {};
        snapshot.forEach((d) => {
          const data = d.data();
          map[d.id] = { online: data.online, lastSeen: data.lastSeen };
        });
        setPresence(map);
      },
      (err) => console.error("PresenceProvider snapshot error:", err)
    );

    return unsubscribe;
  }, [user]);

  // Force a periodic re-render so stale heartbeats age out to offline.
  useEffect(() => {
    if (!user) return;
    const id = setInterval(
      () => setTick((t) => t + 1),
      ONLINE_THRESHOLD_MS / 2
    );
    return () => clearInterval(id);
  }, [user]);

  const isOnline = useCallback((uid) => isUserOnline(presence[uid]), [presence]);

  return (
    <PresenceContext.Provider value={{ isOnline, presence }}>
      {children}
    </PresenceContext.Provider>
  );
}

export default PresenceContext;
