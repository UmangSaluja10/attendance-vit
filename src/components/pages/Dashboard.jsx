// import { useState, useEffect } from "react";
// import { StatCard, Badge, Avatar, ConfidenceBar, SkeletonRow } from "../ui/UIComponents";
// import { students, weeklyData, recentActivity } from "../../data/dummy";

// // Mini bar chart using SVG
// function WeeklyChart({ data }) {
//   const maxVal = Math.max(...data.map((d) => d.present + d.absent));
//   return (
//     <div className="flex items-end gap-2 h-28">
//       {data.map((d) => {
//         const total = d.present + d.absent;
//         const presentH = Math.round((d.present / maxVal) * 100);
//         const absentH = Math.round((d.absent / maxVal) * 100);
//         return (
//           <div key={d.day} className="flex-1 flex flex-col items-center gap-1 group">
//             <div className="w-full flex flex-col-reverse gap-0.5 rounded-t overflow-hidden" style={{ height: 88 }}>
//               <div
//                 className="w-full bg-indigo-500 dark:bg-indigo-600 rounded-sm transition-all duration-500 group-hover:bg-indigo-600 dark:group-hover:bg-indigo-500"
//                 style={{ height: `${presentH}%` }}
//                 title={`Present: ${d.present}`}
//               />
//               <div
//                 className="w-full bg-red-200 dark:bg-red-900/50 rounded-sm"
//                 style={{ height: `${absentH}%` }}
//                 title={`Absent: ${d.absent}`}
//               />
//             </div>
//             <span className="text-[10px] text-gray-400 dark:text-gray-500">{d.day}</span>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // Donut chart using SVG
// function DonutChart({ present, total }) {
//   const radius = 44;
//   const circ = 2 * Math.PI * radius;
//   const presentPct = present / total;
//   const absentPct = 1 - presentPct;
//   const gap = 3;

//   return (
//     <div className="relative w-28 h-28">
//       <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
//         <circle cx="50" cy="50" r={radius} fill="none" stroke="currentColor" strokeWidth="10" className="text-gray-100 dark:text-gray-800" />
//         <circle
//           cx="50" cy="50" r={radius} fill="none"
//           stroke="#ef4444" strokeWidth="10"
//           strokeDasharray={`${absentPct * circ - gap} ${circ}`}
//           strokeDashoffset={`${-presentPct * circ}`}
//           strokeLinecap="round"
//         />
//         <circle
//           cx="50" cy="50" r={radius} fill="none"
//           stroke="#6366f1" strokeWidth="10"
//           strokeDasharray={`${presentPct * circ - gap} ${circ}`}
//           strokeLinecap="round"
//         />
//       </svg>
//       <div className="absolute inset-0 flex flex-col items-center justify-center">
//         <span className="text-xl font-bold text-gray-800 dark:text-white">{Math.round(presentPct * 100)}%</span>
//         <span className="text-[10px] text-gray-400">present</span>
//       </div>
//     </div>
//   );
// }

// export default function Dashboard() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const t = setTimeout(() => setLoading(false), 900);
//     return () => clearTimeout(t);
//   }, []);

//   const total = students.length;
//   const present = students.filter((s) => s.status === "Present").length;
//   const absent = total - present;

//   return (
//     <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
//       {/* Stats Row */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <StatCard
//           title="Total Students"
//           value={total}
//           sub="Enrolled this semester"
//           color="indigo"
//           icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>}
//         />
//         <StatCard
//           title="Present Today"
//           value={present}
//           sub={`${Math.round((present / total) * 100)}% attendance rate`}
//           color="green"
//           trend={4.2}
//           icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="12" r="9" /></svg>}
//         />
//         <StatCard
//           title="Absent Today"
//           value={absent}
//           sub={`${Math.round((absent / total) * 100)}% not detected`}
//           color="red"
//           trend={-1.1}
//           icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5"><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" strokeLinecap="round" /></svg>}
//         />
//       </div>

//       {/* Charts Row */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//         {/* Weekly Bar Chart */}
//         <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Weekly Attendance</h3>
//               <p className="text-xs text-gray-400 dark:text-gray-500">Mon – Fri this week</p>
//             </div>
//             <div className="flex items-center gap-3 text-xs text-gray-400">
//               <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-indigo-500 inline-block" /> Present</span>
//               <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-red-200 dark:bg-red-900/50 inline-block" /> Absent</span>
//             </div>
//           </div>
//           <WeeklyChart data={weeklyData} />
//         </div>

