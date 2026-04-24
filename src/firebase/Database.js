// // src/firebase/database.js
// // ─────────────────────────────────────────────────────────────
// // All read/write helpers using Firebase Realtime Database.
// // Structure:
// //   users/
// //     {uid}/
// //       profile/       ← user info
// //       students/      ← enrolled students
// //       sessions/      ← attendance sessions
// // ─────────────────────────────────────────────────────────────
// import {
//   ref,
//   set,
//   get,
//   push,
//   update,
//   remove,
//   onValue,
//   off,
//   query,
//   orderByChild,
// } from "firebase/database";
// import { db } from "./config";

// // ── ENROLLMENT ────────────────────────────────────────────────

// /**
//  * Save an enrolled student under the teacher's UID.
//  * Call this AFTER the FastAPI /enroll endpoint succeeds.
//  *
//  * @param {string} uid       - Firebase UID of the logged-in teacher
//  * @param {object} student   - { name, studentId }
//  */
// export const saveEnrollment = async (uid, { name, studentId = "" }) => {
//   // Use the student name as the key (sanitised)
//   const key = name.trim().toLowerCase().replace(/\s+/g, "_");
//   const studentRef = ref(db, `users/${uid}/students/${key}`);
//   await set(studentRef, {
//     name: name.trim(),
//     studentId,
//     enrolledAt: new Date().toISOString(),
//   });
//   return key;
// };

// /**
//  * Fetch all enrolled students for a teacher once.
//  */
// export const getEnrolledStudents = async (uid) => {
//   const snap = await get(ref(db, `users/${uid}/students`));
//   if (!snap.exists()) return [];
//   const data = snap.val();
//   return Object.entries(data).map(([key, val]) => ({ key, ...val }));
// };

// /**
//  * Delete an enrolled student.
//  */
// export const deleteStudent = async (uid, key) => {
//   await remove(ref(db, `users/${uid}/students/${key}`));
// };

// // ── ATTENDANCE SESSIONS ───────────────────────────────────────

// /**
//  * Save a processed video's attendance results.
//  * Call this AFTER the FastAPI /process-video endpoint succeeds.
//  *
//  * @param {string} uid     - Firebase UID of the teacher
//  * @param {object} payload - { videoName, results, meta }
//  *   results = [{ name, status, frames_seen }]
//  *   meta    = { totalFrames, threshold, detections }
//  */
// export const saveAttendanceSession = async (uid, { videoName, results, meta }) => {
//   const sessionsRef = ref(db, `users/${uid}/sessions`);
//   const newRef = push(sessionsRef);   // auto-generates a unique key
//   await set(newRef, {
//     videoName,
//     results,
//     meta: meta || {},
//     createdAt: new Date().toISOString(),
//   });
//   return newRef.key;
// };

// /**
//  * Fetch all sessions for a teacher once, newest-first.
//  */
// export const getAttendanceSessions = async (uid) => {
//   const q = query(
//     ref(db, `users/${uid}/sessions`),
//     orderByChild("createdAt")
//   );
//   const snap = await get(q);
//   if (!snap.exists()) return [];
//   const data = snap.val();
//   return Object.entries(data)
//     .map(([key, val]) => ({ key, ...val }))
//     .reverse();               // newest first
// };

// /**
//  * Real-time listener for sessions.
//  * Calls `callback` immediately and on every change.
//  * Returns a cleanup function — call it on component unmount.
//  *
//  * Usage:
//  *   useEffect(() => {
//  *     return subscribeToSessions(uid, setSessions);
//  *   }, [uid]);
//  */
// export const subscribeToSessions = (uid, callback) => {
//   const sessionsRef = ref(db, `users/${uid}/sessions`);
//   const handler = (snap) => {
//     if (!snap.exists()) { callback([]); return; }
//     const data = snap.val();
//     const list = Object.entries(data)
//       .map(([key, val]) => ({ key, ...val }))
//       .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1));
//     callback(list);
//   };
//   onValue(sessionsRef, handler);
//   return () => off(sessionsRef, "value", handler); // cleanup
// };

// /**
//  * Real-time listener for enrolled students.
//  */
// export const subscribeToStudents = (uid, callback) => {
//   const studentsRef = ref(db, `users/${uid}/students`);
//   const handler = (snap) => {
//     if (!snap.exists()) { callback([]); return; }
//     const data = snap.val();
//     callback(Object.entries(data).map(([key, val]) => ({ key, ...val })));
//   };
//   onValue(studentsRef, handler);
//   return () => off(studentsRef, "value", handler);
// };



import {
  ref,
  set,
  get,
  push,
  remove,
  onValue,
  off,
  query,
  orderByChild,
} from "firebase/database";

import { db } from "./config";

// ─────────────────────────────────────────────
// ENROLLMENT
// ─────────────────────────────────────────────

export const saveEnrollment = async (uid, { name, studentId = "" }) => {
  const key = name.trim().toLowerCase().replace(/\s+/g, "_");

  const studentRef = ref(db, `users/${uid}/students/${key}`);

  await set(studentRef, {
    name: name.trim(),
    studentId,
    enrolledAt: Date.now(),
  });

  return key;
};

export const getEnrolledStudents = async (uid) => {
  const snap = await get(ref(db, `users/${uid}/students`));

  if (!snap.exists()) return [];

  const data = snap.val();

  return Object.entries(data).map(([key, val]) => ({
    key,
    ...val,
  }));
};

export const deleteStudent = async (uid, key) => {
  await remove(ref(db, `users/${uid}/students/${key}`));
};

// ─────────────────────────────────────────────
// ATTENDANCE SESSIONS
// ─────────────────────────────────────────────

export const saveAttendanceSession = async (
  uid,
  { videoName, results, meta }
) => {
  const sessionsRef = ref(db, `users/${uid}/sessions`);
  const newRef = push(sessionsRef);

  await set(newRef, {
    videoName,
    results,
    meta: meta || {},
    createdAt: Date.now(), // FIX: numeric timestamp (better sorting)
  });

  return newRef.key;
};

export const getAttendanceSessions = async (uid) => {
  const q = query(
    ref(db, `users/${uid}/sessions`),
    orderByChild("createdAt")
  );

  const snap = await get(q);

  if (!snap.exists()) return [];

  const data = snap.val();

  return Object.entries(data)
    .map(([key, val]) => ({ key, ...val }))
    .sort((a, b) => b.createdAt - a.createdAt); // FIXED sorting
};

// ─────────────────────────────────────────────
// REALTIME LISTENERS
// ─────────────────────────────────────────────

export const subscribeToSessions = (uid, callback) => {
  const sessionsRef = ref(db, `users/${uid}/sessions`);

  const handler = (snap) => {
    if (!snap.exists()) {
      callback([]);
      return;
    }

    const data = snap.val();

    const list = Object.entries(data)
      .map(([key, val]) => ({ key, ...val }))
      .sort((a, b) => b.createdAt - a.createdAt); // FIXED

    callback(list);
  };

  onValue(sessionsRef, handler);

  return () => off(sessionsRef, "value", handler);
};

export const subscribeToStudents = (uid, callback) => {
  const studentsRef = ref(db, `users/${uid}/students`);

  const handler = (snap) => {
    if (!snap.exists()) {
      callback([]);
      return;
    }

    const data = snap.val();

    const list = Object.entries(data).map(([key, val]) => ({
      key,
      ...val,
    }));

    callback(list);
  };

  onValue(studentsRef, handler);

  return () => off(studentsRef, "value", handler);
};