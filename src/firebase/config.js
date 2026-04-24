// src/firebase/config.js
// ─────────────────────────────────────────────────────────────
// Replace ALL placeholder values with your own Firebase config.
// Get them from:
//   console.firebase.google.com
//   → Your Project → Project Settings → Your apps → SDK setup
// ─────────────────────────────────────────────────────────────

// import { initializeApp } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";
// import { getDatabase } from "firebase/database";
// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyCRe267F6h2EPRcRRYqgeMEL0LBotmH2iI",
  authDomain: "attendance-ai-429bc.firebaseapp.com",
  databaseURL: "https://attendance-ai-429bc-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "attendance-ai-429bc",
  storageBucket: "attendance-ai-429bc.firebasestorage.app",
  messagingSenderId: "963013991051",
  appId: "1:963013991051:web:ac083b4dffca37a08a928e"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);          // Realtime Database
export const googleProvider = new GoogleAuthProvider();

export default app;