//         {/* Donut */}
//         <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center gap-4">
//           <h3 className="text-sm font-semibold text-gray-800 dark:text-white self-start">Today's Ratio</h3>
//           <DonutChart present={present} total={total} />
//           <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs w-full px-2">
//             <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" /> Present</span>
//             <span className="font-semibold text-gray-700 dark:text-gray-200">{present}</span>
//             <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" /> Absent</span>
//             <span className="font-semibold text-gray-700 dark:text-gray-200">{absent}</span>
//           </div>
//         </div>
//       </div>

//       {/* Recent Activity */}
//       <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
//         <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
//           <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Recent Activity</h3>
//           <span className="text-xs text-gray-400 dark:text-gray-500">Live feed</span>
//         </div>
//         <div className="divide-y divide-gray-50 dark:divide-gray-800">
//           {loading
//             ? Array.from({ length: 5 }).map((_, i) => (
//                 <div key={i} className="px-5">
//                   <SkeletonRow />
//                 </div>
//               ))
//             : recentActivity.map((item) => (
//                 <div
//                   key={item.id}
//                   className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-150"
//                 >
//                   <Avatar initials={item.name.split(" ").map((n) => n[0]).join("")} />
//                   <div className="flex-1 min-w-0">
//                     <p className="text-sm font-medium text-gray-800 dark:text-white truncate">{item.name}</p>
//                     <p className="text-xs text-gray-400">{item.action} · {item.time}</p>
//                   </div>
//                   <ConfidenceBar value={item.confidence} />
//                   <Badge status={item.confidence ? "Present" : "Absent"} />
//                 </div>
//               ))}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  subscribeToStudents,
  subscribeToSessions,
} from "../../firebase/database";

export default function Dashboard() {
  const { user } = useAuth();

  const [students, setStudents] = useState([]);
  const [sessions, setSessions] = useState([]);

  // LIVE STUDENTS
  useEffect(() => {
    if (!user?.uid) return;

    const unsub = subscribeToStudents(user.uid, (data) => {
      setStudents(data || []);
    });

    return unsub;
  }, [user?.uid]);

  // LIVE SESSIONS (may be empty initially)
  useEffect(() => {
    if (!user?.uid) return;

    const unsub = subscribeToSessions(user.uid, (data) => {
      setSessions(data || []);
    });

    return unsub;
  }, [user?.uid]);

  const totalStudents = students.length;

  const latestSession = sessions.length > 0 ? sessions[0] : null;

  const presentCount =
    latestSession?.results?.filter((r) => r.status === "Present").length || 0;

  const absentCount =
    latestSession?.results?.filter((r) => r.status === "Absent").length || 0;

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Dashboard
        </h1>
        <p className="text-gray-400 text-sm">
          Real-time attendance system
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <p className="text-gray-400 text-sm">Enrolled Students</p>
          <p className="text-2xl font-bold text-white">{totalStudents}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <p className="text-gray-400 text-sm">Present (Latest Class)</p>
          <p className="text-2xl font-bold text-green-400">
            {presentCount}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <p className="text-gray-400 text-sm">Absent (Latest Class)</p>
          <p className="text-2xl font-bold text-red-400">
            {absentCount}
          </p>
        </div>

      </div>

      {/* STUDENTS LIST */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h2 className="text-white font-semibold mb-3">
          Enrolled Students
        </h2>

        {students.length === 0 ? (
          <p className="text-gray-500 text-sm">No students enrolled yet</p>
        ) : (
          <div className="space-y-2">
            {students.map((s, i) => (
              <div
                key={i}
                className="flex justify-between bg-slate-800 p-2 rounded"
              >
                <span className="text-white text-sm">{s.name}</span>
                <span className="text-gray-400 text-xs">
                  {s.studentId}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ATTENDANCE SESSIONS */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h2 className="text-white font-semibold mb-3">
          Recent Sessions
        </h2>

        {sessions.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No attendance sessions yet (upload video to generate)
          </p>
        ) : (
          <div className="space-y-3">
            {sessions.map((s) => (
              <div
                key={s.key}
                className="bg-slate-800 p-3 rounded-lg border border-slate-700"
              >
                <p className="text-white text-sm font-medium">
                  {s.videoName}
                </p>

                <p className="text-xs text-gray-400">
                  {new Date(s.createdAt).toLocaleString()}
                </p>

                <p className="text-xs text-gray-300 mt-1">
                  Present:{" "}
                  <span className="text-green-400">
                    {s.results?.filter((r) => r.status === "Present").length || 0}
                  </span>{" "}
                  | Absent:{" "}
                  <span className="text-red-400">
                    {s.results?.filter((r) => r.status === "Absent").length || 0}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}