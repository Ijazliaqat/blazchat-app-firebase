import { useMemo } from "react";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../contexts/AuthContext";
import { useChatRooms } from "../../hooks/useChatRooms";
import { useMessages } from "../../hooks/useMessages";
import Header from "../layout/Header";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import EmptyChat from "./EmptyChat";

/**
 * ChatWindow -- Main chat area container.
 *
 * Props
 * ─────
 * roomId        : string | undefined  – current room ID from URL params
 * onMenuToggle  : () => void          – opens the mobile sidebar drawer
 */
export default function ChatWindow({ roomId, onMenuToggle }) {
  const { user } = useAuth();
  const { rooms } = useChatRooms();
  const {
    messages,
    loading,
    sendMessage,
    loadOlderMessages,
    hasMore,
  } = useMessages(roomId);

  /** Find the current room object for the header. */
  const room = useMemo(
    () => rooms.find((r) => r.id === roomId) || null,
    [rooms, roomId]
  );

  /** Wrapper around the hook's sendMessage that injects roomId + user. */
  const handleSend = async (text, imageUrl = null) => {
    if (!roomId || !user) return;
    await sendMessage(roomId, text, user, imageUrl);
  };

  /** Delete a message from the subcollection. */
  const handleDelete = async (messageId) => {
    if (!roomId) return;
    try {
      await deleteDoc(doc(db, "rooms", roomId, "messages", messageId));
    } catch (err) {
      console.error("Failed to delete message:", err);
    }
  };

  // No room selected -- show placeholder
  if (!roomId) {
    return (
      <div className="flex flex-1 flex-col">
        <Header room={null} onMenuToggle={onMenuToggle} />
        <EmptyChat />
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Header room={room} onMenuToggle={onMenuToggle} />

      {/* Message list -- takes remaining space */}
      <MessageList
        messages={messages}
        loading={loading}
        hasMore={hasMore}
        onLoadOlder={loadOlderMessages}
        onDelete={handleDelete}
        currentUserId={user?.uid}
      />

      {/* Input area -- pinned to bottom */}
      <MessageInput onSend={handleSend} />
    </div>
  );
}
