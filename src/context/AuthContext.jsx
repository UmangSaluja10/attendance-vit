// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
} from "firebase/auth";
import { ref, set, get, update } from "firebase/database";
import { auth, db, googleProvider } from "../firebase/config";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]               = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading]         = useState(true);

  // ── Realtime DB: create or fetch user profile ─────────────
  const syncUserProfile = async (firebaseUser) => {
    if (!firebaseUser) return;

    const userRef = ref(db, `users/${firebaseUser.uid}/profile`);
    const snap = await get(userRef);

    if (!snap.exists()) {
      // First sign-in → create profile node
      const profile = {
        uid:         firebaseUser.uid,
        email:       firebaseUser.email,
        displayName: firebaseUser.displayName || "",
        role:        "teacher",
        createdAt:   new Date().toISOString(),
        lastLogin:   new Date().toISOString(),
      };
      await set(userRef, profile);
      setUserProfile(profile);
    } else {
      // Update lastLogin
      await update(userRef, { lastLogin: new Date().toISOString() });
      setUserProfile(snap.val());
    }
  };

  // ── Auth state listener ────────────────────────────────────
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) await syncUserProfile(firebaseUser);
      else setUserProfile(null);
      setLoading(false);
    });
    return unsub;
  }, []);

  // ── Sign up ────────────────────────────────────────────────
  const signUp = async (email, password, displayName) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    await syncUserProfile({ ...result.user, displayName });
    return result;
  };

  // ── Sign in ────────────────────────────────────────────────
  const signIn = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  // ── Google sign-in ─────────────────────────────────────────
  const signInWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    await syncUserProfile(result.user);
    return result;
  };

  // ── Sign out ───────────────────────────────────────────────
  const logout = async () => {
    await signOut(auth);
    setUserProfile(null);
  };

  // ── Password reset ─────────────────────────────────────────
  const resetPassword = (email) => sendPasswordResetEmail(auth, email);

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, signUp, signIn, signInWithGoogle, logout, resetPassword }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};