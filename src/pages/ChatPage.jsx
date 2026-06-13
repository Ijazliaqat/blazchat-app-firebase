import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import ChatWindow from "../components/chat/ChatWindow";

/**
 * ChatPage -- Main application layout.
 *
 * Desktop : sidebar (w-80) + chat area side by side.
 * Mobile  : chat area full-width, sidebar as an overlay drawer
 *           toggled via hamburger in the Header.
 */
export default function ChatPage() {
  const { roomId } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close the mobile drawer whenever the selected room changes.
  useEffect(() => {
    setSidebarOpen(false);
  }, [roomId]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-navy-900">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main chat area */}
      <main className="flex flex-1 flex-col min-w-0">
        <ChatWindow
          roomId={roomId}
          onMenuToggle={() => setSidebarOpen(true)}
        />
      </main>
    </div>
  );
}
