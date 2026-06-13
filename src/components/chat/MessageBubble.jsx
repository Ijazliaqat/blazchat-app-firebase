import { Trash2 } from "lucide-react";

/**
 * MessageBubble -- A single chat message.
 *
 * Own messages  : indigo bg, right-aligned.
 * Other messages: navy-700 bg, left-aligned, shows sender name.
 *
 * Props
 * ─────
 * message  : { id, text, senderId, senderName, imageUrl?, timestamp, type? }
 * isOwn    : boolean
 * onDelete : () => void   -- only callable for own messages
 */
export default function MessageBubble({ message, isOwn, onDelete }) {
  const formatTime = (ts) => {
    if (!ts) return "";
    const date = ts.toDate ? ts.toDate() : new Date(ts);
    return date.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div
      className={`group mb-3 flex ${isOwn ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`relative max-w-[75%] rounded-2xl px-4 py-2.5 sm:max-w-[65%] ${
          isOwn
            ? "bg-indigo-600 text-white rounded-br-md"
            : "bg-navy-700 text-gray-100 rounded-bl-md"
        }`}
      >
        {/* Sender name (others only) */}
        {!isOwn && message.senderName && (
          <p className="mb-0.5 text-xs font-semibold text-indigo-400">
            {message.senderName}
          </p>
        )}

        {/* Image attachment */}
        {(message.type === "image" || message.imageUrl) && message.imageUrl && (
          <img
            src={message.imageUrl}
            alt="Shared image"
            className="mb-2 max-h-64 w-full rounded-lg object-cover"
            loading="lazy"
          />
        )}

        {/* Message text */}
        {message.text && (
          <p className="text-sm leading-relaxed break-words">{message.text}</p>
        )}

        {/* Timestamp + delete */}
        <div
          className={`mt-1 flex items-center gap-2 ${
            isOwn ? "justify-end" : "justify-start"
          }`}
        >
          <span
            className={`text-[10px] ${
              isOwn ? "text-indigo-200/70" : "text-gray-500"
            }`}
          >
            {formatTime(message.createdAt)}
          </span>

          {/* Delete button -- own messages, visible on hover */}
          {isOwn && (
            <button
              onClick={onDelete}
              title="Delete message"
              className="opacity-0 group-hover:opacity-100 rounded p-0.5 text-indigo-200/50 hover:text-red-300 transition-all"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
