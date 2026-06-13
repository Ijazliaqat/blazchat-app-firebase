import { useEffect, useRef } from "react";
import { Loader2, ChevronUp } from "lucide-react";
import MessageBubble from "./MessageBubble";

/**
 * MessageList -- Scrollable container for chat messages.
 *
 * Auto-scrolls to the bottom when new messages arrive.
 * Shows a "Load older messages" button at the top when more history exists.
 *
 * Props
 * ─────
 * messages       : Array<object>
 * loading        : boolean
 * hasMore        : boolean
 * onLoadOlder    : () => void
 * onDelete       : (messageId: string) => void
 * currentUserId  : string | undefined
 */
export default function MessageList({
  messages,
  loading,
  hasMore,
  onLoadOlder,
  onDelete,
  currentUserId,
}) {
  const bottomRef = useRef(null);
  const containerRef = useRef(null);
  const prevMessageCount = useRef(messages.length);

  // Auto-scroll to bottom when new messages arrive.
  useEffect(() => {
    // Only auto-scroll if messages were added at the end (new message),
    // not when older messages are prepended (pagination).
    if (messages.length > prevMessageCount.current) {
      const isNewMessage =
        messages.length > 0 &&
        prevMessageCount.current > 0 &&
        messages[messages.length - 1]?.id !==
          messages[prevMessageCount.current - 1]?.id;

      if (isNewMessage || prevMessageCount.current === 0) {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    }
    prevMessageCount.current = messages.length;
  }, [messages]);

  // Initial scroll to bottom.
  useEffect(() => {
    bottomRef.current?.scrollIntoView();
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex flex-1 flex-col overflow-y-auto px-4 py-4 lg:px-6"
    >
      {/* Load older messages */}
      {hasMore && !loading && (
        <div className="flex justify-center mb-4">
          <button
            onClick={onLoadOlder}
            className="flex items-center gap-1.5 rounded-full bg-navy-700 px-4 py-1.5 text-xs font-medium text-gray-300 hover:bg-navy-600 hover:text-white transition-colors"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            Load older messages
          </button>
        </div>
      )}

      {/* Loading spinner */}
      {loading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
        </div>
      )}

      {/* Empty state */}
      {!loading && messages.length === 0 && (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-sm text-gray-500">
            No messages yet. Start the conversation!
          </p>
        </div>
      )}

      {/* Message bubbles */}
      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          message={msg}
          isOwn={msg.senderId === currentUserId}
          onDelete={() => onDelete(msg.id)}
        />
      ))}

      {/* Scroll anchor */}
      <div ref={bottomRef} />
    </div>
  );
}
