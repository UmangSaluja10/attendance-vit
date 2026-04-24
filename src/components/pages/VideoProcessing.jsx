// import { useState, useRef } from "react";
// import { Button } from "../ui/UIComponents";

// const STAGES = [
//   { id: "upload", label: "Video uploaded" },
//   { id: "detect", label: "Detecting faces" },
//   { id: "track", label: "Running ByteTrack" },
//   { id: "embed", label: "Extracting embeddings" },
//   { id: "match", label: "Matching identities" },
//   { id: "export", label: "Exporting results" },
// ];

// export default function VideoProcessing() {
//   const [file, setFile] = useState(null);
//   const [dragging, setDragging] = useState(false);

//   const [status, setStatus] = useState("idle"); // idle | processing | done | error
//   const [stage, setStage] = useState(0);
//   const [progress, setProgress] = useState(0);

//   const [result, setResult] = useState(null);
//   const [error, setError] = useState(null);

//   const fileRef = useRef();

//   const handleFile = (f) => {
//     if (!f) return;
//     setFile(f);
//     setStatus("idle");
//     setStage(0);
//     setProgress(0);
//     setResult(null);
//     setError(null);
//   };

//   const startProcessing = async () => {
//     if (!file) return;

//     setStatus("processing");
//     setProgress(0);
//     setStage(0);
//     setError(null);

//     try {
//       const formData = new FormData();
//       formData.append("video", file);

//       // 🔥 REAL BACKEND CALL (ML MODEL HERE)
//       const res = await fetch("http://localhost:5000/process-video", {
//         method: "POST",
//         body: formData,
//       });

//       if (!res.ok) {
//         throw new Error("Backend processing failed");
//       }

//       const data = await res.json();

//       // Optional: backend-provided stages/progress
//       if (data.stages) {
//         let i = 0;

//         const interval = setInterval(() => {
//           i++;
//           setStage(i);
//           setProgress(Math.min((i / STAGES.length) * 100, 100));

//           if (i >= STAGES.length) {
//             clearInterval(interval);
//             setStatus("done");
//           }
//         }, 500);
//       } else {
//         setProgress(100);
//         setStage(STAGES.length - 1);
//         setStatus("done");
//       }

//       setResult(data.result || data);
//     } catch (err) {
//       console.error(err);
//       setError(err.message || "Something went wrong");
//       setStatus("error");
//     }
//   };

//   const reset = () => {
//     setFile(null);
//     setStatus("idle");
//     setStage(0);
//     setProgress(0);
//     setResult(null);
//     setError(null);
//   };

//   return (
//     <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">

//       {/* Upload Zone */}
//       <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">
//         <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-4">
//           Upload Classroom Video
//         </h2>

//         {!file ? (
//           <div
//             onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
//             onDragLeave={() => setDragging(false)}
//             onDrop={(e) => {
//               e.preventDefault();
//               setDragging(false);
//               handleFile(e.dataTransfer.files[0]);
//             }}
//             onClick={() => fileRef.current?.click()}
//             className={`border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 flex flex-col items-center justify-center py-14 px-4 ${
//               dragging
//                 ? "border-indigo-400 bg-indigo-50 dark:bg-indigo-900/10"
//                 : "border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 bg-gray-50 dark:bg-gray-800/50"
//             }`}
//           >
//             <input
//               ref={fileRef}
//               type="file"
//               accept="video/*"
//               className="hidden"
//               onChange={(e) => handleFile(e.target.files[0])}
//             />

//             <div className="w-14 h-14 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-3">
//               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7 text-indigo-500">
//                 <rect x="2" y="6" width="14" height="12" rx="2" />
//                 <path d="M16 10l6-3v10l-6-3" strokeLinejoin="round" />
//               </svg>
//             </div>

//             <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
//               Drop classroom video here
//             </p>
//             <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
//               or click to browse · MP4, AVI, MOV
//             </p>
//           </div>
//         ) : (
//           <div className="rounded-xl bg-gray-50 dark:bg-gray-800/50 p-4 flex items-center gap-4">
//             <div className="w-12 h-12 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center">
//               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6 text-indigo-500">
//                 <rect x="2" y="6" width="14" height="12" rx="2" />
//                 <path d="M16 10l6-3v10l-6-3" strokeLinejoin="round" />
//               </svg>
//             </div>

//             <div className="flex-1 min-w-0">
//               <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
//                 {file.name}
//               </p>
//               <p className="text-xs text-gray-400">
//                 {(file.size / (1024 * 1024)).toFixed(1)} MB
//               </p>
//             </div>

//             {status === "idle" && (
//               <button onClick={reset} className="text-gray-400 hover:text-gray-600">
//                 ✕
//               </button>
//             )}
//           </div>
//         )}

//         {/* Start Button */}
//         {file && status === "idle" && (
//           <div className="mt-4">
//             <Button onClick={startProcessing} className="w-full justify-center">
//               ▶ Start Processing
//             </Button>
//           </div>
//         )}
//       </div>

//       {/* Processing */}
//       {(status === "processing" || status === "done" || status === "error") && (
//         <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6 space-y-4">

//           <div className="flex justify-between items-center">
//             <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
//               {status === "done"
//                 ? "Processing Complete"
//                 : status === "error"
//                 ? "Processing Failed"
//                 : "Processing Video..."}
//             </h3>

//             <span className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-800">
//               {Math.round(progress)}%
//             </span>
//           </div>

