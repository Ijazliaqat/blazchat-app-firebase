import { X } from "lucide-react";

export default function ImagePreview({ src, fileName, onRemove }) {
  return (
    <div className="mb-3 flex items-center gap-3 rounded-lg border border-navy-600 bg-navy-900 p-2">
      {/* Thumbnail */}
      <img
        src={src}
        alt={fileName || "Preview"}
        className="h-14 w-14 shrink-0 rounded-lg object-cover"
      />

      {/* File name */}
      <span className="min-w-0 flex-1 truncate text-sm text-gray-300">
        {fileName || "image"}
      </span>

      {/* Remove button */}
      <button
        onClick={onRemove}
        title="Remove image"
        className="shrink-0 rounded-lg p-1.5 text-gray-400 hover:bg-navy-700 hover:text-red-400 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
