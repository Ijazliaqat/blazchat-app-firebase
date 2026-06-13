import { useState, useEffect, useCallback, useRef } from "react";
import {
  collection,
  doc,
  query,
  orderBy,
  limit,
  onSnapshot,
  startAfter,
  getDocs,
  writeBatch,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "../firebase";

const PAGE_SIZE = 50;

/**
 * useMessages – Real-time messages hook for a single chat room.
 *
 * Subscribes to the latest PAGE_SIZE messages and exposes a
 * `loadOlderMessages` function for backwards pagination.
 * `sendMessage` uses a WriteBatch so the new message document and
 * the parent room's `lastMessage` field are updated atomically.
 *
 * @param {string | null} roomId
 * @returns {{
 *   messages:          Array<object>,
 *   loading:           boolean,
 *   sendMessage:       (roomId: string, text: string, user: object, imageUrl?: string | null) => Promise<void>,
 *   loadOlderMessages: () => Promise<void>,
 *   hasMore:           boolean
 * }}
 */
export function useMessages(roomId) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  // Cursor pointing to the oldest message currently loaded.
  const oldestSnapshotRef = useRef(null);

  // ---- Real-time listener for the latest PAGE_SIZE messages ---------------
  useEffect(() => {
    if (!roomId) {
      setMessages([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setHasMore(true);
    oldestSnapshotRef.current = null;

    const messagesRef = collection(db, "rooms", roomId, "messages");
    const q = query(messagesRef, orderBy("createdAt", "asc"), limit(PAGE_SIZE));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const msgs = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        // Track the oldest doc for pagination cursor.
        if (snapshot.docs.length > 0) {
          oldestSnapshotRef.current = snapshot.docs[0];
        }

        // If we got fewer than PAGE_SIZE there are no older messages.
        if (snapshot.docs.length < PAGE_SIZE) {
          setHasMore(false);
        }

        setMessages(msgs);
        setLoading(false);
      },
      (err) => {
        console.error("useMessages snapshot error:", err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [roomId]);

  // ---- Backwards pagination -----------------------------------------------
  const loadOlderMessages = useCallback(async () => {
    if (!roomId || !oldestSnapshotRef.current || !hasMore) return;

    const messagesRef = collection(db, "rooms", roomId, "messages");
    // We query in descending order *starting after* the oldest loaded
    // message so we get the next older batch, then reverse them.
    const q = query(
      messagesRef,
      orderBy("createdAt", "desc"),
      startAfter(oldestSnapshotRef.current),
      limit(PAGE_SIZE)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      setHasMore(false);
      return;
    }

    const olderMsgs = snapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .reverse();

    // Update the cursor to the new oldest document (last in the desc query).
    oldestSnapshotRef.current = snapshot.docs[snapshot.docs.length - 1];

    if (snapshot.docs.length < PAGE_SIZE) {
      setHasMore(false);
    }

    setMessages((prev) => [...olderMsgs, ...prev]);
  }, [roomId, hasMore]);

  // ---- Send a message (batched write) -------------------------------------
  const sendMessage = useCallback(
    async (targetRoomId, text, user, imageUrl = null) => {
      const rid = targetRoomId || roomId;
      if (!rid) throw new Error("No roomId provided to sendMessage.");

      const batch = writeBatch(db);

      // 1. New message document
      const messagesRef = collection(db, "rooms", rid, "messages");
      // writeBatch requires a DocumentReference – use doc() with auto-id.
      const newMsgRef = doc(messagesRef);

      const messageType = imageUrl ? "image" : "text";

      batch.set(newMsgRef, {
        text: text || "",
        imageUrl: imageUrl || null,
        senderId: user.uid,
        senderName: user.displayName || "Anonymous",
        senderPhotoURL: user.photoURL || null,
        createdAt: serverTimestamp(),
        type: messageType,
      });

      // 2. Update the room's lastMessage field
      const roomRef = doc(db, "rooms", rid);
      batch.update(roomRef, {
        "lastMessage.text": imageUrl ? "Sent an image" : text,
        "lastMessage.senderId": user.uid,
        "lastMessage.senderName": user.displayName || "Anonymous",
        "lastMessage.timestamp": serverTimestamp(),
      });

      await batch.commit();
    },
    [roomId]
  );

  return { messages, loading, sendMessage, loadOlderMessages, hasMore };
}

export default useMessages;
