// import { useState, useRef } from "react";
// import { Button } from "../ui/UIComponents";

// export default function Enrollment() {
//   const [name, setName] = useState("");
//   const [studentId, setStudentId] = useState("");
//   const [selectedFile, setSelectedFile] = useState(null);

//   const [dragging, setDragging] = useState(false);
//   const [preview, setPreview] = useState(null);
//   const [fileName, setFileName] = useState("");

//   const [submitted, setSubmitted] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const fileRef = useRef();

//   const handleFile = (file) => {
//     if (!file || !file.type.startsWith("image/")) return;

//     setSelectedFile(file);
//     setFileName(file.name);

//     const reader = new FileReader();
//     reader.onload = (e) => setPreview(e.target.result);
//     reader.readAsDataURL(file);
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setDragging(false);
//     handleFile(e.dataTransfer.files[0]);
//   };

//   const handleSubmit = async () => {
//     if (!name || !selectedFile) {
//       alert("Please fill all fields");
//       return;
//     }

//     setSubmitting(true);

//     try {
//       const formData = new FormData();
//       formData.append("name", name);
//       formData.append("file", selectedFile);

//       const res = await fetch("http://127.0.0.1:8000/enroll", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await res.json();

//       console.log("STATUS:", res.status);
//       console.log("RESPONSE:", data);

//       if (!res.ok || data?.success !== true) {
//         throw new Error("Enrollment failed");
//       }

//       setSubmitted(true);

//       // reset
//       setName("");
//       setStudentId("");
//       setSelectedFile(null);
//       setPreview(null);
//       setFileName("");

//       setTimeout(() => setSubmitted(false), 2500);

//     } catch (err) {
//       console.error(err);
//       alert(err.message || "Upload failed");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">

//       {/* CARD */}
//       <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">

//         <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-4">
//           Student Identity Registration
//         </h2>

//         {/* INPUTS */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">

//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Full Name"
//             className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
//           />

//           <input
//             type="text"
//             value={studentId}
//             onChange={(e) => setStudentId(e.target.value)}
//             placeholder="Student ID"
//             className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
//           />
//         </div>

//         {/* UPLOAD BOX */}
//         <div
//           onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
//           onDragLeave={() => setDragging(false)}
//           onDrop={handleDrop}
//           onClick={() => fileRef.current?.click()}
//           className={`
//             border-2 border-dashed rounded-xl cursor-pointer flex flex-col items-center justify-center py-10 px-4 transition
//             ${dragging
//               ? "border-indigo-400 bg-indigo-50 dark:bg-indigo-900/10"
//               : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
//             }
//           `}
//         >
//           <input
//             ref={fileRef}
//             type="file"
//             accept="image/*"
//             className="hidden"
//             onChange={(e) => handleFile(e.target.files[0])}
//           />

//           {preview ? (
//             <div className="flex flex-col items-center gap-3">
//               <img
//                 src={preview}
//                 className="w-24 h-24 rounded-full object-cover"
//               />
//               <p className="text-xs text-gray-400">{fileName}</p>
//             </div>
//           ) : (
//             <p className="text-sm text-gray-500">
//               Click or drag image here
//             </p>
//           )}
//         </div>

//         {/* BUTTONS */}
//         <div className="mt-5 flex gap-3">

//           <Button
//             onClick={handleSubmit}
//             disabled={!name || !selectedFile || submitting}
//           >
//             {submitting ? "Uploading..." : "Enroll Student"}
//           </Button>

//           <Button
//             variant="secondary"
//             onClick={() => {
//               setName("");
//               setStudentId("");
//               setSelectedFile(null);
//               setPreview(null);
//               setFileName("");
//             }}
//           >
//             Clear
//           </Button>
//         </div>

//         {/* SUCCESS */}
//         {submitted && (
//           <div className="mt-4 text-green-500 text-sm">
//             {name || "Student"} enrolled successfully!
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }
import { useState, useRef, useEffect } from "react";
import { Button } from "../ui/UIComponents";

