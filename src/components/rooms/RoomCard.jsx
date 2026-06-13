import { useNavigate, useParams } from "react-router-dom";
import { Hash } from "lucide-react";

/**
 * RoomCard -- A single room entry in the sidebar list.
 *
 * Props
 * ─────
 * room     : object       – room document from Firestore
 * onSelect : () => void   – callback after navigation (e.g. close mobile drawer)
 */
export default function RoomCard({ room, onSelect }) {
  const navigate = useNavigate();
  const { roomId } = useParams();
  const isSelected = roomId === room.id;

  /**
   * Format a Firestore timestamp (or Date) into a short, human-friendly string.
   */
  const formatTimestamp = (ts) => {
    if (!ts) return "";
    const date = ts.toDate ? ts.toDate() : new Date(ts);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMs / 3600000);

    if (diffMins < 1) return "now";
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHrs < 24) return `${diffHrs}h`;

    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  };

  const handleClick = () => {
    navigate(`/chat/${room.id}`);
    onSelect?.();
  };

  const lastText = room.lastMessage?.text || "";
  const lastTime = room.lastMessage?.timestamp;

  return (
    <button
      onClick={handleClick}
      className={`
        group flex w-full items-start gap-3 px-4 py-3 text-left transition-colors
        ${
          isSelected
            ? "bg-navy-700 border-l-2 border-indigo-500"
            : "border-l-2 border-transparent hover:bg-navy-700/50"
        }
      `}
    >
      {/* Hash icon */}
      <div
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
          isSelected
            ? "bg-indigo-600/20 text-indigo-400"
            : "bg-navy-700 text-gray-400 group-hover:text-gray-300"
        }`}
      >
        <Hash className="w-4 h-4" />
      </div>

      {/* Text content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span
            className={`truncate text-sm font-medium ${
              isSelected ? "text-white" : "text-gray-200"
            }`}
          >
            {room.name}
          </span>
          {lastTime && (
            <span className="shrink-0 text-xs text-gray-500">
              {formatTimestamp(lastTime)}
            </span>
          )}
        </div>
        {lastText && (
          <p className="mt-0.5 truncate text-xs text-gray-500">
            {room.lastMessage?.senderName
              ? `${room.lastMessage.senderName}: `
              : ""}
            {lastText}
          </p>
        )}
      </div>
    </button>
  );
}
