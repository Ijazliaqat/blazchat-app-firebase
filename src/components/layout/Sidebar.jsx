import { Flame, LogOut, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { usePresenceMap } from "../../contexts/PresenceContext";
import OnlineIndicator from "../ui/OnlineIndicator";
import RoomList from "../rooms/RoomList";

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const { isOnline } = usePresenceMap();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 z-50 flex h-full w-80 flex-col
          border-r border-navy-700 bg-navy-800
          transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* ── Logo / Title ────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-navy-700">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30">
              <Flame className="w-5 h-5 text-indigo-400" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              BlazChat
            </h1>
          </div>

          {/* Close button -- mobile only */}
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-navy-700 hover:text-white lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ── Room list (scrollable) ──────────────────────────────── */}
        <div className="flex-1 overflow-y-auto">
          <RoomList onRoomSelect={onClose} />
        </div>

        {/* ── User info + Logout ──────────────────────────────────── */}
        {user && (
          <div className="flex items-center gap-3 border-t border-navy-700 px-5 py-4">
            {/* Avatar + online status */}
            <div className="relative shrink-0">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || "User"}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-navy-600"
                />
              ) : (
                <div className="flex w-9 h-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white ring-2 ring-navy-600">
                  {(user.displayName || user.email || "U")
                    .charAt(0)
                    .toUpperCase()}
                </div>
              )}
              <span className="absolute -bottom-0.5 -right-0.5">
                <OnlineIndicator online={isOnline(user.uid)} size="md" />
              </span>
            </div>

            {/* Name / email */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {user.displayName || "Anonymous"}
              </p>
              <p className="truncate text-xs text-gray-400">{user.email}</p>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              title="Logout"
              className="rounded-lg p-2 text-gray-400 hover:bg-navy-700 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
