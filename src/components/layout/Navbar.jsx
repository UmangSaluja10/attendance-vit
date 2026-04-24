// src/components/layout/Navbar.jsx  ← replace your existing Navbar.jsx
import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const PAGE_META = {
  "/":        { title: "Dashboard",          subtitle: "Overview of today's attendance" },
  "/enroll":  { title: "Enrollment",         subtitle: "Register new student identities" },
  "/video":   { title: "Video Processing",   subtitle: "Analyze classroom recordings" },
  "/results": { title: "Attendance Results", subtitle: "View and export attendance data" },
};

export default function Navbar({ darkMode, setDarkMode }) {
  const { user, userProfile, logout } = useAuth();
  const location = useLocation();
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const h = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const { title, subtitle } = PAGE_META[location.pathname] || PAGE_META["/"];

  const initials = (user?.displayName || user?.email || "U")
    .split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between px-6 flex-shrink-0 z-10">
      {/* Page title */}
      <div>
        <h1 className="text-base font-semibold text-gray-800 dark:text-white leading-tight">{title}</h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 leading-tight">{subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Date badge */}
        <span className="hidden sm:block text-xs text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
          {new Date().toLocaleDateString("en-IN", { weekday:"short", day:"numeric", month:"short", year:"numeric" })}
        </span>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`relative w-11 h-6 rounded-full transition-colors duration-300 flex-shrink-0 ${darkMode ? "bg-indigo-600" : "bg-gray-200"}`}
          aria-label="Toggle theme"
        >
          <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 flex items-center justify-center ${darkMode ? "translate-x-5" : ""}`}>
            {darkMode
              ? <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-indigo-600"><path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/></svg>
              : <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-yellow-500"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth={2} strokeLinecap="round" fill="none"/></svg>
            }
          </span>
        </button>

        {/* Profile dropdown */}
        <div className="relative" ref={dropRef}>
          <button
            onClick={() => setDropOpen(!dropOpen)}
            className="flex items-center gap-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 px-2 py-1.5 transition-colors duration-150"
          >
            <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
              {initials}
            </div>
            <span className="hidden sm:block text-xs font-medium text-gray-700 dark:text-gray-200 max-w-[120px] truncate">
              {user?.displayName || user?.email}
            </span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
              className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${dropOpen ? "rotate-180" : ""}`}>
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {dropOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-xl shadow-black/10 dark:shadow-black/40 py-1 z-50">
              {/* User info */}
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-xs font-semibold text-gray-800 dark:text-white truncate">
                  {user?.displayName || "User"}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{user?.email}</p>
                {userProfile?.role && (
                  <span className="inline-block mt-1.5 text-[10px] bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full font-medium capitalize">
                    {userProfile.role}
                  </span>
                )}
              </div>
              {/* Sign out */}
              <button
                onClick={() => { setDropOpen(false); logout(); }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors text-left"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}