import { createContext, useContext, useState, useEffect } from "react";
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
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  async function createUserDoc(user, additionalData = {}) {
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
  }

  async function signup(email, password, displayName) {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    await updateProfile(user, { displayName });
    await createUserDoc(user, { displayName });
    return user;
  }

  async function login(email, password) {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    const userRef = doc(db, "users", user.uid);
    await updateDoc(userRef, {
      online: true,
      lastSeen: serverTimestamp(),
    });
    return user;
  }

  async function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    const { user } = await signInWithPopup(auth, provider);
    await createUserDoc(user);
    return user;
  }

  async function logout() {
    if (auth.currentUser) {
      const userRef = doc(db, "users", auth.currentUser.uid);
      try {
        await updateDoc(userRef, {
          online: false,
          lastSeen: serverTimestamp(),
        });
      } catch (err) {
        // Best-effort presence update; never block sign-out on it.
        console.error("Failed to set offline on logout:", err);
      }
    }
    await signOut(auth);
  }

  async function updateUserProfile(data) {
    if (!auth.currentUser) throw new Error("No authenticated user");

    const profileUpdates = {};
    if (data.displayName !== undefined)
      profileUpdates.displayName = data.displayName;
    if (data.photoURL !== undefined) profileUpdates.photoURL = data.photoURL;

    if (Object.keys(profileUpdates).length > 0) {
      await updateProfile(auth.currentUser, profileUpdates);
    }

    const userRef = doc(db, "users", auth.currentUser.uid);
    await updateDoc(userRef, {
      ...data,
      lastSeen: serverTimestamp(),
    });
  }

  const value = {
    user,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    updateUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
