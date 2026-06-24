import { useState, useRef } from "react";
import { Send, Image as ImageIcon, Loader2 } from "lucide-react";
import { useStorage } from "../../hooks/useStorage";
import { compressImage } from "../../utils/compressImage";
import ImagePreview from "./ImagePreview";

export default function MessageInput({ roomId, onSend }) {
  const [text, setText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(null);

  const fileInputRef = useRef(null);
  const { uploadFile, uploading, uploadProgress, error: uploadError } =
    useStorage();

  /** Open the hidden file picker. */
  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  /** Handle file selection. */
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Only accept images
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    setSendError(null);
    setImageFile(file);

    // Generate a local preview URL
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);

    // Reset input so the same file can be re-selected
    e.target.value = "";
  };

  /** Remove the selected image. */
  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  /** Send the message (text, image, or both). */
  const handleSend = async () => {
    const trimmedText = text.trim();
    if (!trimmedText && !imageFile) return;

    setSending(true);
    setSendError(null);
    try {
      let imageUrl = null;

      // Upload image first if one is selected
      if (imageFile) {
        // Compress before upload to save bandwidth/storage.
        const compressed = await compressImage(imageFile);
        // Path must match storage rules: chat-images/{roomId}/{fileName}
        const safeName = imageFile.name.replace(/[^\w.\-]/g, "_");
        const path = `chat-images/${roomId}/${Date.now()}_${safeName}`;
        imageUrl = await uploadFile(path, compressed);
      }

      await onSend(trimmedText, imageUrl);

      // Reset
      setText("");
      setImageFile(null);
      setImagePreview(null);
    } catch (err) {
      console.error("Failed to send message:", err);
      setSendError("Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  /** Send on Enter (Shift+Enter for newline). */
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isDisabled = sending || uploading;

  return (
    <div className="border-t border-navy-700 bg-navy-800 px-4 py-3 lg:px-6">
      {/* Image preview (above the input row) */}
      {imagePreview && (
        <ImagePreview
          src={imagePreview}
          fileName={imageFile?.name}
          onRemove={handleRemoveImage}
        />
      )}

      {/* Error message */}
      {(sendError || uploadError) && (
        <p className="mb-2 text-xs text-red-400">{sendError || uploadError}</p>
      )}

      {/* Upload progress bar */}
      {uploading && (
        <div className="mb-2">
          <div className="h-1 w-full overflow-hidden rounded-full bg-navy-700">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Input row */}
      <div className="flex items-end gap-2">
        {/* Image upload button */}
        <button
          onClick={handleImageClick}
          disabled={isDisabled}
          title="Attach image"
          className="shrink-0 rounded-lg p-2.5 text-gray-400 hover:bg-navy-700 hover:text-indigo-400 transition-colors disabled:opacity-50"
        >
          <ImageIcon className="w-5 h-5" />
        </button>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Text input */}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          rows={1}
          disabled={isDisabled}
          className="flex-1 resize-none rounded-lg border border-navy-600 bg-navy-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors disabled:opacity-50 max-h-32"
        />

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={isDisabled || (!text.trim() && !imageFile)}
          title="Send message"
          className="shrink-0 rounded-lg bg-indigo-600 p-2.5 text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {sending || uploading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}