// Firebase
import { saveEnrollment, subscribeToStudents } from "../../firebase/database";
import { useAuth } from "../../context/AuthContext";

export default function Enrollment() {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [students, setStudents] = useState([]);

  const fileRef = useRef();

  // -----------------------------
  // LIVE FIREBASE SYNC (REALTIME)
  // -----------------------------
  useEffect(() => {
    if (!user?.uid) return;

    const unsubscribe = subscribeToStudents(user.uid, (data) => {
      setStudents(data || []);
    });

    return () => unsubscribe?.();
  }, [user?.uid]);

  // -----------------------------
  // FILE HANDLER
  // -----------------------------
  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;

    setSelectedFile(file);
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  // -----------------------------
  // SUBMIT (FASTAPI + FIREBASE)
  // -----------------------------
  const handleSubmit = async () => {
    if (!name || !selectedFile) {
      alert("Please fill all fields");
      return;
    }

    setSubmitting(true);

    try {
      // 1️⃣ FastAPI Upload
      const formData = new FormData();
      formData.append("name", name);
      formData.append("file", selectedFile);

      const res = await fetch("http://127.0.0.1:8000/enroll", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      console.log("FASTAPI RESPONSE:", data);

      if (!res.ok || data?.success !== true) {
        throw new Error("Backend enrollment failed");
      }

      // 2️⃣ Firebase Realtime DB Save
      if (user?.uid) {
        await saveEnrollment(user.uid, {
          name,
          studentId,
          timestamp: Date.now(),
        });
      }

      // 3️⃣ UI success
      setSubmitted(true);

      setName("");
      setStudentId("");
      setSelectedFile(null);
      setPreview(null);
      setFileName("");

      setTimeout(() => setSubmitted(false), 2500);

    } catch (err) {
      console.error(err);
      alert(err.message || "Upload failed");
    } finally {
      setSubmitting(false);
    }
  };

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">

      {/* ---------------- ENROLL CARD ---------------- */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">

        <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-4">
          Student Identity Registration
        </h2>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full px-3 py-2 text-sm rounded-lg border bg-white dark:bg-gray-800"
          />

          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="Student ID"
            className="w-full px-3 py-2 text-sm rounded-lg border bg-white dark:bg-gray-800"
          />
        </div>

        {/* Upload Box */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={`border-2 border-dashed rounded-xl cursor-pointer flex flex-col items-center justify-center py-10 px-4 transition
            ${dragging
              ? "border-indigo-400 bg-indigo-50 dark:bg-indigo-900/10"
              : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
            }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files[0])}
          />

          {preview ? (
            <>
              <img src={preview} className="w-24 h-24 rounded-full object-cover" />
              <p className="text-xs text-gray-400 mt-2">{fileName}</p>
            </>
          ) : (
            <p className="text-sm text-gray-500">Click or drag image here</p>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-5 flex gap-3">

          <Button
            onClick={handleSubmit}
            disabled={!name || !selectedFile || submitting}
          >
            {submitting ? "Uploading..." : "Enroll Student"}
          </Button>

          <Button
            variant="secondary"
            onClick={() => {
              setName("");
              setStudentId("");
              setSelectedFile(null);
              setPreview(null);
              setFileName("");
            }}
          >
            Clear
          </Button>
        </div>

        {/* Success */}
        {submitted && (
          <div className="mt-4 text-green-500 text-sm">
            Student enrolled successfully!
          </div>
        )}
      </div>

      {/* ---------------- LIVE STUDENT LIST ---------------- */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">

        <h3 className="text-sm font-semibold mb-4 text-gray-800 dark:text-white">
          Enrolled Students (Live)
        </h3>

        {students.length === 0 ? (
          <p className="text-sm text-gray-500">No students enrolled yet</p>
        ) : (
          <div className="space-y-2">
            {students.map((s, i) => (
              <div
                key={i}
                className="flex justify-between items-center text-sm p-2 rounded bg-gray-50 dark:bg-gray-800"
              >
                <span>{s.name}</span>
                <span className="text-xs text-gray-400">
                  {s.studentId || "N/A"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}