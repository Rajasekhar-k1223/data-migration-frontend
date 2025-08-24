// import React, { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { fetchJobs } from "../store/jobSlice";

// const JobStatus = () => {
//     const dispatch = useDispatch();
//     const { jobs, status } = useSelector((state) => state.job);

//     useEffect(() => {
//         dispatch(fetchJobs());
//         const interval = setInterval(() => {
//             dispatch(fetchJobs());
//         }, 5000); // Auto-refresh every 5 sec
//         return () => clearInterval(interval);
//     }, [dispatch]);

//     return (
//         <div>
//             <h2>Background Jobs</h2>
//             {status === "loading" && <p>Loading...</p>}
//             {status === "failed" && <p>Error fetching jobs.</p>}
//             <ul>
//                 {jobs.map((job) => (
//                     <li key={job.id}>
//                         {job.name} - <strong>{job.status}</strong>
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// };

// export default JobStatus;
// import { useState, useEffect } from "react";
// import { CheckCircle, XCircle, Circle, Loader } from "lucide-react";

// const generateJobs = (count) => {
//   const statuses = ["Running", "Completed", "Failed", "In Progress"];
//   return Array.from({ length: count }, (_, i) => ({
//     id: i + 1,
//     name: `Job ${i + 1}`,
//     status: statuses[Math.floor(Math.random() * statuses.length)],
//     progress: statuses.includes("Completed") ? "100%" : `${Math.floor(Math.random() * 100)}%`,
//   }));
// };

// const JobStatus = () => {
//   const [activeTab, setActiveTab] = useState("Running");
//   const [jobs, setJobs] = useState(generateJobs(100));

//   // Update jobs every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setJobs((prevJobs) =>
//         prevJobs.map((job) => {
//           if (job.status === "Running" || job.status === "In Progress") {
//             let newProgress = Math.min(parseInt(job.progress) + Math.floor(Math.random() * 15), 100);
//             return {
//               ...job,
//               progress: `${newProgress}%`,
//               status: newProgress === 100 ? "Completed" : job.status,
//             };
//           }
//           return job;
//         })
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   const filteredJobs = jobs.filter((job) => job.status === activeTab);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-3xl font-bold text-gray-800">Job Status Dashboard</h1>

//       {/* Tabs for filtering jobs */}
//       <div className="flex gap-4 mt-6">
//         {["Running", "Completed", "Failed", "In Progress"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-2 text-sm font-semibold rounded-md ${
//               activeTab === tab ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Jobs Table */}
//       <div className="bg-white p-6 shadow-md rounded-lg mt-6">
//         <h2 className="text-xl font-semibold text-gray-700 mb-4">
//           {activeTab} Jobs ({filteredJobs.length})
//         </h2>

//         <div className="overflow-auto h-96">
//           <table className="w-full border-collapse border">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="p-3 text-left">Job Name</th>
//                 <th className="p-3 text-left">Status</th>
//                 <th className="p-3 text-left">Progress</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredJobs.length > 0 ? (
//                 filteredJobs.map((job) => (
//                   <tr key={job.id} className="border-b">
//                     <td className="p-3">{job.name}</td>
//                     <td className="p-3 flex items-center gap-2">
//                       {job.status === "Completed" && <CheckCircle size={20} className="text-green-500" />}
//                       {job.status === "Failed" && <XCircle size={20} className="text-red-500" />}
//                       {job.status === "Running" && <Loader size={20} className="text-yellow-500 animate-spin" />}
//                       {job.status === "In Progress" && <Circle size={20} className="text-blue-500" />}
//                       {job.status}
//                     </td>
//                     <td className="p-3">{job.progress}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="3" className="text-center p-3 text-gray-500">No {activeTab.toLowerCase()} jobs</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobStatus;

// import { useState, useEffect } from "react";
// import { CheckCircle, XCircle, Circle, Loader } from "lucide-react";

// const generateJobs = (count) => {
//   const statuses = ["Running", "Completed", "Failed", "In Progress"];
//   return Array.from({ length: count }, (_, i) => {
//     const startTime = new Date(Date.now() - Math.floor(Math.random() * 60000 * 60)).toISOString();
//     const isCompleted = Math.random() > 0.5;
//     const endTime = isCompleted ? new Date(Date.now() - Math.floor(Math.random() * 30000 * 60)).toISOString() : null;
    
