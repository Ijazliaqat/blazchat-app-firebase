import { MessageSquare } from "lucide-react";

/**
 * EmptyChat -- Placeholder displayed when no room is selected.
 */
export default function EmptyChat() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-700 mb-6">
        <MessageSquare className="w-10 h-10 text-indigo-400" />
      </div>

      <h3 className="text-xl font-semibold text-white mb-2">
        Select a room to start chatting
      </h3>

      <p className="max-w-sm text-center text-sm text-gray-500">
        Pick a conversation from the sidebar or create a new room to begin.
      </p>
    </div>
  );
}
