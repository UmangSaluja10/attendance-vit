// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import heroImg from './assets/hero.png'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <section id="center">
// //         <div className="hero">
// //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// //           <img src={reactLogo} className="framework" alt="React logo" />
// //           <img src={viteLogo} className="vite" alt="Vite logo" />
// //         </div>
// //         <div>
// //           <h1>Get started</h1>
// //           <p>
// //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// //           </p>
// //         </div>
// //         <button
// //           type="button"
// //           className="counter"
// //           onClick={() => setCount((count) => count + 1)}
// //         >
// //           Count is {count}
// //         </button>
// //       </section>

// //       <div className="ticks"></div>

// //       <section id="next-steps">
// //         <div id="docs">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#documentation-icon"></use>
// //           </svg>
// //           <h2>Documentation</h2>
// //           <p>Your questions, answered</p>
// //           <ul>
// //             <li>
// //               <a href="https://vite.dev/" target="_blank">
// //                 <img className="logo" src={viteLogo} alt="" />
// //                 Explore Vite
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://react.dev/" target="_blank">
// //                 <img className="button-icon" src={reactLogo} alt="" />
// //                 Learn more
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //         <div id="social">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#social-icon"></use>
// //           </svg>
// //           <h2>Connect with us</h2>
// //           <p>Join the Vite community</p>
// //           <ul>
// //             <li>
// //               <a href="https://github.com/vitejs/vite" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#github-icon"></use>
// //                 </svg>
// //                 GitHub
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://chat.vite.dev/" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#discord-icon"></use>
// //                 </svg>
// //                 Discord
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://x.com/vite_js" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#x-icon"></use>
// //                 </svg>
// //                 X.com
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#bluesky-icon"></use>
// //                 </svg>
// //                 Bluesky
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //       </section>

// //       <div className="ticks"></div>
// //       <section id="spacer"></section>
// //     </>
// //   )
// // }

// // export default App



// // import Sidebar from "./components/layout/Sidebar";
// // import Navbar from "./components/layout/Navbar";
// // import Dashboard from "./components/pages/Dashboard";

// // function App() {
// //   return (
// //     <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
// //       <Sidebar />
// //       <div className="flex-1 flex flex-col">
// //         <Navbar />
// //         <div className="p-6 overflow-y-auto">
// //           <Dashboard />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;

// import { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Sidebar from "./components/layout/Sidebar";
// import Navbar from "./components/layout/Navbar";

// import Dashboard from "./components/pages/Dashboard";
// import Enrollment from "./components/pages/Enrollment";
// import VideoProcessing from "./components/pages/VideoProcessing";

// function App() {
//   const [collapsed, setCollapsed] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);

//   // Apply dark mode to root HTML
//   useEffect(() => {
//     const root = document.documentElement;
//     darkMode ? root.classList.add("dark") : root.classList.remove("dark");
//   }, [darkMode]);

//   return (
//     <Router>
//       <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        
//         {/* Sidebar */}
//         <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

//         {/* Main Layout */}
//         <div className="flex-1 flex flex-col">
          
//           {/* Navbar */}
//           <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

//           {/* Page Content */}
//           <main className="flex-1 overflow-y-auto p-6">
//             <Routes>
//               <Route path="/" element={<Dashboard />} />
//               <Route path="/enroll" element={<Enrollment />} />
//               <Route path="/video" element={<VideoProcessing />} />
//             </Routes>
//           </main>

//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;






// src/App.jsx  ← replace your existing App.jsx entirely
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute  from "./components/auth/ProtectedRoute";
import AuthPage        from "./components/auth/AuthPage";

import Sidebar         from "./components/layout/Sidebar";
import Navbar          from "./components/layout/Navbar";
import Dashboard       from "./components/pages/Dashboard";
import Enrollment      from "./components/pages/Enrollment";
import VideoProcessing from "./components/pages/VideoProcessing";
// import AttendanceResults from "./components/pages/AttendanceResults"; // uncomment when ready

// ── Inner shell (shown only when authenticated) ───────────────
function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode]   = useState(
    () => localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/"        element={<Dashboard />} />
            <Route path="/enroll"  element={<Enrollment />} />
            <Route path="/video"   element={<VideoProcessing />} />
            {/* <Route path="/results" element={<AttendanceResults />} /> */}
            <Route path="*"        element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

// ── Root app with auth wrapping ───────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<AuthPage />} />

          {/* Everything else is protected */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}