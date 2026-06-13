import { Menu, Flame, Users } from "lucide-react";

/**
 * Header -- Top bar for the chat area.
 *
 * Props
 * ─────
 * room          : object | null   – current room data
 * onMenuToggle  : () => void      – opens the mobile sidebar drawer
 */
export default function Header({ room, onMenuToggle }) {
  return (
    <header className="flex items-center gap-3 border-b border-navy-700 bg-navy-800 px-4 py-3 lg:px-6">
      {/* Hamburger -- mobile only */}
      <button
        onClick={onMenuToggle}
        className="rounded-lg p-2 text-gray-400 hover:bg-navy-700 hover:text-white lg:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Room info or fallback title */}
      {room ? (
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-lg font-semibold text-white">
              # {room.name}
            </h2>
            {room.members && (
              <span className="flex items-center gap-1 rounded-full bg-navy-700 px-2.5 py-0.5 text-xs text-gray-400">
                <Users className="w-3 h-3" />
                {room.members.length}
              </span>
            )}
          </div>
          {room.description && (
            <p className="truncate text-sm text-gray-400">{room.description}</p>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-2 flex-1">
          <Flame className="w-5 h-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-white">BlazChat</h2>
        </div>
      )}
    </header>
  );
}
