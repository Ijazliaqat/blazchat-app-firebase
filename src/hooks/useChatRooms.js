import { useState, useEffect, useCallback } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

/**
 * useChatRooms – Real-time hook that keeps a live, sorted list of
 * chat rooms and exposes a helper to create new ones.
 *
 * Rooms are ordered by `lastMessage.timestamp` descending so the
 * most recently active room appears first.
 *
 * @returns {{
 *   rooms:      Array<object>,
 *   loading:    boolean,
 *   error:      string | null,
 *   createRoom: (name: string, description: string, user: object) => Promise<import("firebase/firestore").DocumentReference>
 * }}
 */
export function useChatRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ---- Real-time listener ------------------------------------------------
  useEffect(() => {
    const roomsRef = collection(db, "rooms");
    const q = query(roomsRef, orderBy("lastMessage.timestamp", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const roomList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRooms(roomList);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error("useChatRooms snapshot error:", err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // ---- Create a new room -------------------------------------------------
  const createRoom = useCallback(async (name, description, user) => {
    try {
      const roomsRef = collection(db, "rooms");
      const docRef = await addDoc(roomsRef, {
        name,
        description,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        members: [user.uid],
        lastMessage: {
          text: "",
          senderId: "",
          senderName: "",
          timestamp: serverTimestamp(),
        },
      });
      return docRef;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  return { rooms, loading, error, createRoom };
}

export default useChatRooms;
