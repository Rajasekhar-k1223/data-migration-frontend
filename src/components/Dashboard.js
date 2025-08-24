// import React, { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { fetchData } from "../store/dataSlice";

// const Dashboard = () => {
//     const dispatch = useDispatch();
//     const { data, status } = useSelector((state) => state.data);

//     useEffect(() => {
//         dispatch(fetchData());
//     }, [dispatch]);

//     return (
//         <div>
//             <h2>Real-Time Dashboard</h2>
//             {status === "loading" && <p>Loading...</p>}
//             {status === "failed" && <p>Error fetching data.</p>}
//             <ul>
//                 {data.map((item, index) => (
//                     <li key={index}>{item.name}: {item.value}</li>
//                 ))}
//             </ul>
//         </div>
//     );
// };

// export default Dashboard;
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Loader, CheckCircle, XCircle, Circle } from "lucide-react";

const Dashboard = () => {
  const [migrationStats, setMigrationStats] = useState({
    total: 5000,
    inProgress: 1200,
    completed: 3200,
    failed: 600,
  });

  const [logs, setLogs] = useState([
    { id: 1, message: "Migration started for DB1", status: "In Progress" },
    { id: 2, message: "Migration completed for DB2", status: "Completed" },
    { id: 3, message: "Migration failed for DB3", status: "Failed" },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMigrationStats((prev) => ({
        ...prev,
        inProgress: Math.max(0, prev.inProgress - 50),
        completed: prev.completed + 50,
      }));

      setLogs((prevLogs) => [
        ...prevLogs,
        { id: prevLogs.length + 1, message: `New log entry ${prevLogs.length + 1}`, status: "In Progress" },
      ]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const pieData = [
    { name: "In Progress", value: migrationStats.inProgress, color: "#FFD700" },
    { name: "Completed", value: migrationStats.completed, color: "#4CAF50" },
    { name: "Failed", value: migrationStats.failed, color: "#F44336" },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800">Data Migration Dashboard</h1>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white p-6 shadow-md rounded-lg flex items-center gap-4">
          <Circle size={32} className="text-yellow-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">In Progress</h3>
            <p className="text-xl font-bold">{migrationStats.inProgress}</p>
          </div>
        </div>

        <div className="bg-white p-6 shadow-md rounded-lg flex items-center gap-4">
          <CheckCircle size={32} className="text-green-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Completed</h3>
            <p className="text-xl font-bold">{migrationStats.completed}</p>
          </div>
        </div>

        <div className="bg-white p-6 shadow-md rounded-lg flex items-center gap-4">
          <XCircle size={32} className="text-red-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Failed</h3>
            <p className="text-xl font-bold">{migrationStats.failed}</p>
          </div>
        </div>
      </div>

      {/* Real-time Pie Chart */}
      <div className="bg-white p-6 shadow-md rounded-lg mt-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Migration Progress</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Logs */}
      <div className="bg-white p-6 shadow-md rounded-lg mt-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Migration Logs</h2>
        <div className="overflow-auto h-64">
          {logs.map((log) => (
            <div key={log.id} className="flex justify-between border-b p-3">
              <p className="text-gray-700">{log.message}</p>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  log.status === "Completed" ? "bg-green-100 text-green-600" :
                  log.status === "Failed" ? "bg-red-100 text-red-600" :
                  "bg-yellow-100 text-yellow-600"
                }`}
              >
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