//           {/* Progress bar */}
//           <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
//             <div
//               className={`h-full ${
//                 status === "done" ? "bg-green-500" : "bg-indigo-500"
//               }`}
//               style={{ width: `${progress}%` }}
//             />
//           </div>

//           {/* Error */}
//           {status === "error" && (
//             <p className="text-red-500 text-xs">{error}</p>
//           )}

//           {/* Stages */}
//           <div className="space-y-2">
//             {STAGES.map((s, i) => {
//               const done = i < stage || status === "done";
//               const active = i === stage && status === "processing";

//               return (
//                 <div key={s.id} className="flex items-center gap-2 text-xs">
//                   <div
//                     className={`w-3 h-3 rounded-full ${
//                       done ? "bg-green-500" : active ? "bg-indigo-500" : "bg-gray-300"
//                     }`}
//                   />
//                   <span className={done ? "line-through text-gray-400" : ""}>
//                     {s.label}
//                   </span>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Actions */}
//           {status === "done" && (
//             <div className="flex gap-2">
//               <Button className="flex-1">View Results</Button>
//               <Button variant="secondary" onClick={reset}>
//                 Process Another
//               </Button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }


import { useState, useRef } from "react";
import { Button } from "../ui/UIComponents";

// Firebase
import { saveAttendanceSession } from "../../firebase/database";
import { useAuth } from "../../context/AuthContext";

const STAGES = [
  { id: "upload", label: "Video uploaded" },
  { id: "detect", label: "Detecting faces" },
  { id: "track", label: "Running ByteTrack" },
  { id: "embed", label: "Extracting embeddings" },
  { id: "match", label: "Matching identities" },
  { id: "export", label: "Exporting results" },
];

export default function VideoProcessing() {
  const { user } = useAuth();

  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  const [status, setStatus] = useState("idle");
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);

  const [error, setError] = useState(null);

  const fileRef = useRef();

  // -----------------------
  // FILE HANDLER
  // -----------------------
  const handleFile = (f) => {
    if (!f) return;

    setFile(f);
    setStatus("idle");
    setStage(0);
    setProgress(0);
    setError(null);
  };

  // -----------------------
  // SAVE TO FIREBASE (SAFE)
  // -----------------------
  const saveToFirebase = async (apiResponse) => {
    if (!user?.uid) return;

    // 🔥 Normalize attendance from ANY backend format
    const attendance =
      apiResponse?.attendance ||
      apiResponse?.result?.attendance ||
      apiResponse?.result ||
      [];

    const payload = {
      videoName: file?.name || "unknown_video",
      results: Array.isArray(attendance) ? attendance : [],
      meta: apiResponse?.meta || apiResponse?.result?.meta || {},
      createdAt: Date.now(),
    };

    console.log("🔥 FINAL FIREBASE PAYLOAD:", payload);

    await saveAttendanceSession(user.uid, payload);
  };

  // -----------------------
  // PROCESS VIDEO
  // -----------------------
  const startProcessing = async () => {
    if (!file) return;

    setStatus("processing");
    setProgress(0);
    setStage(0);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://127.0.0.1:8000/process-video", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      console.log("🔥 BACKEND RESPONSE:", data);

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Processing failed");
      }

      // simulate UI stages
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setStage(i);
        setProgress(Math.min((i / STAGES.length) * 100, 100));

        if (i >= STAGES.length) {
          clearInterval(interval);
          setStatus("done");

          // 🔥 CRITICAL FIX: SAVE TO FIREBASE
          saveToFirebase(data);
        }
      }, 400);

    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
      setStatus("error");
    }
  };

  // -----------------------
  // RESET
  // -----------------------
  const reset = () => {
    setFile(null);
    setStatus("idle");
    setStage(0);
    setProgress(0);
    setError(null);
  };

  // -----------------------
  // UI
  // -----------------------
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">

      {/* UPLOAD */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border p-6">

        <h2 className="text-sm font-semibold mb-4 text-gray-800 dark:text-white">
          Upload Classroom Video
        </h2>

        {!file ? (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              handleFile(e.dataTransfer.files[0]);
            }}
            onClick={() => fileRef.current?.click()}
            className={`border-2 border-dashed rounded-xl cursor-pointer flex items-center justify-center py-12
              ${dragging
                ? "border-indigo-400 bg-indigo-50 dark:bg-indigo-900/10"
                : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
              }`}
          >
            <input
              ref={fileRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />

            <p className="text-sm text-gray-500">
              Drop or click to upload video
            </p>
          </div>
        ) : (
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-sm font-medium text-white">
              {file.name}
            </p>
          </div>
        )}

        {file && status === "idle" && (
          <div className="mt-4">
            <Button onClick={startProcessing} className="w-full">
              ▶ Start Processing
            </Button>
          </div>
        )}
      </div>

      {/* PROCESSING */}
      {(status === "processing" || status === "done" || status === "error") && (
        <div className="bg-white dark:bg-gray-900 rounded-xl border p-6 space-y-4">

          <div className="flex justify-between">
            <h3 className="text-sm font-semibold text-white">
              {status === "done"
                ? "Complete"
                : status === "error"
                ? "Failed"
                : "Processing..."}
            </h3>

            <span className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full">
            <div
              className="h-full bg-indigo-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          {error && (
            <p className="text-red-500 text-xs">{error}</p>
          )}

          {status === "done" && (
            <Button onClick={reset} className="w-full">
              Process Another
            </Button>
          )}
        </div>
      )}
    </div>
  );
}