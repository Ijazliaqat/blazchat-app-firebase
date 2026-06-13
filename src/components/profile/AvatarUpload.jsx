import { useRef } from "react";
import { User, Camera } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useStorage } from "../../hooks/useStorage";
import { compressImage } from "../../utils/compressImage";

/**
 * AvatarUpload -- Circular avatar with a click-to-upload overlay.
 *
 * Displays the current photoURL (or a default User icon).  On click
 * opens a file picker restricted to images.  The selected image is
 * compressed via compressImage, uploaded to `avatars/{uid}` via
 * useStorage, and the resulting download URL is passed to onUpload.
 *
 * A SVG progress ring wraps the avatar during upload.
 *
 * @param {{ photoURL?: string | null, onUpload: (url: string) => void }} props
 */
export default function AvatarUpload({ photoURL, onUpload }) {
  const { user } = useAuth();
  const { uploadFile, uploadProgress, uploading } = useStorage();
  const fileInputRef = useRef(null);

  function handleClick() {
    fileInputRef.current?.click();
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Compress for avatar use (smaller max width, good quality)
      const compressed = await compressImage(file, 512, 0.85);
      const path = `avatars/${user.uid}`;
      const url = await uploadFile(path, compressed);
      onUpload(url);
    } catch (err) {
      console.error("Avatar upload failed:", err);
    }

    // Reset so re-selecting the same file triggers onChange again
    e.target.value = "";
  }

  // SVG progress ring calculations
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (uploadProgress / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={handleClick}
        disabled={uploading}
        className="relative group w-28 h-28 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-navy-800"
        aria-label="Upload avatar"
      >
        {/* Avatar image or default icon */}
        <div className="w-28 h-28 rounded-full overflow-hidden bg-navy-700 border-2 border-navy-600">
          {photoURL ? (
            <img
              src={photoURL}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full">
              <User className="w-12 h-12 text-gray-400" />
            </div>
          )}
        </div>

        {/* Hover overlay with Camera icon */}
        <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Camera className="w-6 h-6 text-white" />
        </div>

        {/* Progress ring during upload */}
        {uploading && (
          <svg
            className="absolute inset-0 w-28 h-28 -rotate-90"
            viewBox="0 0 120 120"
          >
            {/* Background track */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-navy-600"
            />
            {/* Progress arc */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="text-indigo-500 transition-all duration-300"
            />
          </svg>
        )}
      </button>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {uploading && (
        <span className="text-xs text-gray-400">
          Uploading... {uploadProgress}%
        </span>
      )}
    </div>
  );
}
