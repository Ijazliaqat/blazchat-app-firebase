import { Flame } from "lucide-react";

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      {/* Left side - branding (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-900 via-indigo-950 to-indigo-900 flex-col items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="p-4 bg-indigo-600/20 rounded-2xl backdrop-blur-sm border border-indigo-500/30">
              <Flame className="w-16 h-16 text-indigo-400" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
            BlazChat
          </h1>
          <p className="text-lg text-indigo-200/80 leading-relaxed">
            Real-time conversations, blazing fast. Connect with anyone, anywhere
            — powered by Firebase.
          </p>
          <div className="mt-12 flex items-center justify-center gap-3 text-indigo-300/60 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Secure &bull; Real-time &bull; Free
          </div>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex flex-1 flex-col bg-gray-900 lg:w-1/2">
        {/* Mobile branding header (visible only on mobile) */}
        <div className="flex items-center gap-3 p-6 lg:hidden">
          <div className="p-2 bg-indigo-600/20 rounded-xl border border-indigo-500/30">
            <Flame className="w-6 h-6 text-indigo-400" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            BlazChat
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-12">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}
