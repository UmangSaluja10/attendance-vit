// const navItems = [
//   {
//     id: "dashboard",
//     label: "Dashboard",
//     icon: (
//       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
//         <rect x="3" y="3" width="7" height="7" rx="1.5" />
//         <rect x="14" y="3" width="7" height="7" rx="1.5" />
//         <rect x="3" y="14" width="7" height="7" rx="1.5" />
//         <rect x="14" y="14" width="7" height="7" rx="1.5" />
//       </svg>
//     ),
//   },
//   {
//     id: "enrollment",
//     label: "Enrollment",
//     icon: (
//       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
//         <circle cx="12" cy="8" r="4" />
//         <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
//         <path d="M19 8h3M20.5 6.5v3" strokeLinecap="round" />
//       </svg>
//     ),
//   },
//   {
//     id: "video",
//     label: "Video Processing",
//     icon: (
//       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
//         <rect x="2" y="6" width="14" height="12" rx="2" />
//         <path d="M16 10l6-3v10l-6-3" strokeLinejoin="round" />
//       </svg>
//     ),
//   },
//   {
//     id: "results",
//     label: "Attendance",
//     icon: (
//       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
//         <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
//         <path d="M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
//       </svg>
//     ),
//   },
// ];

// export default function Sidebar({ activePage, setActivePage, collapsed, setCollapsed }) {
//   return (
//     <aside
//       className={`
//         flex flex-col bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800
//         transition-all duration-300 ease-in-out flex-shrink-0
//         ${collapsed ? "w-16" : "w-56"}
//       `}
//     >
//       {/* Logo */}
//       <div className="flex items-center gap-3 px-4 h-16 border-b border-gray-100 dark:border-gray-800">
//         <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
//           <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-4 h-4">
//             <circle cx="12" cy="8" r="3.5" />
//             <path d="M5 21c0-3.866 3.134-7 7-7s7 3.134 7 7" strokeLinecap="round" />
//             <circle cx="19" cy="5" r="2" fill="white" stroke="none" />
//           </svg>
//         </div>
//         {!collapsed && (
//           <span className="font-semibold text-gray-800 dark:text-white text-sm tracking-tight whitespace-nowrap">
//             AttendanceAI
//           </span>
//         )}
//       </div>

//       {/* Nav */}
//       <nav className="flex-1 py-4 px-2 space-y-0.5">
//         {navItems.map((item) => {
//           const isActive = activePage === item.id;
//           return (
//             <button
//               key={item.id}
//               onClick={() => setActivePage(item.id)}
//               title={collapsed ? item.label : ""}
//               className={`
//                 w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
//                 transition-all duration-150 group relative
//                 ${isActive
//                   ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
//                   : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-white"
//                 }
//               `}
//             >
//               <span className="flex-shrink-0">{item.icon}</span>
//               {!collapsed && (
//                 <span className="truncate">{item.label}</span>
//               )}
//               {isActive && (
//                 <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-indigo-600 dark:bg-indigo-400 rounded-r-full" />
//               )}
//             </button>
//           );
//         })}
//       </nav>

//       {/* Collapse Toggle */}
//       <div className="p-2 border-t border-gray-100 dark:border-gray-800">
//         <button
//           onClick={() => setCollapsed(!collapsed)}
//           className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-150 text-xs"
//         >
//           <svg
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth={2}
//             className={`w-4 h-4 transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
//           >
//             <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
//           </svg>
//           {!collapsed && <span>Collapse</span>}
//         </button>
//       </div>
//     </aside>
//   );
// }



import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

const navItems = [
  { id: "/", label: "Dashboard" },
  { id: "/enroll", label: "Enrollment" },
  { id: "/video", label: "Video Processing" },
  { id: "/results", label: "Attendance" },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const location = useLocation();

  return (
    <aside
      className={`
        flex flex-col bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800
        transition-all duration-300 ease-in-out flex-shrink-0
        ${collapsed ? "w-16" : "w-56"}
      `}
    >
      {/* Logo */}
<div className="flex items-center gap-3 px-4 h-16 border-b border-gray-100 dark:border-gray-800">
  <img
    src={logo}
    alt="Logo"
    className="w-8 h-8 rounded-lg object-cover flex-shrink-0"
  />
  {!collapsed && (
    <span className="font-semibold text-gray-800 dark:text-white text-sm">
      ScholarScan
    </span>
  )}
</div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.id;

          return (
            <Link
              key={item.id}
              to={item.id}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-150
                ${isActive
                  ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
                  : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-white"
                }
              `}
            >
              <span className="truncate">
                {!collapsed ? item.label : item.label[0]}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-2 border-t border-gray-100 dark:border-gray-800">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center px-3 py-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-150 text-xs"
        >
          {collapsed ? ">" : "<"}
        </button>
      </div>
    </aside>
  );
}