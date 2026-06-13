import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { useChatRooms } from "../../hooks/useChatRooms";
import { useAuth } from "../../contexts/AuthContext";

/**
 * CreateRoomModal -- Overlay modal for creating a new chat room.
 *
 * Props
 * ─────
 * onClose : () => void
 */
export default function CreateRoomModal({ onClose }) {
  const { createRoom } = useChatRooms();
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    setSubmitting(true);
    setError(null);

    try {
      await createRoom(trimmedName, description.trim(), user);
      onClose();
    } catch (err) {
      console.error("Failed to create room:", err);
      setError("Failed to create room. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal panel */}
      <div className="relative w-full max-w-md rounded-2xl border border-navy-600 bg-navy-800 p-6 shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 hover:bg-navy-700 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-semibold text-white mb-1">Create Room</h2>
        <p className="text-sm text-gray-400 mb-6">
          Start a new conversation space for your team.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Room name */}
          <div>
            <label
              htmlFor="room-name"
              className="block text-sm font-medium text-gray-300 mb-1.5"
            >
              Room Name <span className="text-red-400">*</span>
            </label>
            <input
              id="room-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. general, design-team"
              required
              maxLength={50}
              className="w-full rounded-lg border border-navy-600 bg-navy-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="room-desc"
              className="block text-sm font-medium text-gray-300 mb-1.5"
            >
              Description{" "}
              <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea
              id="room-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this room about?"
              rows={3}
              maxLength={200}
              className="w-full resize-none rounded-lg border border-navy-600 bg-navy-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-300 hover:bg-navy-700 hover:text-white transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !name.trim()}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {submitting ? "Creating..." : "Create Room"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