//     return {
//       id: i + 1,
//       name: `Job ${i + 1}`,
//       status: statuses[Math.floor(Math.random() * statuses.length)],
//       progress: isCompleted ? "100%" : `${Math.floor(Math.random() * 100)}%`,
//       startTime,
//       endTime,
//     };
//   });
// };

// const JobStatus = () => {
//   const [activeTab, setActiveTab] = useState("Running");
//   const [jobs, setJobs] = useState(generateJobs(100));

//   // Update jobs every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setJobs((prevJobs) =>
//         prevJobs.map((job) => {
//           if (job.status === "Running" || job.status === "In Progress") {
//             let newProgress = Math.min(parseInt(job.progress) + Math.floor(Math.random() * 15), 100);
//             const isCompleted = newProgress === 100;
//             return {
//               ...job,
//               progress: `${newProgress}%`,
//               status: isCompleted ? "Completed" : job.status,
//               endTime: isCompleted ? new Date().toISOString() : job.endTime,
//             };
//           }
//           return job;
//         })
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   // Count summary
//   const filteredJobs = jobs.filter((job) => job.status === activeTab);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-3xl font-bold text-gray-800">Job Status Dashboard</h1>

//       {/* Tabs for filtering jobs */}
//       <div className="flex gap-4 mt-6">
//         {["Running", "Completed", "Failed", "In Progress"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-2 text-sm font-semibold rounded-md ${
//               activeTab === tab ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Jobs Table */}
//       <div className="bg-white p-6 shadow-md rounded-lg mt-6">
//         <h2 className="text-xl font-semibold text-gray-700 mb-4">
//           {activeTab} Jobs ({filteredJobs.length})
//         </h2>

//         <div className="overflow-auto h-96">
//           <table className="w-full border-collapse border">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="p-3 text-left">ID</th>
//                 <th className="p-3 text-left">Job Name</th>
//                 <th className="p-3 text-left">Status</th>
//                 <th className="p-3 text-left">Progress</th>
//                 <th className="p-3 text-left">Start Time</th>
//                 <th className="p-3 text-left">End Time</th>
//                 <th className="p-3 text-left">Duration</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredJobs.length > 0 ? (
//                 filteredJobs.map((job) => {
//                   const startTime = new Date(job.startTime);
//                   const endTime = job.endTime ? new Date(job.endTime) : null;
//                   const duration = endTime ? `${((endTime - startTime) / 1000).toFixed(2)}s` : "Running...";

//                   return (
//                     <tr key={job.id} className="border-b">
//                       <td className="p-3">{job.id}</td>
//                       <td className="p-3">{job.name}</td>
//                       <td className="p-3 flex items-center gap-2">
//                         {job.status === "Completed" && <CheckCircle size={20} className="text-green-500" />}
//                         {job.status === "Failed" && <XCircle size={20} className="text-red-500" />}
//                         {job.status === "Running" && <Loader size={20} className="text-yellow-500 animate-spin" />}
//                         {job.status === "In Progress" && <Circle size={20} className="text-blue-500" />}
//                         {job.status}
//                       </td>
//                       <td className="p-3">{job.progress}</td>
//                       <td className="p-3">{startTime.toLocaleString()}</td>
//                       <td className="p-3">{endTime ? endTime.toLocaleString() : "--"}</td>
//                       <td className="p-3">{duration}</td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan="7" className="text-center p-3 text-gray-500">No {activeTab.toLowerCase()} jobs</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

//export default JobStatus;
// import { useState, useEffect } from "react";
// import { CheckCircle, XCircle, Loader, Circle } from "lucide-react";

// const generateJobs = (count) => {
//   return Array.from({ length: count }, (_, i) => {
//     const totalData = Math.floor(Math.random() * 500) + 50; // Random total data
//     const completedData = Math.floor(Math.random() * totalData);
//     const progress = Math.floor((completedData / totalData) * 100);
    
//     const status = progress === 100 ? "Completed" : progress > 0 ? "In Progress" : "Running";

//     return {
//       id: i + 1,
//       name: `Job ${i + 1}`,
//       status,
//       progress,
//       totalData,
//       completedData,
//       startTime: new Date(Date.now() - Math.floor(Math.random() * 60000 * 60)).toISOString(),
//       endTime: progress === 100 ? new Date().toISOString() : null,
//     };
//   });
// };

