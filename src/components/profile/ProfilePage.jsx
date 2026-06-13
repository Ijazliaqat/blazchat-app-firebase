import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Save, Loader2, CheckCircle } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import AvatarUpload from "./AvatarUpload";
import LoadingSpinner from "../ui/LoadingSpinner";

/**
 * ProfilePage -- Full profile editing view.
 *
 * Displays user avatar (with AvatarUpload), editable display name,
 * read-only email, and a save button that persists changes via
 * updateUserProfile from AuthContext.
 */
export default function ProfilePage() {
  const { user, loading: authLoading, updateUserProfile } = useAuth();

  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  async function handleAvatarUpload(url) {
    setPhotoURL(url);
    try {
      await updateUserProfile({ photoURL: url });
      setSuccess("Avatar updated!");
      setError("");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to update avatar. Please try again.");
      console.error(err);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!displayName.trim()) {
      setError("Display name cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      await updateUserProfile({
        displayName: displayName.trim(),
        photoURL,
      });
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to update profile. Please try again.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Back link */}
        <Link
          to="/chat"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Chat
        </Link>

        {/* Profile card */}
        <div className="bg-navy-800 rounded-2xl border border-navy-600 p-8 shadow-xl">
          <h1 className="text-2xl font-bold text-white mb-8 text-center">
            Edit Profile
          </h1>

          {/* Feedback messages */}
          {error && (
            <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-400 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              {success}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            {/* Avatar */}
            <div className="flex justify-center">
              <AvatarUpload photoURL={photoURL} onUpload={handleAvatarUpload} />
            </div>

            {/* Display Name */}
            <div className="space-y-2">
              <label
                htmlFor="profile-name"
                className="block text-sm font-medium text-gray-300"
              >
                Display Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your display name"
                className="w-full rounded-lg bg-navy-700 border border-navy-600 py-3 px-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

            {/* Email (read-only) */}
            <div className="space-y-2">
              <label
                htmlFor="profile-email"
                className="block text-sm font-medium text-gray-300"
              >
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                value={user?.email || ""}
                readOnly
                className="w-full rounded-lg bg-navy-900 border border-navy-700 py-3 px-4 text-gray-500 cursor-not-allowed"
              />
              <p className="text-xs text-gray-500">
                Email cannot be changed.
              </p>
            </div>

            {/* Save button */}
            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-navy-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {saving ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Save className="w-5 h-5" />
              )}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
