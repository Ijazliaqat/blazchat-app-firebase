import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useAuth, AuthProvider } from "./contexts/AuthContext";
import { PresenceProvider } from "./contexts/PresenceContext";
import { usePresence } from "./hooks/usePresence";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import LoadingSpinner from "./components/ui/LoadingSpinner";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ChatPage from "./pages/ChatPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

function PublicRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-navy-900">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (user) {
    return <Navigate to="/chat" replace />;
  }

  return <Outlet />;
}

/** Keeps the current user's presence heartbeat alive while signed in. */
function PresenceTracker() {
  const { user } = useAuth();
  usePresence(user?.uid);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <PresenceProvider>
        <PresenceTracker />
        <Routes>
          <Route path="/" element={<Navigate to="/chat" replace />} />

          <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/chat/:roomId" element={<ChatPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PresenceProvider>
    </AuthProvider>
  );
}