// const JobStatus = () => {
//   const [activeTab, setActiveTab] = useState("Running");
//   const [jobs, setJobs] = useState(generateJobs(5000));

//   // Auto-update progress every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setJobs((prevJobs) =>
//         prevJobs.map((job) => {
//           if (job.status === "Running" || job.status === "In Progress") {
//             let newCompletedData = Math.min(job.completedData + Math.floor(Math.random() * 20), job.totalData);
//             let newProgress = Math.floor((newCompletedData / job.totalData) * 100);
//             let newStatus = newProgress === 100 ? "Completed" : "In Progress";

//             return {
//               ...job,
//               completedData: newCompletedData,
//               progress: newProgress,
//               status: newStatus,
//               endTime: newProgress === 100 ? new Date().toISOString() : job.endTime,
//             };
//           }
//           return job;
//         })
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   const filteredJobs = jobs.filter((job) => job.status === activeTab);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-3xl font-bold text-gray-800">Job Status Dashboard</h1>
//       <p className="text-lg mt-2 text-gray-600">Total Jobs: {jobs.length}</p>

//       {/* Tabs */}
//       <div className="flex gap-4 mt-6">
//         {["Running", "In Progress", "Completed", "Failed"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-2 text-sm font-semibold rounded-md ${
//               activeTab === tab ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {tab} ({jobs.filter((job) => job.status === tab).length})
//           </button>
//         ))}
//       </div>

//       {/* Jobs Table */}
//       <div className="bg-white p-6 shadow-md rounded-lg mt-6">
//         <h2 className="text-xl font-semibold text-gray-700 mb-4">
//           {activeTab} Jobs ({filteredJobs.length})
//         </h2>

//         <div className="overflow-auto h-96">
//           <table className="w-full border-collapse border">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="p-3 text-left">ID</th>
//                 <th className="p-3 text-left">Job Name</th>
//                 <th className="p-3 text-left">Status</th>
//                 <th className="p-3 text-left">Progress</th>
//                 <th className="p-3 text-left">Data Transferred</th>
//                 <th className="p-3 text-left">Start Time</th>
//                 <th className="p-3 text-left">End Time</th>
//                 <th className="p-3 text-left">Duration</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredJobs.length > 0 ? (
//                 filteredJobs.map((job) => {
//                   const startTime = new Date(job.startTime);
//                   const endTime = job.endTime ? new Date(job.endTime) : null;
//                   const duration = endTime ? `${((endTime - startTime) / 1000).toFixed(2)}s` : "Running...";

//                   return (
//                     <tr key={job.id} className="border-b">
//                       <td className="p-3">{job.id}</td>
//                       <td className="p-3">{job.name}</td>
//                       <td className="p-3 flex items-center gap-2">
//                         {job.status === "Completed" && <CheckCircle size={20} className="text-green-500" />}
//                         {job.status === "Failed" && <XCircle size={20} className="text-red-500" />}
//                         {job.status === "Running" && <Loader size={20} className="text-yellow-500 animate-spin" />}
//                         {job.status === "In Progress" && <Circle size={20} className="text-blue-500 blink-effect" />}
//                         {job.status}
//                       </td>
//                       <td className="p-3">
//                         {job.status === "In Progress" || job.status === "Running" ? (
//                           <div className="relative w-40 h-4 bg-gray-300 rounded-md">
//                             <div
//                               className="absolute top-0 left-0 h-full bg-blue-500 rounded-md"
//                               style={{ width: `${job.progress}%` }}
//                             ></div>
//                             <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
//                               {job.progress}%
//                             </span>
//                           </div>
//                         ) : (
//                           `${job.progress}%`
//                         )}
//                       </td>
//                       <td className="p-3">{job.completedData} / {job.totalData}</td>
//                       <td className="p-3">{startTime.toLocaleString()}</td>
//                       <td className="p-3">{endTime ? endTime.toLocaleString() : "--"}</td>
//                       <td className="p-3">{duration}</td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="text-center p-3 text-gray-500">No {activeTab.toLowerCase()} jobs</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobStatus;

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Loader, Circle, Eye, Edit, Trash2, X } from "lucide-react";

