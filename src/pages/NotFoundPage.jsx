import { Link } from "react-router-dom";
import { Home } from "lucide-react";

/**
 * NotFoundPage -- 404 error page with a link back to the chat.
 */
export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl font-extrabold text-indigo-500 mb-4">404</h1>
        <p className="text-2xl font-semibold text-white mb-2">
          Page not found
        </p>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/chat"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-navy-900 transition"
        >
          <Home className="w-5 h-5" />
          Back to Chat
        </Link>
      </div>
    </div>
  );
}
