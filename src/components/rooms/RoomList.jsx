import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { useChatRooms } from "../../hooks/useChatRooms";
import RoomCard from "./RoomCard";
import CreateRoomModal from "./CreateRoomModal";

/**
 * RoomList -- Renders all available chat rooms and a "Create Room" button.
 *
 * Props
 * ─────
 * onRoomSelect : () => void  – called after a room card is clicked
 *                               (used to close the mobile sidebar)
 */
export default function RoomList({ onRoomSelect }) {
  const { rooms, loading } = useChatRooms();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex flex-col py-3">
      {/* Create Room button */}
      <div className="px-4 mb-3">
        <button
          onClick={() => setShowModal(true)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700"
        >
          <Plus className="w-4 h-4" />
          Create Room
        </button>
      </div>

      {/* Section label */}
      <p className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Rooms
      </p>

      {/* Loading state */}
      {loading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-5 h-5 animate-spin text-indigo-400" />
        </div>
      )}

      {/* Empty state */}
      {!loading && rooms.length === 0 && (
        <p className="px-4 py-6 text-center text-sm text-gray-500">
          No rooms yet. Create one to get started!
        </p>
      )}

      {/* Room cards */}
      {!loading &&
        rooms.map((room) => (
          <RoomCard key={room.id} room={room} onSelect={onRoomSelect} />
        ))}

      {/* Create Room modal */}
      {showModal && <CreateRoomModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
