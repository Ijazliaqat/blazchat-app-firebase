const script = [
  // ──────────────────────────────────────────────
  // PART 1: INTRO
  // ──────────────────────────────────────────────
  {
    part: 1,
    title: "Intro",
    hook: "One project. Every Firebase concept. Let's build it.",
    teach: [
      `What recruiters mention in job posts and what interviewers expect to see in real repositories — optimized code, clean folder structure, 
      reusable components, and professional coding standards — that's exactly what you'll learn in this React Firebase Chat App.
       We'll cover Firebase Authentication, Firestore Database, Cloud Storage, real-time messaging, image uploads, online presence, and much more 
       This is not just another tutorial. This is a resume-ready project built like a real-world application`,
      "Let me show you the final app...",
      "You sign up, create chat rooms, send messages in real-time across tabs, upload images, update your profile avatar - the whole thing.",
      "This is a resume-ready project. If you're new here, subscribe for more builds like this. Let's get started!",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 2: CREATE THE PROJECT
  // ──────────────────────────────────────────────
  {
    part: 2,
    title: "Create the Project",
    hook: "Four commands and we have a full React + Firebase setup.",
    teach: [
      "First, create a folder for the project, open it in VS Code, then open the terminal.",
    ],
    do: "npm create vite@latest . -- --template react",
    teach2: [
      "This scaffolds a React project with Vite right in the current folder.",
      "Now install the base dependencies.",
    ],
    do2: "npm install",
    teach3: [
      "Next we need our main libraries - Firebase, React Router, Lucide icons, and Tailwind CSS.",
    ],
    do3: "npm install firebase react-router-dom lucide-react",
    do4: "npm install -D tailwindcss @tailwindcss/vite",
    teach4: ["Four commands and we have everything. Let's configure them."],
  },

  // ──────────────────────────────────────────────
  // PART 3: CONFIGURE TAILWIND + CLEANUP
  // ──────────────────────────────────────────────
  {
    part: 3,
    title: "Configure Tailwind + Cleanup",
    hook: "Dark mode looks way better - let's set it up in 2 files.",
    teach: ["Let's hook up Tailwind with Vite. Open vite.config.js."],
    file: "vite.config.js",
    write: `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`,
    teach2: [
      "We import the Tailwind plugin and add it to Vite's plugins array. That's it for config.",
      "Now replace everything in src/index.css with our dark theme setup.",
    ],
    file2: "src/index.css",
    write2: `@import "tailwindcss";

@theme {
  --color-navy-900: #0a0e1a;
  --color-navy-800: #111827;
  --color-navy-700: #1e293b;
  --color-navy-600: #2d3a4f;
}

body {
  @apply bg-navy-900 text-gray-100 antialiased;
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #374151;
  border-radius: 3px;
}

input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 30px #1e293b inset !important;
  -webkit-text-fill-color: #e5e7eb !important;
}`,
    teach3: [
      "We define custom navy colors using Tailwind's @theme directive - these will be our dark background shades.",
      "The body gets our darkest navy as the background color.",
      "We also style the scrollbar and fix the autofill color for dark mode inputs.",
      "Delete App.css and the assets folder - we won't need them.",
    ],
    do5: "Delete src/App.css and src/assets/",
  },

  // ──────────────────────────────────────────────
  // PART 4: FIREBASE CONSOLE + CONFIG
  // ──────────────────────────────────────────────
  {
    part: 4,
    title: "Firebase Setup",
    hook: "If you mess up Firebase config, nothing works. Watch this carefully.",
    teach: [
      "Now let's set up Firebase. Go to console.firebase.google.com and create a new project.",
      "Once created, click the web icon to add a web app and copy the config.",
      "In the Firebase Console, enable these services:",
      "Authentication - turn on Email/Password and Google sign-in methods.",
      "Firestore Database - create it in test mode for now.",
      "Storage - create a default bucket.",
      "Now create a .env file in the project root.",
    ],
    file: ".env",
    write: `VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id`,
    teach2: [
      "Every variable MUST start with VITE_ or Vite won't expose it to the browser.",
      "Paste your actual Firebase config values here. Never commit this file to git.",
      "Now let's create the Firebase initialization file - this is our single source of truth.",
    ],
    file2: "src/firebase.js",
    write2: `import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;`,
    teach3: [
      "We initialize the Firebase app once and export auth, db, and storage.",
      "Every file in our project imports from this one file - no duplicate initialization.",
      "Firebase 11 uses modular imports - we import only what we need. This keeps the bundle small.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 5: AUTH CONTEXT
  // ──────────────────────────────────────────────
  {
    part: 5,
    title: "Build the Auth Context",
    hook: "One file. Signup, login, Google, logout, profile updates. All of it.",
    teach: [
      "Authentication is the foundation of everything. Let's build the AuthContext first.",
      "This one file handles signup, login, Google sign-in, logout, and profile updates.",
      "Create src/contexts/AuthContext.jsx.",
    ],
    do: "Create src/contexts/AuthContext.jsx",
    teach2: [
      "Let's start with all the imports. This is where you see how many Firebase Auth features we're using.",
    ],
    file: "src/contexts/AuthContext.jsx",
    write_step1: `import { createContext, useContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  doc, setDoc, getDoc, updateDoc, serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}`,
    teach3: [
      "We import seven functions from Firebase Auth - each one is a specific auth concept.",
      "We also import Firestore functions because every time a user signs up or logs in, we create or update a user document.",
      "The useAuth hook is a convenience - components call useAuth() to get the current user and all auth functions.",
      "Now let's build the AuthProvider with the auth state listener.",
    ],
    write_step2: `export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);`,
    teach4: [
      "onAuthStateChanged is the most important Firebase Auth function.",
      "It fires whenever the user logs in, logs out, or when the page refreshes.",
      "Firebase stores the auth token in the browser - so even after a refresh, the user stays logged in.",
      "We return the unsubscribe function so it cleans up when the component unmounts.",
      "Now let's add the helper that creates a Firestore user document.",
    ],
    write_step3: `  async function createUserDoc(user, additionalData = {}) {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        displayName: user.displayName || additionalData.displayName || "",
        email: user.email || "",
        photoURL: user.photoURL || null,
        online: true,
        lastSeen: serverTimestamp(),
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(userRef, {
        online: true,
        lastSeen: serverTimestamp(),
      });
    }
  }`,
    teach5: [
      "Every user gets a Firestore document at users/{uid}.",
      "If the doc doesn't exist, we create it with setDoc. If it does, we just update the online status.",
      "serverTimestamp() is a special Firestore value - it uses the server's clock, not the client's.",
      "This is important because users might have wrong clocks on their devices.",
      "Now the three auth methods - signup, login, and Google.",
    ],
    write_step4: `  async function signup(email, password, displayName) {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName });
    await createUserDoc(user, { displayName });
    return user;
  }

  async function login(email, password) {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    const userRef = doc(db, "users", user.uid);
    await updateDoc(userRef, { online: true, lastSeen: serverTimestamp() });
    return user;
  }

  async function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    const { user } = await signInWithPopup(auth, provider);
    await createUserDoc(user);
    return user;
  }`,
    teach6: [
      "signup calls createUserWithEmailAndPassword, then immediately sets the display name with updateProfile, then creates the Firestore doc.",
      "login calls signInWithEmailAndPassword and marks the user online.",
      "loginWithGoogle uses signInWithPopup which opens the Google sign-in popup. The user picks their Google account and Firebase handles the rest.",
      "All three methods also create or update the Firestore user document.",
      "Now logout and profile updates, then we return everything.",
    ],
    write_step5: `  async function logout() {
    if (auth.currentUser) {
      const userRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userRef, { online: false, lastSeen: serverTimestamp() });
    }
    await signOut(auth);
  }

  async function updateUserProfile(data) {
    if (!auth.currentUser) throw new Error("No authenticated user");
    const profileUpdates = {};
    if (data.displayName !== undefined) profileUpdates.displayName = data.displayName;
    if (data.photoURL !== undefined) profileUpdates.photoURL = data.photoURL;
    if (Object.keys(profileUpdates).length > 0) {
      await updateProfile(auth.currentUser, profileUpdates);
    }
    const userRef = doc(db, "users", auth.currentUser.uid);
    await updateDoc(userRef, { ...data, lastSeen: serverTimestamp() });
  }

  const value = { user, loading, signup, login, loginWithGoogle, logout, updateUserProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}`,
    teach7: [
      "logout sets the user offline in Firestore, then calls Firebase signOut.",
      "updateUserProfile is smart - it updates both the Firebase Auth profile AND the Firestore document.",
      "We pass everything through the context - any component in the app can call useAuth() and get the user, loading state, and all these functions.",
      "That's the entire auth system in one file. Let's build the auth UI next.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 6: AUTH UI COMPONENTS
  // ──────────────────────────────────────────────
  {
    part: 6,
    title: "Auth UI Components",
    hook: "No login page, no app. Let's build the gate.",
    teach: [
      "Now let's build the auth UI. We need a split-screen layout, login form, signup form, and Google button.",
      "Create these folders: src/components/auth, src/components/layout, src/components/rooms, src/components/chat, src/components/ui, src/components/profile, src/pages, src/hooks, src/utils.",
      "Let's start with the AuthLayout - a split-screen with branding on the left and form on the right.",
    ],
    do: "Create folder structure",
    file: "src/components/auth/AuthLayout.jsx",
    write_step1: `import { Flame } from "lucide-react";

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
}`,
    teach2: [
      "On desktop we get a beautiful split-screen. Left side is pure branding with a gradient background.",
      "On mobile, the left side hides completely and we show a compact branding header instead.",
      "The children prop renders whatever form we pass in - login or signup.",
      "Now the LoginForm component.",
    ],
    file2: "src/components/auth/LoginForm.jsx",
    write_step2: `import { useState } from "react";
import { Link } from "react-router-dom";
import { LogIn, Mail, Lock, Loader2 } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

export default function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!email.trim()) { setError("Email is required."); return; }
    if (!password) { setError("Password is required."); return; }

    try {
      setLoading(true);
      await login(email, password);
    } catch (err) {
      switch (err.code) {
        case "auth/user-not-found":
        case "auth/wrong-password":
        case "auth/invalid-credential":
          setError("Invalid email or password."); break;
        case "auth/too-many-requests":
          setError("Too many attempts. Please try again later."); break;
        default:
          setError("Failed to sign in. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white tracking-tight">Welcome back</h2>
        <p className="mt-2 text-gray-400">Sign in to continue to BlazChat</p>
      </div>

      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="login-email" className="block text-sm font-medium text-gray-300">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com" autoComplete="email"
            className="w-full rounded-lg bg-gray-800 border border-gray-700 py-3 pl-11 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="login-password" className="block text-sm font-medium text-gray-300">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password" autoComplete="current-password"
            className="w-full rounded-lg bg-gray-800 border border-gray-700 py-3 pl-11 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
        </div>
      </div>

      <button type="submit" disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
        {loading ? "Signing in..." : "Sign in"}
      </button>

      <p className="text-center text-sm text-gray-400">
        Don't have an account?{" "}
        <Link to="/signup" className="font-medium text-indigo-400 hover:text-indigo-300 transition">Create one</Link>
      </p>
    </form>
  );
}`,
    teach3: [
      "We import useAuth and call login from it.",
      "Firebase error codes tell us exactly what went wrong - invalid-credential, too-many-requests, etc.",
      "The switch statement maps those codes to user-friendly messages.",
      "Icons go absolute inside a relative wrapper - pl-11 makes room for them.",
      "The button swaps between a login icon and a spinning loader based on loading state.",
      "Now the SignupForm - similar structure but with extra fields for display name and confirm password.",
    ],
    file3: "src/components/auth/SignupForm.jsx",
    write_step3: `import { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus, User, Mail, Lock, Loader2 } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

export default function SignupForm() {
  const { signup } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!displayName.trim()) { setError("Display name is required."); return; }
    if (!email.trim()) { setError("Email is required."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (password !== confirmPassword) { setError("Passwords do not match."); return; }

    try {
      setLoading(true);
      await signup(email, password, displayName.trim());
    } catch (err) {
      switch (err.code) {
        case "auth/email-already-in-use":
          setError("An account with this email already exists."); break;
        case "auth/invalid-email":
          setError("Invalid email address."); break;
        case "auth/weak-password":
          setError("Password is too weak. Use at least 6 characters."); break;
        default:
          setError("Failed to create account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="text-3xl font-bold text-white tracking-tight">Create account</h2>
        <p className="mt-2 text-gray-400">Join BlazChat and start chatting</p>
      </div>

      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">{error}</div>
      )}

      <div className="space-y-2">
        <label htmlFor="signup-name" className="block text-sm font-medium text-gray-300">Display Name</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input id="signup-name" type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Your name" autoComplete="name"
            className="w-full rounded-lg bg-gray-800 border border-gray-700 py-3 pl-11 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="signup-email" className="block text-sm font-medium text-gray-300">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input id="signup-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com" autoComplete="email"
            className="w-full rounded-lg bg-gray-800 border border-gray-700 py-3 pl-11 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="signup-password" className="block text-sm font-medium text-gray-300">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input id="signup-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters" autoComplete="new-password"
            className="w-full rounded-lg bg-gray-800 border border-gray-700 py-3 pl-11 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="signup-confirm" className="block text-sm font-medium text-gray-300">Confirm Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input id="signup-confirm" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter your password" autoComplete="new-password"
            className="w-full rounded-lg bg-gray-800 border border-gray-700 py-3 pl-11 pr-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
        </div>
      </div>

      <button type="submit" disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserPlus className="w-5 h-5" />}
        {loading ? "Creating account..." : "Create account"}
      </button>

      <p className="text-center text-sm text-gray-400">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-indigo-400 hover:text-indigo-300 transition">Sign in</Link>
      </p>
    </form>
  );
}`,
    teach4: [
      "Same pattern as login but with four fields: name, email, password, confirm password.",
      "We validate on the client before calling Firebase - saves a network request on obvious errors.",
      "Firebase also validates server-side and gives us error codes like auth/email-already-in-use.",
      "Now the Google sign-in button - this one opens the popup.",
    ],
    file4: "src/components/auth/GoogleSignIn.jsx",
    write_step4: `import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

export default function GoogleSignIn() {
  const { loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGoogleSignIn() {
    setError("");
    try {
      setLoading(true);
      await loginWithGoogle();
    } catch (err) {
      if (err.code === "auth/popup-closed-by-user") return;
      if (err.code === "auth/cancelled-popup-request") return;
      setError("Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">{error}</div>
      )}

      <button type="button" onClick={handleGoogleSignIn} disabled={loading}
        className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-sm font-medium text-gray-200 hover:bg-gray-750 hover:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition">
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
        )}
        {loading ? "Signing in..." : "Continue with Google"}
      </button>
    </div>
  );
}`,
    teach5: [
      "We handle two special error codes: popup-closed-by-user and cancelled-popup-request.",
      "These happen when the user closes the Google popup themselves - not an actual error, so we ignore them.",
      "The Google logo is an inline SVG with the official brand colors.",
      "That's all four auth components done. Let's wire up pages and routing next.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 7: PAGES + ROUTING
  // ──────────────────────────────────────────────
  {
    part: 7,
    title: "Pages + Routing",
    hook: "Pages assemble components. Routes decide who sees what.",
    teach: [
      "Now we build the pages that use our auth components, plus the router that ties everything together.",
      "Let's start with the entry point - main.jsx.",
    ],
    file: "src/main.jsx",
    write_step1: `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);`,
    teach2: [
      "BrowserRouter wraps the entire app - this enables React Router's URL-based navigation.",
      "We import index.css here so Tailwind loads globally.",
      "Now the ProtectedRoute component - the bouncer that checks if you're logged in.",
    ],
    file2: "src/components/layout/ProtectedRoute.jsx",
    write_step2: `import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="flex min-h-screen items-center justify-center bg-navy-900">
      <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}`,
    teach3: [
      "Loading? Show spinner. No user? Redirect to login. Authenticated? Render the child route via Outlet.",
      "Now the page components. LoginPage and SignupPage are almost identical - they compose AuthLayout + form + Google button.",
    ],
    file3: "src/pages/LoginPage.jsx",
    write_step3: `import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";
import GoogleSignIn from "../components/auth/GoogleSignIn";

export default function LoginPage() {
  const { user, loading } = useAuth();

  if (!loading && user) {
    return <Navigate to="/chat" replace />;
  }

  return (
    <AuthLayout>
      <LoginForm />

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-700" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-gray-900 px-4 text-gray-500">or</span>
        </div>
      </div>

      <GoogleSignIn />
    </AuthLayout>
  );
}`,
    teach4: [
      "If the user is already logged in, we redirect them to /chat immediately.",
      "The 'or' divider is a classic CSS trick - a border line with text centered on top using relative positioning.",
      "SignupPage is the same structure but with SignupForm instead of LoginForm.",
    ],
    file4: "src/pages/SignupPage.jsx",
    write_step4: `import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import AuthLayout from "../components/auth/AuthLayout";
import SignupForm from "../components/auth/SignupForm";
import GoogleSignIn from "../components/auth/GoogleSignIn";

export default function SignupPage() {
  const { user, loading } = useAuth();

  if (!loading && user) {
    return <Navigate to="/chat" replace />;
  }

  return (
    <AuthLayout>
      <SignupForm />

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-700" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-gray-900 px-4 text-gray-500">or</span>
        </div>
      </div>

      <GoogleSignIn />
    </AuthLayout>
  );
}`,
    teach5: ["Now a quick 404 page and the profile page wrapper."],
    file5: "src/pages/NotFoundPage.jsx",
    write_step5: `import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl font-extrabold text-indigo-500 mb-4">404</h1>
        <p className="text-2xl font-semibold text-white mb-2">Page not found</p>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/chat"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition">
          <Home className="w-5 h-5" />
          Back to Chat
        </Link>
      </div>
    </div>
  );
}`,
    file6: "src/pages/ProfilePage.jsx",
    write_step6: `import ProfilePage from "../components/profile/ProfilePage";

export default function ProfilePageWrapper() {
  return <ProfilePage />;
}`,
    teach6: [
      "The profile page is just a wrapper that renders our ProfilePage component - we'll build that later.",
      "Now App.jsx - the router that brings it all together.",
    ],
    file7: "src/App.jsx",
    write_step7: `import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ChatPage from "./pages/ChatPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/chat" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/chat/:roomId" element={<ChatPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}`,
    teach7: [
      "AuthProvider wraps everything so any route can access auth state.",
      "The root path redirects to /chat.",
      "Login and signup are public routes - anyone can see them.",
      "chat and profile are nested inside ProtectedRoute - you must be logged in.",
      "chat/:roomId is a dynamic route - the roomId comes from the URL.",
      "The star route catches everything else and shows our 404 page.",
      "At this point you can run the app and see the login/signup pages working!",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 8: CHAT LAYOUT
  // ──────────────────────────────────────────────
  {
    part: 8,
    title: "Chat Layout",
    hook: "Sidebar on desktop, slide-in drawer on mobile. One component handles both.",
    teach: [
      "Let's build the main chat layout - a sidebar on the left and the chat area on the right.",
      "We need ChatPage, Sidebar, and Header.",
      "ChatPage is the page wrapper.",
    ],
    file: "src/pages/ChatPage.jsx",
    write_step1: `import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import ChatWindow from "../components/chat/ChatWindow";

export default function ChatPage() {
  const { roomId } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close the mobile drawer whenever the selected room changes.
  useEffect(() => {
    setSidebarOpen(false);
  }, [roomId]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-navy-900">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex flex-1 flex-col min-w-0">
        <ChatWindow
          roomId={roomId}
          onMenuToggle={() => setSidebarOpen(true)}
        />
      </main>
    </div>
  );
}`,
    teach2: [
      "useParams gives us the roomId from the URL.",
      "On mobile, selecting a room auto-closes the sidebar via the useEffect.",
      "The layout is a simple flex row: sidebar + main area.",
      "Now the Sidebar component.",
    ],
    file2: "src/components/layout/Sidebar.jsx",
    write_step2: `import { Flame, LogOut, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import RoomList from "../rooms/RoomList";

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={onClose} />
      )}
      <aside className={\`fixed top-0 left-0 z-50 flex h-full w-80 flex-col border-r border-navy-700 bg-navy-800
        transition-transform duration-300 lg:static lg:translate-x-0
        \${isOpen ? "translate-x-0" : "-translate-x-full"}\`}>

        <div className="flex items-center justify-between px-5 py-4 border-b border-navy-700">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30">
              <Flame className="w-5 h-5 text-indigo-400" />
            </div>
            <h1 className="text-xl font-bold text-white">BlazChat</h1>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-gray-400 hover:bg-navy-700 lg:hidden">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <RoomList onRoomSelect={onClose} />
        </div>

        {user && (
          <div className="flex items-center gap-3 border-t border-navy-700 px-5 py-4">
            <div className="flex w-9 h-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
              {(user.displayName || "U").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{user.displayName || "Anonymous"}</p>
              <p className="truncate text-xs text-gray-400">{user.email}</p>
            </div>
            <button onClick={logout} title="Logout"
              className="rounded-lg p-2 text-gray-400 hover:bg-navy-700 hover:text-red-400 transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}`,
    teach3: [
      "Three sections: logo top, scrollable room list middle, user info bottom.",
      "On mobile, starts off-screen with -translate-x-full, slides in when isOpen is true.",
      "lg:static lg:translate-x-0 means on desktop it's always visible.",
      "Now the Header for the chat area.",
    ],
    file3: "src/components/layout/Header.jsx",
    write_step3: `import { Menu, Flame, Users } from "lucide-react";

export default function Header({ room, onMenuToggle }) {
  return (
    <header className="flex items-center gap-3 border-b border-navy-700 bg-navy-800 px-4 py-3 lg:px-6">
      <button onClick={onMenuToggle}
        className="rounded-lg p-2 text-gray-400 hover:bg-navy-700 hover:text-white lg:hidden"
        aria-label="Toggle sidebar">
        <Menu className="w-5 h-5" />
      </button>

      {room ? (
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-lg font-semibold text-white"># {room.name}</h2>
            {room.members && (
              <span className="flex items-center gap-1 rounded-full bg-navy-700 px-2.5 py-0.5 text-xs text-gray-400">
                <Users className="w-3 h-3" />
                {room.members.length}
              </span>
            )}
          </div>
          {room.description && (
            <p className="truncate text-sm text-gray-400">{room.description}</p>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-2 flex-1">
          <Flame className="w-5 h-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-white">BlazChat</h2>
        </div>
      )}
    </header>
  );
}`,
    teach4: [
      "The hamburger menu button only shows on mobile - lg:hidden hides it on desktop.",
      "When a room is selected, we show the room name with a hash, member count badge, and description.",
      "When no room is selected, we show the app logo as a fallback.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 9: ROOM SYSTEM
  // ──────────────────────────────────────────────
  {
    part: 9,
    title: "Chat Rooms + Real-time Hook",
    hook: "This is where the magic starts - one user creates a room, everyone sees it. Instantly.",
    teach: [
      "Now the first major Firestore concept - real-time listeners with onSnapshot.",
      "This hook keeps the room list in sync across all connected clients automatically.",
      "Create src/hooks/useChatRooms.js.",
    ],
    file: "src/hooks/useChatRooms.js",
    write_step1: `import { useState, useEffect, useCallback } from "react";
import {
  collection, addDoc, onSnapshot, query, orderBy, serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

export function useChatRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const roomsRef = collection(db, "rooms");
    const q = query(roomsRef, orderBy("lastMessage.timestamp", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const roomList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRooms(roomList);
      setLoading(false);
    }, (err) => {
      setError(err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const createRoom = useCallback(async (name, description, user) => {
    try {
      const roomsRef = collection(db, "rooms");
      const docRef = await addDoc(roomsRef, {
        name,
        description,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        members: [user.uid],
        lastMessage: {
          text: "",
          senderId: "",
          senderName: "",
          timestamp: serverTimestamp(),
        },
      });
      return docRef;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  return { rooms, loading, error, createRoom };
}`,
    teach2: [
      "onSnapshot keeps an open connection to Firestore. Whenever ANY client adds or edits a room, every connected client gets the update instantly.",
      "Rooms are ordered by lastMessage.timestamp descending - most recently active room first.",
      "addDoc creates a new document with an auto-generated ID. serverTimestamp uses the server clock.",
      "Now the UI components that use this hook - RoomList, RoomCard, and CreateRoomModal.",
    ],
    file2: "src/components/rooms/RoomList.jsx",
    write_step2: `import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";
import { useChatRooms } from "../../hooks/useChatRooms";
import RoomCard from "./RoomCard";
import CreateRoomModal from "./CreateRoomModal";

export default function RoomList({ onRoomSelect }) {
  const { rooms, loading } = useChatRooms();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex flex-col py-3">
      <div className="px-4 mb-3">
        <button onClick={() => setShowModal(true)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700">
          <Plus className="w-4 h-4" />
          Create Room
        </button>
      </div>

      <p className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Rooms</p>

      {loading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-5 h-5 animate-spin text-indigo-400" />
        </div>
      )}

      {!loading && rooms.length === 0 && (
        <p className="px-4 py-6 text-center text-sm text-gray-500">No rooms yet. Create one to get started!</p>
      )}

      {!loading && rooms.map((room) => (
        <RoomCard key={room.id} room={room} onSelect={onRoomSelect} />
      ))}

      {showModal && <CreateRoomModal onClose={() => setShowModal(false)} />}
    </div>
  );
}`,
    teach3: [
      "RoomList consumes useChatRooms - loading state, empty state, and room cards.",
      "The Create Room button opens a modal overlay.",
      "Now RoomCard - each room entry in the sidebar.",
    ],
    file3: "src/components/rooms/RoomCard.jsx",
    write_step3: `import { useNavigate, useParams } from "react-router-dom";
import { Hash } from "lucide-react";

export default function RoomCard({ room, onSelect }) {
  const navigate = useNavigate();
  const { roomId } = useParams();
  const isSelected = roomId === room.id;

  const formatTimestamp = (ts) => {
    if (!ts) return "";
    const date = ts.toDate ? ts.toDate() : new Date(ts);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMs / 3600000);

    if (diffMins < 1) return "now";
    if (diffMins < 60) return \`\${diffMins}m\`;
    if (diffHrs < 24) return \`\${diffHrs}h\`;
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  };

  const handleClick = () => {
    navigate(\`/chat/\${room.id}\`);
    onSelect?.();
  };

  const lastText = room.lastMessage?.text || "";
  const lastTime = room.lastMessage?.timestamp;

  return (
    <button onClick={handleClick}
      className={\`group flex w-full items-start gap-3 px-4 py-3 text-left transition-colors
        \${isSelected ? "bg-navy-700 border-l-2 border-indigo-500" : "border-l-2 border-transparent hover:bg-navy-700/50"}\`}>
      <div className={\`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg
        \${isSelected ? "bg-indigo-600/20 text-indigo-400" : "bg-navy-700 text-gray-400 group-hover:text-gray-300"}\`}>
        <Hash className="w-4 h-4" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className={\`truncate text-sm font-medium \${isSelected ? "text-white" : "text-gray-200"}\`}>
            {room.name}
          </span>
          {lastTime && <span className="shrink-0 text-xs text-gray-500">{formatTimestamp(lastTime)}</span>}
        </div>
        {lastText && (
          <p className="mt-0.5 truncate text-xs text-gray-500">
            {room.lastMessage?.senderName ? \`\${room.lastMessage.senderName}: \` : ""}
            {lastText}
          </p>
        )}
      </div>
    </button>
  );
}`,
    teach4: [
      "The selected room gets a left border highlight and different background.",
      "Each card shows the room name, time since last message, and a preview of the last message.",
      "Clicking navigates to /chat/{roomId} and closes the mobile sidebar.",
      "Now the CreateRoomModal.",
    ],
    file4: "src/components/rooms/CreateRoomModal.jsx",
    write_step4: `import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { useChatRooms } from "../../hooks/useChatRooms";
import { useAuth } from "../../contexts/AuthContext";

export default function CreateRoomModal({ onClose }) {
  const { createRoom } = useChatRooms();
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    setSubmitting(true);
    setError(null);

    try {
      await createRoom(trimmedName, description.trim(), user);
      onClose();
    } catch (err) {
      console.error("Failed to create room:", err);
      setError("Failed to create room. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-2xl border border-navy-600 bg-navy-800 p-6 shadow-2xl">
        <button onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 hover:bg-navy-700 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-semibold text-white mb-1">Create Room</h2>
        <p className="text-sm text-gray-400 mb-6">Start a new conversation space for your team.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="room-name" className="block text-sm font-medium text-gray-300 mb-1.5">
              Room Name <span className="text-red-400">*</span>
            </label>
            <input id="room-name" type="text" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="e.g. general, design-team" required maxLength={50}
              className="w-full rounded-lg border border-navy-600 bg-navy-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors" />
          </div>

          <div>
            <label htmlFor="room-desc" className="block text-sm font-medium text-gray-300 mb-1.5">
              Description <span className="text-gray-500 font-normal">(optional)</span>
            </label>
            <textarea id="room-desc" value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this room about?" rows={3} maxLength={200}
              className="w-full resize-none rounded-lg border border-navy-600 bg-navy-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors" />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} disabled={submitting}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-300 hover:bg-navy-700 hover:text-white transition-colors disabled:opacity-50">
              Cancel
            </button>
            <button type="submit" disabled={submitting || !name.trim()}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed">
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {submitting ? "Creating..." : "Create Room"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}`,
    teach5: [
      "The modal has a backdrop that closes it on click, and a form with room name and optional description.",
      "On submit, it calls createRoom from our hook. Because onSnapshot is running, the new room appears instantly for everyone.",
      "The room system is done. Now let's build the real-time messaging.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 10: REAL-TIME MESSAGING HOOK
  // ──────────────────────────────────────────────
  {
    part: 10,
    title: "Real-time Messaging Hook",
    hook: "Open two tabs. Send a message in one. Watch it appear in the other. That's what we're building.",
    teach: [
      "This is the core of the chat app - real-time messages with subcollections, batch writes, and pagination.",
      "Messages live at rooms/{roomId}/messages - that's a subcollection.",
      "Create src/hooks/useMessages.js.",
    ],
    file: "src/hooks/useMessages.js",
    write_step1: `import { useState, useEffect, useCallback, useRef } from "react";
import {
  collection, doc, query, orderBy, limit, onSnapshot,
  startAfter, getDocs, writeBatch, serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

const PAGE_SIZE = 50;

export function useMessages(roomId) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const oldestSnapshotRef = useRef(null);

  useEffect(() => {
    if (!roomId) { setMessages([]); setLoading(false); return; }

    setLoading(true);
    setHasMore(true);
    oldestSnapshotRef.current = null;

    const messagesRef = collection(db, "rooms", roomId, "messages");
    const q = query(messagesRef, orderBy("createdAt", "asc"), limit(PAGE_SIZE));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      if (snapshot.docs.length > 0) {
        oldestSnapshotRef.current = snapshot.docs[0];
      }
      if (snapshot.docs.length < PAGE_SIZE) {
        setHasMore(false);
      }
      setMessages(msgs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [roomId]);`,
    teach2: [
      "collection(db, 'rooms', roomId, 'messages') - that's how you access a subcollection.",
      "onSnapshot listens in real-time. When anyone sends a message, all clients get it instantly.",
      "We track the oldest document for pagination. If we get fewer than 50, there are no older messages.",
      "Now the sendMessage function with writeBatch for atomic writes.",
    ],
    write_step2: `  const sendMessage = useCallback(
    async (targetRoomId, text, user, imageUrl = null) => {
      const rid = targetRoomId || roomId;
      const batch = writeBatch(db);

      const messagesRef = collection(db, "rooms", rid, "messages");
      const newMsgRef = doc(messagesRef);
      batch.set(newMsgRef, {
        text: text || "",
        imageUrl: imageUrl || null,
        senderId: user.uid,
        senderName: user.displayName || "Anonymous",
        senderPhotoURL: user.photoURL || null,
        createdAt: serverTimestamp(),
        type: imageUrl ? "image" : "text",
      });

      const roomRef = doc(db, "rooms", rid);
      batch.update(roomRef, {
        "lastMessage.text": imageUrl ? "Sent an image" : text,
        "lastMessage.senderId": user.uid,
        "lastMessage.senderName": user.displayName || "Anonymous",
        "lastMessage.timestamp": serverTimestamp(),
      });

      await batch.commit();
    },
    [roomId]
  );`,
    teach3: [
      "writeBatch is atomic - both the message creation AND room update happen together, or neither does.",
      "We create the message in the subcollection and update the room's lastMessage preview in one batch.",
      "Now pagination - loading older messages when the user scrolls up.",
    ],
    write_step3: `  const loadOlderMessages = useCallback(async () => {
    if (!roomId || !oldestSnapshotRef.current || !hasMore) return;

    const messagesRef = collection(db, "rooms", roomId, "messages");
    const q = query(
      messagesRef,
      orderBy("createdAt", "desc"),
      startAfter(oldestSnapshotRef.current),
      limit(PAGE_SIZE)
    );

    const snapshot = await getDocs(q);
    if (snapshot.empty) { setHasMore(false); return; }

    const olderMsgs = snapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .reverse();

    oldestSnapshotRef.current = snapshot.docs[snapshot.docs.length - 1];
    if (snapshot.docs.length < PAGE_SIZE) setHasMore(false);
    setMessages((prev) => [...olderMsgs, ...prev]);
  }, [roomId, hasMore]);

  return { messages, loading, sendMessage, loadOlderMessages, hasMore };
}`,
    teach4: [
      "startAfter is cursor-based pagination - 'give me results AFTER this document'.",
      "We query descending to get older messages, then reverse for chronological order.",
      "Way more efficient than offset-based pagination. Now let's build the chat UI components.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 11: CHAT UI COMPONENTS
  // ──────────────────────────────────────────────
  {
    part: 11,
    title: "Chat UI Components",
    hook: "The logic is done. Now let's make it look and feel like a real chat app.",
    teach: [
      "We need ChatWindow, MessageList, MessageBubble, MessageInput, ImagePreview, and EmptyChat.",
      "Let's start with ChatWindow - it wires the hooks to the UI.",
    ],
    file: "src/components/chat/ChatWindow.jsx",
    write_step1: `import { useMemo } from "react";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../contexts/AuthContext";
import { useChatRooms } from "../../hooks/useChatRooms";
import { useMessages } from "../../hooks/useMessages";
import Header from "../layout/Header";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import EmptyChat from "./EmptyChat";

export default function ChatWindow({ roomId, onMenuToggle }) {
  const { user } = useAuth();
  const { rooms } = useChatRooms();
  const { messages, loading, sendMessage, loadOlderMessages, hasMore } = useMessages(roomId);

  const room = useMemo(() => rooms.find((r) => r.id === roomId) || null, [rooms, roomId]);

  const handleSend = async (text, imageUrl = null) => {
    if (!roomId || !user) return;
    await sendMessage(roomId, text, user, imageUrl);
  };

  const handleDelete = async (messageId) => {
    if (!roomId) return;
    try {
      await deleteDoc(doc(db, "rooms", roomId, "messages", messageId));
    } catch (err) {
      console.error("Failed to delete message:", err);
    }
  };

  if (!roomId) {
    return (
      <div className="flex flex-1 flex-col">
        <Header room={null} onMenuToggle={onMenuToggle} />
        <EmptyChat />
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Header room={room} onMenuToggle={onMenuToggle} />
      <MessageList messages={messages} loading={loading} hasMore={hasMore}
        onLoadOlder={loadOlderMessages} onDelete={handleDelete} currentUserId={user?.uid} />
      <MessageInput onSend={handleSend} />
    </div>
  );
}`,
    teach2: [
      "ChatWindow is the orchestrator - it connects hooks to UI components.",
      "deleteDoc removes a message directly from the subcollection.",
      "If no room is selected, we show EmptyChat as a placeholder.",
      "Now MessageList - handles auto-scroll and pagination.",
    ],
    file2: "src/components/chat/MessageList.jsx",
    write_step2: `import { useEffect, useRef } from "react";
import { Loader2, ChevronUp } from "lucide-react";
import MessageBubble from "./MessageBubble";

export default function MessageList({ messages, loading, hasMore, onLoadOlder, onDelete, currentUserId }) {
  const bottomRef = useRef(null);
  const prevMessageCount = useRef(messages.length);

  useEffect(() => {
    if (messages.length > prevMessageCount.current) {
      const isNewMessage = messages.length > 0 && prevMessageCount.current > 0 &&
        messages[messages.length - 1]?.id !== messages[prevMessageCount.current - 1]?.id;
      if (isNewMessage || prevMessageCount.current === 0) {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    }
    prevMessageCount.current = messages.length;
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView();
  }, []);

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-4 py-4 lg:px-6">
      {hasMore && !loading && (
        <div className="flex justify-center mb-4">
          <button onClick={onLoadOlder}
            className="flex items-center gap-1.5 rounded-full bg-navy-700 px-4 py-1.5 text-xs font-medium text-gray-300 hover:bg-navy-600 hover:text-white transition-colors">
            <ChevronUp className="w-3.5 h-3.5" />
            Load older messages
          </button>
        </div>
      )}

      {loading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
        </div>
      )}

      {!loading && messages.length === 0 && (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-sm text-gray-500">No messages yet. Start the conversation!</p>
        </div>
      )}

      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} isOwn={msg.senderId === currentUserId} onDelete={() => onDelete(msg.id)} />
      ))}

      <div ref={bottomRef} />
    </div>
  );
}`,
    teach3: [
      "Auto-scroll only happens on new messages - not when loading older ones (pagination).",
      "The 'Load older messages' button at the top calls our pagination function.",
      "Now MessageBubble - own messages go right (indigo), others go left (navy).",
    ],
    file3: "src/components/chat/MessageBubble.jsx",
    write_step3: `import { Trash2 } from "lucide-react";

export default function MessageBubble({ message, isOwn, onDelete }) {
  const formatTime = (ts) => {
    if (!ts) return "";
    const date = ts.toDate ? ts.toDate() : new Date(ts);
    return date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className={\`group mb-3 flex \${isOwn ? "justify-end" : "justify-start"}\`}>
      <div className={\`relative max-w-[75%] rounded-2xl px-4 py-2.5 sm:max-w-[65%]
        \${isOwn ? "bg-indigo-600 text-white rounded-br-md" : "bg-navy-700 text-gray-100 rounded-bl-md"}\`}>

        {!isOwn && message.senderName && (
          <p className="mb-0.5 text-xs font-semibold text-indigo-400">{message.senderName}</p>
        )}

        {(message.type === "image" || message.imageUrl) && message.imageUrl && (
          <img src={message.imageUrl} alt="Shared image"
            className="mb-2 max-h-64 w-full rounded-lg object-cover" loading="lazy" />
        )}

        {message.text && (
          <p className="text-sm leading-relaxed break-words">{message.text}</p>
        )}

        <div className={\`mt-1 flex items-center gap-2 \${isOwn ? "justify-end" : "justify-start"}\`}>
          <span className={\`text-[10px] \${isOwn ? "text-indigo-200/70" : "text-gray-500"}\`}>
            {formatTime(message.createdAt)}
          </span>
          {isOwn && (
            <button onClick={onDelete} title="Delete message"
              className="opacity-0 group-hover:opacity-100 rounded p-0.5 text-indigo-200/50 hover:text-red-300 transition-all">
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}`,
    teach4: [
      "Own messages are right-aligned with indigo background. Others are left-aligned with navy background.",
      "Images render above the text. Delete button appears on hover for own messages only.",
      "Now MessageInput - handles text input, image selection, and sending.",
    ],
    file4: "src/components/chat/MessageInput.jsx",
    write_step4: `import { useState, useRef } from "react";
import { Send, Image as ImageIcon, Loader2 } from "lucide-react";
import { useStorage } from "../../hooks/useStorage";
import ImagePreview from "./ImagePreview";

export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [sending, setSending] = useState(false);
  const fileInputRef = useRef(null);
  const { uploadFile, uploading, uploadProgress } = useStorage();

  const handleImageClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { alert("Please select an image file."); return; }
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemoveImage = () => { setImageFile(null); setImagePreview(null); };

  const handleSend = async () => {
    const trimmedText = text.trim();
    if (!trimmedText && !imageFile) return;

    setSending(true);
    try {
      let imageUrl = null;
      if (imageFile) {
        const path = \`chat-images/\${Date.now()}_\${imageFile.name}\`;
        imageUrl = await uploadFile(path, imageFile);
      }
      await onSend(trimmedText, imageUrl);
      setText("");
      setImageFile(null);
      setImagePreview(null);
    } catch (err) {
      console.error("Failed to send message:", err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const isDisabled = sending || uploading;

  return (
    <div className="border-t border-navy-700 bg-navy-800 px-4 py-3 lg:px-6">
      {imagePreview && <ImagePreview src={imagePreview} fileName={imageFile?.name} onRemove={handleRemoveImage} />}

      {uploading && (
        <div className="mb-2">
          <div className="h-1 w-full overflow-hidden rounded-full bg-navy-700">
            <div className="h-full rounded-full bg-indigo-500 transition-all duration-300" style={{ width: \`\${uploadProgress}%\` }} />
          </div>
        </div>
      )}

      <div className="flex items-end gap-2">
        <button onClick={handleImageClick} disabled={isDisabled} title="Attach image"
          className="shrink-0 rounded-lg p-2.5 text-gray-400 hover:bg-navy-700 hover:text-indigo-400 transition-colors disabled:opacity-50">
          <ImageIcon className="w-5 h-5" />
        </button>

        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

        <textarea value={text} onChange={(e) => setText(e.target.value)} onKeyDown={handleKeyDown}
          placeholder="Type a message..." rows={1} disabled={isDisabled}
          className="flex-1 resize-none rounded-lg border border-navy-600 bg-navy-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors disabled:opacity-50 max-h-32" />

        <button onClick={handleSend} disabled={isDisabled || (!text.trim() && !imageFile)} title="Send message"
          className="shrink-0 rounded-lg bg-indigo-600 p-2.5 text-white transition-colors hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed">
          {sending || uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}`,
    teach5: [
      "Enter sends, Shift+Enter creates a new line.",
      "Image upload: pick file, show preview, upload to Firebase Storage, get URL, then send message with that URL.",
      "The progress bar fills in real-time using uploadProgress from our useStorage hook.",
      "Now the two small helper components.",
    ],
    file5: "src/components/chat/ImagePreview.jsx",
    write_step5: `import { X } from "lucide-react";

export default function ImagePreview({ src, fileName, onRemove }) {
  return (
    <div className="mb-3 flex items-center gap-3 rounded-lg border border-navy-600 bg-navy-900 p-2">
      <img src={src} alt={fileName || "Preview"} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
      <span className="min-w-0 flex-1 truncate text-sm text-gray-300">{fileName || "image"}</span>
      <button onClick={onRemove} title="Remove image"
        className="shrink-0 rounded-lg p-1.5 text-gray-400 hover:bg-navy-700 hover:text-red-400 transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}`,
    file6: "src/components/chat/EmptyChat.jsx",
    write_step6: `import { MessageSquare } from "lucide-react";

export default function EmptyChat() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-700 mb-6">
        <MessageSquare className="w-10 h-10 text-indigo-400" />
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">Select a room to start chatting</h3>
      <p className="max-w-sm text-center text-sm text-gray-500">
        Pick a conversation from the sidebar or create a new room to begin.
      </p>
    </div>
  );
}`,
    teach6: [
      "ImagePreview shows a thumbnail before sending - with a remove button.",
      "EmptyChat is the placeholder when no room is selected.",
      "The entire chat UI is done! Messages, rooms, sending, images - it all works now.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 12: IMAGE UPLOADS HOOK
  // ──────────────────────────────────────────────
  {
    part: 12,
    title: "Image Uploads with Progress",
    hook: "Users want to send pictures. And they want to see that progress bar filling up.",
    teach: [
      "Firebase Storage lets us upload files and get download URLs.",
      "The key function is uploadBytesResumable - it gives us real-time upload progress.",
      "Create src/hooks/useStorage.js.",
    ],
    file: "src/hooks/useStorage.js",
    write: `import { useState, useCallback } from "react";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase";

export function useStorage() {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [downloadURL, setDownloadURL] = useState(null);
  const [error, setError] = useState(null);

  const uploadFile = useCallback((path, file) => {
    return new Promise((resolve, reject) => {
      setUploading(true);
      setUploadProgress(0);
      setError(null);

      const storageRef = ref(storage, path);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on("state_changed",
        (snapshot) => {
          const progress = Math.round(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          setUploadProgress(progress);
        },
        (err) => {
          setError(err.message);
          setUploading(false);
          reject(err);
        },
        async () => {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          setDownloadURL(url);
          setUploading(false);
          resolve(url);
        }
      );
    });
  }, []);

  return { uploadFile, uploadProgress, uploading, downloadURL, error };
}`,
    teach2: [
      "uploadBytesResumable creates a resumable upload - if the connection drops, it can resume.",
      "on('state_changed') has three callbacks: progress, error, and complete.",
      "The progress callback fires as bytes upload - that's what powers our progress bar.",
      "On complete, getDownloadURL gives us a public URL. We store that in Firestore.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 13: UTILITIES
  // ──────────────────────────────────────────────
  {
    part: 13,
    title: "Utility Functions",
    hook: "Small helpers that make the whole app feel polished.",
    teach: [
      "Two utilities: formatDate for human-readable timestamps and compressImage for smaller uploads.",
      "Let's start with formatDate.",
    ],
    file: "src/utils/formatDate.js",
    write_step1: `export function formatDate(timestamp) {
  if (!timestamp) return "";

  let date;
  if (typeof timestamp.toDate === "function") {
    date = timestamp.toDate();
  } else if (timestamp instanceof Date) {
    date = timestamp;
  } else if (typeof timestamp.seconds === "number") {
    date = new Date(timestamp.seconds * 1000);
  } else {
    return "";
  }

  const now = new Date();
  const diffMs = now - date;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);

  const isToday = date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  if (isToday) {
    if (diffSeconds < 60) return "Just now";
    if (diffMinutes < 60) return \`\${diffMinutes} minute\${diffMinutes === 1 ? "" : "s"} ago\`;
    return \`\${diffHours} hour\${diffHours === 1 ? "" : "s"} ago\`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday = date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  const timeString = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

  if (isYesterday) return \`Yesterday \${timeString}\`;

  const dateString = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return \`\${dateString} \${timeString}\`;
}

export default formatDate;`,
    teach2: [
      "Handles Firestore Timestamps, JS Dates, and raw seconds objects.",
      "Shows 'Just now', 'X minutes ago', 'Yesterday', or a full date depending on how old it is.",
      "Now compressImage - makes uploads faster and cheaper.",
    ],
    file2: "src/utils/compressImage.js",
    write_step2: `export function compressImage(file, maxWidth = 1200, quality = 0.8) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Not a valid image."));
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => blob ? resolve(blob) : reject(new Error("Compression failed.")),
          "image/jpeg",
          quality
        );
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}`,
    teach3: [
      "Read file into Image, draw onto a smaller canvas, export as compressed JPEG.",
      "For avatars we use maxWidth 512. For chat images, 1200.",
      "Saves bandwidth, saves storage costs, faster uploads. Win-win-win.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 14: UI COMPONENTS
  // ──────────────────────────────────────────────
  {
    part: 14,
    title: "Reusable UI Components",
    hook: "Small components that you'll use in every project after this.",
    teach: [
      "Three tiny reusable components: LoadingSpinner, OnlineIndicator, and TimeAgo.",
    ],
    file: "src/components/ui/LoadingSpinner.jsx",
    write_step1: `export default function LoadingSpinner({ size = "md" }) {
  const sizeClasses = { sm: "w-5 h-5", md: "w-8 h-8", lg: "w-12 h-12" };

  return (
    <div className="flex items-center justify-center">
      <svg className={\`animate-spin text-indigo-500 \${sizeClasses[size]}\`}
        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" role="status" aria-label="Loading">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
    </div>
  );
}`,
    file2: "src/components/ui/OnlineIndicator.jsx",
    write_step2: `export default function OnlineIndicator({ online = false, size = "md" }) {
  const sizeClasses = { sm: "w-2 h-2", md: "w-3 h-3", lg: "w-4 h-4" };

  return (
    <span
      className={\`inline-block rounded-full border-2 border-navy-800
        \${sizeClasses[size]}
        \${online ? "bg-emerald-500" : "bg-gray-500"}
        \${online ? "animate-pulse" : ""}\`}
      aria-label={online ? "Online" : "Offline"}
      title={online ? "Online" : "Offline"}
    />
  );
}`,
    file3: "src/components/ui/TimeAgo.jsx",
    write_step3: `import { useState, useEffect } from "react";
import { formatDate } from "../../utils/formatDate";

export default function TimeAgo({ timestamp }) {
  const [display, setDisplay] = useState(() => formatDate(timestamp));

  useEffect(() => {
    setDisplay(formatDate(timestamp));
    if (!timestamp) return;
    const interval = setInterval(() => setDisplay(formatDate(timestamp)), 60_000);
    return () => clearInterval(interval);
  }, [timestamp]);

  if (!display) return null;

  return (
    <time className="text-xs text-gray-400 whitespace-nowrap" title={display}>
      {display}
    </time>
  );
}`,
    teach2: [
      "LoadingSpinner is a reusable SVG spinner with small, medium, and large sizes.",
      "OnlineIndicator is a green pulsing dot for online, gray for offline.",
      "TimeAgo auto-updates every 60 seconds so relative times stay current.",
      "These are the building blocks you reuse throughout the app.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 15: PROFILE + AVATAR UPLOAD
  // ──────────────────────────────────────────────
  {
    part: 15,
    title: "Profile + Avatar Upload",
    hook: "Avatars need to be small. We compress before uploading - saves bandwidth and money.",
    teach: [
      "The profile page lets users change their display name and avatar.",
      "AvatarUpload compresses the image, uploads it, and shows a progress ring.",
    ],
    file: "src/components/profile/AvatarUpload.jsx",
    write_step1: `import { useRef } from "react";
import { User, Camera } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useStorage } from "../../hooks/useStorage";
import { compressImage } from "../../utils/compressImage";

export default function AvatarUpload({ photoURL, onUpload }) {
  const { user } = useAuth();
  const { uploadFile, uploadProgress, uploading } = useStorage();
  const fileInputRef = useRef(null);

  function handleClick() { fileInputRef.current?.click(); }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file, 512, 0.85);
      const path = \`avatars/\${user.uid}\`;
      const url = await uploadFile(path, compressed);
      onUpload(url);
    } catch (err) {
      console.error("Avatar upload failed:", err);
    }
    e.target.value = "";
  }

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (uploadProgress / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <button type="button" onClick={handleClick} disabled={uploading}
        className="relative group w-28 h-28 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-navy-800"
        aria-label="Upload avatar">
        <div className="w-28 h-28 rounded-full overflow-hidden bg-navy-700 border-2 border-navy-600">
          {photoURL ? (
            <img src={photoURL} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <div className="flex items-center justify-center w-full h-full">
              <User className="w-12 h-12 text-gray-400" />
            </div>
          )}
        </div>

        <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Camera className="w-6 h-6 text-white" />
        </div>

        {uploading && (
          <svg className="absolute inset-0 w-28 h-28 -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r={radius} fill="none" stroke="currentColor" strokeWidth="4" className="text-navy-600" />
            <circle cx="60" cy="60" r={radius} fill="none" stroke="currentColor" strokeWidth="4"
              strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
              className="text-indigo-500 transition-all duration-300" />
          </svg>
        )}
      </button>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
      {uploading && <span className="text-xs text-gray-400">Uploading... {uploadProgress}%</span>}
    </div>
  );
}`,
    teach2: [
      "compressImage shrinks to 512px width at 85% quality - small file, still sharp.",
      "The SVG progress ring wraps the avatar during upload - really nice UX touch.",
      "strokeDashoffset is the math that makes the circle fill as progress increases.",
      "Now the ProfilePage component that uses it.",
    ],
    file2: "src/components/profile/ProfilePage.jsx",
    write_step2: `import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Save, Loader2, CheckCircle } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import AvatarUpload from "./AvatarUpload";
import LoadingSpinner from "../ui/LoadingSpinner";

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
    if (!displayName.trim()) { setError("Display name cannot be empty."); return; }

    try {
      setSaving(true);
      await updateUserProfile({ displayName: displayName.trim(), photoURL });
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
        <Link to="/chat" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Chat
        </Link>

        <div className="bg-navy-800 rounded-2xl border border-navy-600 p-8 shadow-xl">
          <h1 className="text-2xl font-bold text-white mb-8 text-center">Edit Profile</h1>

          {error && (
            <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">{error}</div>
          )}
          {success && (
            <div className="mb-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-400 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />{success}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            <div className="flex justify-center">
              <AvatarUpload photoURL={photoURL} onUpload={handleAvatarUpload} />
            </div>

            <div className="space-y-2">
              <label htmlFor="profile-name" className="block text-sm font-medium text-gray-300">Display Name</label>
              <input id="profile-name" type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your display name"
                className="w-full rounded-lg bg-navy-700 border border-navy-600 py-3 px-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
            </div>

            <div className="space-y-2">
              <label htmlFor="profile-email" className="block text-sm font-medium text-gray-300">Email</label>
              <input id="profile-email" type="email" value={user?.email || ""} readOnly
                className="w-full rounded-lg bg-navy-900 border border-navy-700 py-3 px-4 text-gray-500 cursor-not-allowed" />
              <p className="text-xs text-gray-500">Email cannot be changed.</p>
            </div>

            <button type="submit" disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}`,
    teach3: [
      "Avatar upload updates immediately - no need to hit save. The photo URL gets persisted right away.",
      "Display name changes require hitting Save - it calls updateUserProfile from our AuthContext.",
      "Success and error messages auto-dismiss after 3 seconds.",
      "Email is read-only - Firebase doesn't allow changing it without re-authentication.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 16: GENERIC FIRESTORE HOOK + PRESENCE
  // ──────────────────────────────────────────────
  {
    part: 16,
    title: "Firestore CRUD Hook + Online Presence",
    hook: "Green dot means online. Gray means gone. Plus a bonus reusable hook.",
    teach: [
      "Let's build two more hooks - a generic CRUD hook and the presence tracker.",
      "First, useFirestore - a reusable hook for any Firestore collection.",
    ],
    file: "src/hooks/useFirestore.js",
    write_step1: `import { useState, useCallback } from "react";
import { collection, doc, addDoc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

export function useFirestore() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addDocument = useCallback(async (collectionPath, data) => {
    setLoading(true);
    setError(null);
    try {
      const colRef = collection(db, collectionPath);
      const docRef = await addDoc(colRef, data);
      return docRef;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getDocument = useCallback(async (collectionPath, id) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = doc(db, collectionPath, id);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) return { id: snapshot.id, ...snapshot.data() };
      return null;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateDocument = useCallback(async (collectionPath, id, data) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = doc(db, collectionPath, id);
      await updateDoc(docRef, data);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteDocument = useCallback(async (collectionPath, id) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = doc(db, collectionPath, id);
      await deleteDoc(docRef);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { addDocument, getDocument, updateDocument, deleteDocument, loading, error };
}

export default useFirestore;`,
    teach2: [
      "This is a generic CRUD hook - add, get, update, delete for any collection.",
      "You pass a collection path and data - it handles loading and errors.",
      "It's a bonus utility hook - you can use it anywhere you need a quick Firestore operation.",
      "Now the presence hook - tracking online/offline status.",
    ],
    file2: "src/hooks/usePresence.js",
    write_step2: `import { useEffect } from "react";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export function usePresence(uid) {
  useEffect(() => {
    if (!uid) return;
    const userRef = doc(db, "users", uid);

    const goOnline = () => {
      updateDoc(userRef, { online: true }).catch(console.error);
    };
    const goOffline = () => {
      updateDoc(userRef, {
        online: false,
        lastSeen: serverTimestamp(),
      }).catch(console.error);
    };

    goOnline();
    window.addEventListener("beforeunload", goOffline);

    return () => {
      window.removeEventListener("beforeunload", goOffline);
      goOffline();
    };
  }, [uid]);
}`,
    teach3: [
      "On mount, set user online. On tab close (beforeunload), set offline with timestamp.",
      "The cleanup function also calls goOffline for React unmounts and navigation.",
      "Other users listen to the 'online' field to show green/gray status indicators.",
      "Errors are caught silently - presence is non-critical.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 17: SECURITY RULES
  // ──────────────────────────────────────────────
  {
    part: 17,
    title: "Security Rules",
    hook: "Without these rules, anyone on the internet can read and delete your entire database.",
    teach: [
      "Before deploying, we need proper security rules. These run on Firebase's servers - no client can bypass them.",
    ],
    file: "firestore.rules",
    write: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.auth.uid == userId;
      allow update: if request.auth != null && request.auth.uid == userId;
    }
    match /rooms/{roomId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
      match /messages/{messageId} {
        allow read: if request.auth != null;
        allow create: if request.auth != null
          && request.resource.data.senderId == request.auth.uid;
        allow delete: if request.auth != null
          && resource.data.senderId == request.auth.uid;
      }
    }
  }
}`,
    teach2: [
      "request.auth != null means you must be logged in.",
      "For user documents, only the owner can create or update their own doc.",
      "For messages, the senderId must match your UID - no impersonation possible.",
      "You can only delete your own messages.",
    ],
    file2: "storage.rules",
    write2: `rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /avatars/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null
        && request.auth.uid == userId
        && request.resource.size < 5 * 1024 * 1024
        && request.resource.contentType.matches('image/.*');
    }
    match /chat-images/{roomId}/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth != null
        && request.resource.size < 10 * 1024 * 1024
        && request.resource.contentType.matches('image/.*');
    }
  }
}`,
    teach3: [
      "Storage rules validate file size and content type server-side.",
      "Avatars: 5MB max, images only, your own path only.",
      "Chat images: 10MB max, images only.",
      "Even if someone reverse-engineers the API, these rules stop them.",
    ],
  },

  // ──────────────────────────────────────────────
  // PART 18: BUILD + OUTRO
  // ──────────────────────────────────────────────
  {
    part: 18,
    title: "Build + Outro",
    hook: "That's 20+ Firebase concepts in one project. Let's recap.",
    do: "npm run build",
    teach: [
      "The production build is ready in the dist folder.",
      "You can deploy this to Firebase Hosting, Vercel, or Netlify.",
      "Let's recap everything we built and every Firebase concept we covered:",
      "Authentication: createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup with GoogleAuthProvider, onAuthStateChanged for persistence, updateProfile for display names, signOut.",
      "Firestore: addDoc and setDoc for creating data, getDoc and getDocs for reading, updateDoc for editing, deleteDoc for removing messages, onSnapshot for real-time listeners, query with orderBy for sorting, limit and startAfter for cursor pagination, subcollections for messages nested under rooms, serverTimestamp for consistent times, writeBatch for atomic multi-document writes.",
      "Storage: uploadBytesResumable for progress-tracked uploads, getDownloadURL for public file URLs, ref for path structure, file validation with size and type checks.",
      "That's over 20 Firebase concepts in one project. Plus React Context, custom hooks, protected routes, image compression, real-time presence, and a responsive dark UI.",
      "If you learned something, like and subscribe. The full source code is in the description.",
      "See you in the next one!",
    ],
  },
];

module.exports = script;