const generateJobs = (count) => {
  return Array.from({ length: count }, (_, i) => {
    const totalData = Math.floor(Math.random() * 500) + 50; // Random total data
    const completedData = Math.floor(Math.random() * totalData);
    const progress = Math.floor((completedData / totalData) * 100);
    
    const status = progress === 100 ? "Completed" : progress > 0 ? "In Progress" : "Running";

    return {
      id: i + 1,
      name: `Job ${i + 1}`,
      status,
      progress,
      totalData,
      completedData,
      startTime: new Date(Date.now() - Math.floor(Math.random() * 60000 * 60)).toISOString(),
      endTime: progress === 100 ? new Date().toISOString() : null,
    };
  });
};

const JobStatus = () => {
  const [activeTab, setActiveTab] = useState("Running");
  const [jobs, setJobs] = useState(generateJobs(500));
  const [selectedJob, setSelectedJob] = useState(null);

  // Auto-update progress every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setJobs((prevJobs) =>
        prevJobs.map((job) => {
          if (job.status === "Running" || job.status === "In Progress") {
            let newCompletedData = Math.min(job.completedData + Math.floor(Math.random() * 20), job.totalData);
            let newProgress = Math.floor((newCompletedData / job.totalData) * 100);
            let newStatus = newProgress === 100 ? "Completed" : "In Progress";

            return {
              ...job,
              completedData: newCompletedData,
              progress: newProgress,
              status: newStatus,
              endTime: newProgress === 100 ? new Date().toISOString() : job.endTime,
            };
          }
          return job;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleView = (job) => {
    setSelectedJob(job);
  };

  const handleDelete = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const filteredJobs = jobs.filter((job) => job.status === activeTab);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800">Job Status Dashboard</h1>
      <p className="text-lg mt-2 text-gray-600">Total Jobs: {jobs.length}</p>

      {/* Tabs */}
      <div className="flex gap-4 mt-6">
        {["Running", "In Progress", "Completed", "Failed"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-semibold rounded-md ${
              activeTab === tab ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            {tab} ({jobs.filter((job) => job.status === tab).length})
          </button>
        ))}
      </div>

      {/* Jobs Table */}
      <div className="bg-white p-6 shadow-md rounded-lg mt-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          {activeTab} Jobs ({filteredJobs.length})
        </h2>

        <div className="overflow-auto h-96">
          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Job Name</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Progress</th>
                <th className="p-3 text-left">Data Transferred</th>
                <th className="p-3 text-left">Start Time</th>
                <th className="p-3 text-left">End Time</th>
                <th className="p-3 text-left">Duration</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => {
                  const startTime = new Date(job.startTime);
                  const endTime = job.endTime ? new Date(job.endTime) : null;
                  const duration = endTime ? `${((endTime - startTime) / 1000).toFixed(2)}s` : "Running...";

                  return (
                    <tr key={job.id} className="border-b">
                      <td className="p-3">{job.id}</td>
                      <td className="p-3">{job.name}</td>
                      <td className="p-3 flex items-center gap-2">
                        {job.status === "Completed" && <CheckCircle size={20} className="text-green-500" />}
                        {job.status === "Failed" && <XCircle size={20} className="text-red-500" />}
                        {job.status === "Running" && <Loader size={20} className="text-yellow-500 animate-spin" />}
                        {job.status === "In Progress" && <Circle size={20} className="text-blue-500 blink-effect" />}
                        {job.status}
                      </td>
                      <td className="p-3">
                        <div className="relative w-40 h-4 bg-gray-300 rounded-md">
                          <div
                            className="absolute top-0 left-0 h-full bg-blue-500 rounded-md"
                            style={{ width: `${job.progress}%` }}
                          ></div>
                          <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
                            {job.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="p-3">{job.completedData} / {job.totalData}</td>
                      <td className="p-3">{startTime.toLocaleString()}</td>
                      <td className="p-3">{endTime ? endTime.toLocaleString() : "--"}</td>
                      <td className="p-3">{duration}</td>
                      <td className="p-3 flex gap-2">
                        <button onClick={() => handleView(job)} className="text-blue-500"><Eye size={18} /></button>
                        <button className="text-yellow-500"><Edit size={18} /></button>
                        <button onClick={() => handleDelete(job.id)} className="text-red-500"><Trash2 size={18} /></button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="9" className="text-center p-3 text-gray-500">No {activeTab.toLowerCase()} jobs</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Job Details Popup */}
      {selectedJob && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
            <div className="flex justify-between">
              <h2 className="text-xl font-bold">Job Details</h2>
              <button onClick={() => setSelectedJob(null)} className="text-gray-600"><X size={20} /></button>
            </div>
            <p><strong>Name:</strong> {selectedJob.name}</p>
            <p><strong>Status:</strong> {selectedJob.status}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobStatus;


// import { useState, useEffect } from "react";
// import { CheckCircle, XCircle, Loader, Circle } from "lucide-react";

// // Simulated API function to get total table count from DB
// const fetchTotalTableRows = async () => {
//   return Math.floor(Math.random() * 1000) + 200; // Simulate total count from DB
// };

// // Generate sample jobs
// const generateJobs = async (count) => {
//   const totalRowsInTable = await fetchTotalTableRows(); // Fetch DB row count

//   return Array.from({ length: count }, (_, i) => {
//     const totalData = Math.floor(Math.random() * totalRowsInTable);
//     const completedData = Math.floor(Math.random() * totalData);
//     const progress = Math.floor((completedData / totalData) * 100);

//     const status = progress === 100 ? "Completed" : progress > 0 ? "In Progress" : "Running";

//     return {
//       id: i + 1,
//       name: `Job ${i + 1}`,
//       status,
//       progress,
//       totalData,
//       completedData,
//       tableRows: totalRowsInTable,
//       startTime: new Date(Date.now() - Math.floor(Math.random() * 60000 * 60)).toISOString(),
//       endTime: progress === 100 ? new Date().toISOString() : null,
//     };
//   });
// };

// const JobStatus = () => {
//   const [activeTab, setActiveTab] = useState("Running");
//   const [jobs, setJobs] = useState([]);

//   // Load initial jobs
//   useEffect(() => {
//     const loadJobs = async () => {
//       const jobData = await generateJobs(10);
//       setJobs(jobData);
//     };
//     loadJobs();
//   }, []);

//   // Auto-update progress every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setJobs((prevJobs) =>
//         prevJobs.map((job) => {
//           if (job.status === "Running" || job.status === "In Progress") {
//             let newCompletedData = Math.min(job.completedData + Math.floor(Math.random() * 20), job.totalData);
//             let newProgress = Math.floor((newCompletedData / job.totalData) * 100);
//             let newStatus = newProgress === 100 ? "Completed" : "In Progress";

//             return {
//               ...job,
//               completedData: newCompletedData,
//               progress: newProgress,
//               status: newStatus,
//               endTime: newProgress === 100 ? new Date().toISOString() : job.endTime,
//             };
//           }
//           return job;
//         })
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   const filteredJobs = jobs.filter((job) => job.status === activeTab);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-3xl font-bold text-gray-800">Job Status Dashboard</h1>
//       <p className="text-lg mt-2 text-gray-600">Total Jobs: {jobs.length}</p>

//       {/* Tabs */}
//       <div className="flex gap-4 mt-6">
//         {["Running", "In Progress", "Completed", "Failed"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-2 text-sm font-semibold rounded-md ${
//               activeTab === tab ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {tab} ({jobs.filter((job) => job.status === tab).length})
//           </button>
//         ))}
//       </div>

//       {/* Jobs Table */}
//       <div className="bg-white p-6 shadow-md rounded-lg mt-6">
//         <h2 className="text-xl font-semibold text-gray-700 mb-4">
//           {activeTab} Jobs ({filteredJobs.length})
//         </h2>

//         <div className="overflow-auto h-96">
//           <table className="w-full border-collapse border">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="p-3 text-left">ID</th>
//                 <th className="p-3 text-left">Job Name</th>
//                 <th className="p-3 text-left">Status</th>
//                 <th className="p-3 text-left">Progress</th>
//                 <th className="p-3 text-left">Data Transferred</th>
//                 <th className="p-3 text-left">Total Table Rows</th>
//                 <th className="p-3 text-left">Start Time</th>
//                 <th className="p-3 text-left">End Time</th>
//                 <th className="p-3 text-left">Duration</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredJobs.length > 0 ? (
//                 filteredJobs.map((job) => {
//                   const startTime = new Date(job.startTime);
//                   const endTime = job.endTime ? new Date(job.endTime) : null;
//                   const duration = endTime ? `${((endTime - startTime) / 1000).toFixed(2)}s` : "Running...";

//                   return (
//                     <tr key={job.id} className="border-b">
//                       <td className="p-3">{job.id}</td>
//                       <td className="p-3">{job.name}</td>
//                       <td className="p-3 flex items-center gap-2">
//                         {job.status === "Completed" && <CheckCircle size={20} className="text-green-500" />}
//                         {job.status === "Failed" && <XCircle size={20} className="text-red-500" />}
//                         {job.status === "Running" && <Loader size={20} className="text-yellow-500 animate-spin" />}
//                         {job.status === "In Progress" && <Circle size={20} className="text-blue-500" />}
//                         {job.status}
//                       </td>
//                       <td className="p-3">
//                         {job.status === "In Progress" || job.status === "Running" ? (
//                           <div className="relative w-40 h-4 bg-gray-300 rounded-md">
//                             <div
//                               className="absolute top-0 left-0 h-full bg-blue-500 rounded-md"
//                               style={{ width: `${job.progress}%` }}
//                             ></div>
//                             <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
//                               {job.progress}%
//                             </span>
//                           </div>
//                         ) : (
//                           `${job.progress}%`
//                         )}
//                       </td>
//                       <td className="p-3">{job.completedData} / {job.totalData}</td>
//                       <td className="p-3">{job.tableRows}</td>
//                       <td className="p-3">{startTime.toLocaleString()}</td>
//                       <td className="p-3">{endTime ? endTime.toLocaleString() : "--"}</td>
//                       <td className="p-3">{duration}</td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan="9" className="text-center p-3 text-gray-500">No {activeTab.toLowerCase()} jobs</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobStatus;

// import { useState, useEffect } from "react";
// import { CheckCircle, XCircle, Circle, Loader } from "lucide-react";

// const JobStatus = () => {
//   const [jobs, setJobs] = useState([]);

//   // Generate 100 random jobs with varying progress
//   useEffect(() => {
//     const generateJobs = () => {
//       const newJobs = Array.from({ length: 100 }, (_, i) => {
//         const totalRecords = Math.floor(Math.random() * 10_000_000) + 1_000_000;
//         const completedRecords = Math.floor(Math.random() * totalRecords);
//         const progress = Math.floor((completedRecords / totalRecords) * 100);
//         let status = "Running";

//         if (progress === 100) status = "Completed";
//         else if (progress > 0) status = "In Progress";
//         else if (Math.random() > 0.95) status = "Failed";

//         return {
//           id: i + 1,
//           name: `Job ${i + 1}`,
//           totalRecords,
//           completedRecords,
//           remainingRecords: totalRecords - completedRecords,
//           progress,
//           status,
//         };
//       });
//       setJobs(newJobs);
//     };

//     generateJobs();
//     const interval = setInterval(generateJobs, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-3xl font-bold text-gray-800">Job Status Dashboard</h1>

//       {/* Jobs Table */}
//       <div className="bg-white p-6 shadow-md rounded-lg mt-6">
//         <h2 className="text-xl font-semibold text-gray-700 mb-4">Jobs Overview</h2>

//         <div className="overflow-auto">
//           <table className="w-full border-collapse border">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="p-3 text-left">Job Name</th>
//                 <th className="p-3 text-left">Status</th>
//                 <th className="p-3 text-left">Total Rows</th>
//                 <th className="p-3 text-left">Completed</th>
//                 <th className="p-3 text-left">Remaining</th>
//                 <th className="p-3 text-left">Progress</th>
//               </tr>
//             </thead>
//             <tbody>
//               {jobs.map((job) => (
//                 <tr key={job.id} className="border-b">
//                   <td className="p-3">{job.name}</td>
//                   <td className="p-3 flex items-center gap-2">
//                     {job.status === "Completed" && (
//                       <CheckCircle size={20} className="text-green-500" />
//                     )}
//                     {job.status === "Failed" && (
//                       <XCircle size={20} className="text-red-500" />
//                     )}
//                     {job.status === "Running" && (
//                       <Loader size={20} className="text-yellow-500 animate-spin" />
//                     )}
//                     {job.status === "In Progress" && (
//                       <Circle size={20} className="text-blue-500" />
//                     )}
//                     {job.status}
//                   </td>
//                   <td className="p-3">{job.totalRecords.toLocaleString()}</td>
//                   <td className="p-3">{job.completedRecords.toLocaleString()}</td>
//                   <td className="p-3">{job.remainingRecords.toLocaleString()}</td>
//                   <td className="p-3">
//                     <div className="w-full bg-gray-300 rounded-full h-4">
//                       <div
//                         className="bg-blue-600 h-4 rounded-full"
//                         style={{ width: `${job.progress}%` }}
//                       ></div>
//                     </div>
//                     <span className="text-xs text-gray-600">{job.progress}%</span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobStatus;
// import { useState, useEffect } from "react";
// import { CheckCircle, XCircle, Circle, Loader } from "lucide-react";

// const JobStatus = () => {
//   const [jobs, setJobs] = useState([]);

//   // Generate 100 random jobs with varying progress, including failed records
//   useEffect(() => {
//     const generateJobs = () => {
//       const newJobs = Array.from({ length: 100 }, (_, i) => {
//         const totalRecords = Math.floor(Math.random() * 10_000_000) + 1_000_000;
//         const completedRecords = Math.floor(Math.random() * totalRecords);
//         const failedRecords = Math.floor(Math.random() * (totalRecords - completedRecords));
//         const progress = Math.floor((completedRecords / totalRecords) * 100);
//         let status = "Running";

//         if (progress === 100) status = "Completed";
//         else if (progress > 0) status = "In Progress";
//         else if (Math.random() > 0.95) status = "Failed";

//         return {
//           id: i + 1,
//           name: `Job ${i + 1}`,
//           totalRecords,
//           completedRecords,
//           failedRecords,
//           remainingRecords: totalRecords - completedRecords - failedRecords,
//           progress,
//           status,
//         };
//       });
//       setJobs(newJobs);
//     };

//     generateJobs();
//     const interval = setInterval(generateJobs, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h1 className="text-3xl font-bold text-gray-800">Job Status Dashboard</h1>

//       {/* Jobs Table */}
//       <div className="bg-white p-6 shadow-md rounded-lg mt-6">
//         <h2 className="text-xl font-semibold text-gray-700 mb-4">Jobs Overview</h2>

//         <div className="overflow-auto">
//           <table className="w-full border-collapse border">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="p-3 text-left">Job Name</th>
//                 <th className="p-3 text-left">Status</th>
//                 <th className="p-3 text-left">Total Rows</th>
//                 <th className="p-3 text-left">Completed</th>
//                 <th className="p-3 text-left">Failed</th>
//                 <th className="p-3 text-left">Remaining</th>
//                 <th className="p-3 text-left">Progress</th>
//               </tr>
//             </thead>
//             <tbody>
//               {jobs.map((job) => (
//                 <tr key={job.id} className="border-b">
//                   <td className="p-3">{job.name}</td>
//                   <td className="p-3 flex items-center gap-2">
//                     {job.status === "Completed" && (
//                       <CheckCircle size={20} className="text-green-500" />
//                     )}
//                     {job.status === "Failed" && (
//                       <XCircle size={20} className="text-red-500" />
//                     )}
//                     {job.status === "Running" && (
//                       <Loader size={20} className="text-yellow-500 animate-spin" />
//                     )}
//                     {job.status === "In Progress" && (
//                       <Circle size={20} className="text-blue-500" />
//                     )}
//                     {job.status}
//                   </td>
//                   <td className="p-3">{job.totalRecords.toLocaleString()}</td>
//                   <td className="p-3">{job.completedRecords.toLocaleString()}</td>
//                   <td className="p-3">{job.failedRecords.toLocaleString()}</td>
//                   <td className="p-3">{job.remainingRecords.toLocaleString()}</td>
//                   <td className="p-3">
//                     <div className="w-full bg-gray-300 rounded-full h-4">
//                       <div
//                         className="bg-blue-600 h-4 rounded-full"
//                         style={{ width: `${job.progress}%` }}
//                       ></div>
//                     </div>
//                     <span className="text-xs text-gray-600">{job.progress}%</span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobStatus;

