import { useEffect, useState } from "react";
import { subscribeToSessions } from "../../firebase/database";
import { useAuth } from "../../context/AuthContext";

export default function AttendanceResults() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = subscribeToSessions(user.uid, (data) => {
      setSessions(data);
    });

    return unsubscribe;
  }, [user]);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">

      <h2 className="text-xl font-semibold">
        Attendance Sessions
      </h2>

      {sessions.length === 0 ? (
        <p className="text-gray-400 text-sm">No sessions yet</p>
      ) : (
        <div className="space-y-3">
          {sessions.map((s, i) => (
            <div
              key={i}
              className="p-4 rounded-lg border bg-white dark:bg-gray-900"
            >
              <p className="font-medium">{s.videoName}</p>

              <p className="text-xs text-gray-400 mt-1">
                {new Date(s.timestamp).toLocaleString()}
              </p>

              <div className="mt-2 text-sm">
                {s.results?.map((r, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>{r.name}</span>
                    <span className={r.status === "Present" ? "text-green-500" : "text-red-500"}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}