/**
 * OnlineIndicator -- Small dot that shows online/offline status.
 *
 * Green (emerald-500) when online with a subtle pulse animation,
 * gray-500 when offline.
 *
 * @param {{ online?: boolean, size?: "sm" | "md" | "lg" }} props
 */
export default function OnlineIndicator({ online = false, size = "md" }) {
  const sizeClasses = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  };

  return (
    <span
      className={`
        inline-block rounded-full border-2 border-navy-800
        ${sizeClasses[size]}
        ${online ? "bg-emerald-500" : "bg-gray-500"}
        ${online ? "animate-pulse" : ""}
      `}
      aria-label={online ? "Online" : "Offline"}
      title={online ? "Online" : "Offline"}
    />
  );
}
