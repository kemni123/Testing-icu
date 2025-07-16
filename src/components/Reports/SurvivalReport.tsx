// "use client";

// import React, { useState } from "react";
// import {
//   PieChart, Pie, Cell,
//   BarChart, Bar, XAxis, YAxis,
//   Tooltip, ResponsiveContainer, Legend, CartesianGrid
// } from "recharts";

// const COLORS = [
//   "#D0BCFF", "#B5F2EA", "#B6D7FF", "#FFD6E8",
//   "#D7FFD9", "#FFFACD", "#F2C6DE", "#CDEBFF",
// ];

// interface Outcome {
//   RecordID: number;
//   "SAPS-I": number;
//   SOFA: number;
//   Length_of_stay: number;
//   Survival: number;
//   "In-hospital_death": number;
// }

// export default function SurvivalReport({ data }: { data: Outcome[] }) {
//   const [statusFilter, setStatusFilter] = useState<string>("");

//   if (!Array.isArray(data) || data.length === 0) {
//     return <p className="text-sm text-center text-gray-500 italic">No survival data available.</p>;
//   }

//   const filtered = data.filter(p => p.Survival >= 0);
//   const statusGroups = {
//     Survived: filtered.filter(p => p["In-hospital_death"] === 0),
//     Died: filtered.filter(p => p["In-hospital_death"] === 1),
//     Unknown: data.filter(p => p.Survival < 0),
//   };

//   const pieData = Object.entries(statusGroups).map(([key, val]) => ({
//     name: key,
//     value: val.length,
//   }));

//   const barData = [
//     { range: "0-30", count: filtered.filter(p => p.Survival <= 30).length },
//     { range: "31-180", count: filtered.filter(p => p.Survival > 30 && p.Survival <= 180).length },
//     { range: "181-365", count: filtered.filter(p => p.Survival > 180 && p.Survival <= 365).length },
//     { range: "365+", count: filtered.filter(p => p.Survival > 365).length },
//   ];

//   const selectedList = statusFilter ? statusGroups[statusFilter as keyof typeof statusGroups] : [];

//   return (
//     <div className="space-y-12">
//       {/* Pie & Bar Chart */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         <div className="bg-white p-6 rounded-2xl shadow border">
//           <h3 className="text-xl font-semibold text-blue-800 mb-6">Survival Status (%)</h3>
//           <ResponsiveContainer width="100%" height={250}>
//             <PieChart>
//               <Pie
//                 data={pieData}
//                 dataKey="value"
//                 nameKey="name"
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={60}
//                 outerRadius={90}
//               >
//                 {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
//               </Pie>
//               <Tooltip />
//               <Legend verticalAlign="bottom" />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//        <div className="bg-white p-6 rounded-2xl shadow border">
//   <h3 className="text-xl font-semibold text-blue-800 mb-6">Survival Duration Ranges</h3>
// <ResponsiveContainer width="100%" height={300}>
//   <BarChart 
//     data={barData} 
//     margin={{ top: 10, right: 30, left: 60, bottom: 40 }}  // Increased left margin
//   >
//     <CartesianGrid strokeDasharray="3 3" />
//     <XAxis 
//       dataKey="range" 
//       tick={{ fontSize: 12 }}
//       label={{ 
//         value: "Survival Duration (days)", 
//         position: "bottom", 
//         offset: 20, 
//         fontSize: 14 
//       }} 
//     />
//     <YAxis 
//       tick={{ fontSize: 12 }}
    
//     />
//     <Tooltip
//       formatter={(value) => [`${value} patients`, "Count"]}
//       labelFormatter={(label) => `Range: ${label}`}
//     />
//     <Legend verticalAlign="top" height={36} />
//     <Bar dataKey="count" name="Patient Count">
//       {barData.map((_, i) => (
//         <Cell key={i} fill={COLORS[i % COLORS.length]} />
//       ))}
//     </Bar>
//   </BarChart>
// </ResponsiveContainer>
// </div>

//       </div>

//       {/* Dropdown */}
//       <div className="max-w-sm">
//         <label className="block mb-2 text-m font-semibold text-blue-800">Select Survival Status:</label>
//         <select
//           className="w-full p-2 border rounded-md shadow-sm text-blue-700"
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//         >
//           <option value="">-- All Patients --</option>
//           {Object.keys(statusGroups).map((status, i) => (
//             <option key={i} value={status}>{status}</option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       {statusFilter && (
//         <div>
//           <h4 className="text-lg font-semibold text-blue-700 mb-2">
//             {statusFilter} — <span className="text-gray-600">Total: {selectedList.length}</span>
//           </h4>
//           <div className="overflow-auto rounded-lg shadow border border-gray-200">
//             <table className="min-w-full text-sm text-gray-800 bg-white">
//               <thead className="bg-blue-100">
//                 <tr className="text-left font-semibold">
//                   <th className="py-2 px-4">Record ID</th>
//                   <th className="py-2 px-4">SAPS-I</th>
//                   <th className="py-2 px-4">SOFA</th>
//                   <th className="py-2 px-4">LOS</th>
//                   <th className="py-2 px-4">Survival (days)</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {selectedList.map((p, i) => (
//                   <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
//                     <td className="py-2 px-4">{p.RecordID}</td>
//                     <td className="py-2 px-4">{p["SAPS-I"]}</td>
//                     <td className="py-2 px-4">{p.SOFA}</td>
//                     <td className="py-2 px-4">{p.Length_of_stay}</td>
//                     <td className="py-2 px-4">{p.Survival < 0 ? "Unknown" : p.Survival}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import React, { useState } from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Legend, CartesianGrid
} from "recharts";

const COLORS = [
  "#D0BCFF", "#B5F2EA", "#B6D7FF", "#FFD6E8",
  "#D7FFD9", "#FFFACD", "#F2C6DE", "#CDEBFF",
];

interface Outcome {
  RecordID: number;
  "SAPS-I": number;
  SOFA: number;
  Length_of_stay: number;
  Survival: number;
  "In-hospital_death": number;
}

export default function SurvivalReport({ data }: { data: Outcome[] }) {
  const [statusFilter, setStatusFilter] = useState<string>("");

  if (!Array.isArray(data) || data.length === 0) {
    return <p className="text-sm text-center text-gray-500 italic">No survival data available.</p>;
  }

  const filtered = data.filter(p => p.Survival >= 0);
  const statusGroups = {
    Survived: filtered.filter(p => p["In-hospital_death"] === 0),
    Died: filtered.filter(p => p["In-hospital_death"] === 1),
    Unknown: data.filter(p => p.Survival < 0),
  };

  const pieData = Object.entries(statusGroups).map(([key, val]) => ({
    name: key,
    value: val.length,
  }));

  const barData = [
    { range: "0-30", count: filtered.filter(p => p.Survival <= 30).length },
    { range: "31-180", count: filtered.filter(p => p.Survival > 30 && p.Survival <= 180).length },
    { range: "181-365", count: filtered.filter(p => p.Survival > 180 && p.Survival <= 365).length },
    { range: "365+", count: filtered.filter(p => p.Survival > 365).length },
  ];

  const deathVsSurvival = [
    { name: "Died in Hospital", value: data.filter(p => p["In-hospital_death"] === 1).length },
    { name: "Survived", value: data.filter(p => p["In-hospital_death"] === 0).length },
  ];

  const groupedBarData = ["0-5", "6-10", "11-20", "20+"].map(range => {
    let min = 0, max = 0;
    if (range === "0-5") [min, max] = [0, 5];
    if (range === "6-10") [min, max] = [6, 10];
    if (range === "11-20") [min, max] = [11, 20];
    if (range === "20+") [min, max] = [21, Infinity];
    const group = data.filter(p => p.Length_of_stay >= min && p.Length_of_stay <= max);
    return {
      range,
      Survived: group.filter(p => p["In-hospital_death"] === 0).length,
      Died: group.filter(p => p["In-hospital_death"] === 1).length,
    };
  });

  const inHospitalDeath = data.filter(p => p["In-hospital_death"] === 1).length;
  const diedOutside = data.filter(p => p["In-hospital_death"] === 0 && p.Survival > 0 && p.Survival <= 365).length;
  const longTermSurvival = data.filter(p => p["In-hospital_death"] === 0 && p.Survival > 365).length;

  const selectedList = statusFilter ? statusGroups[statusFilter as keyof typeof statusGroups] : [];

  return (
    <div className="space-y-12">
      {/* Grid: 2x2 Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 1. Survival Status Pie */}
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">Survival Status (%)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 2. Survival Duration Bar */}
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">Survival Duration Ranges</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData} margin={{ top: 10, right: 30, left: 60, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" label={{ value: "Survival Duration (days)", position: "bottom", offset: 20 }} />
              <YAxis />
              <Tooltip />
              {/* <Legend /> */}
              <Bar dataKey="count" name="Patient Count">
                {barData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 3. In-Hospital Death vs Survival Pie */}
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">In-Hospital Death vs Survival</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={deathVsSurvival} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90}>
                {deathVsSurvival.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 4. Grouped Bar by Length of Stay */}
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">Survival Status by Length of Stay</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={groupedBarData} margin={{ top: 10, right: 30, left: 60, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" label={{ value: "Length of Stay (days)", position: "bottom", offset: 20 }} />
              <YAxis />
              <Tooltip />
              {/* <Legend  className="mt-5"/> */}
              <Bar dataKey="Survived" fill="#6BCB77" />
              <Bar dataKey="Died" fill="#FF6B6B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Matrix of Deaths */}
      <div className="bg-white p-6 rounded-2xl shadow border max-w-md">
        <h3 className="text-xl font-semibold text-blue-800 mb-4">Mortality Matrix</h3>
        <table className="w-full text-sm border border-gray-200">
          <thead className="bg-blue-100">
            <tr>
              <th className="py-2 px-4">Category</th>
              <th className="py-2 px-4">Count</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-gray-50">
              <td className="py-2 px-4">Died in Hospital</td>
              <td className="py-2 px-4">{inHospitalDeath}</td>
            </tr>
            <tr className="bg-white">
              <td className="py-2 px-4">Died Post-Discharge (≤ 1 year)</td>
              <td className="py-2 px-4">{diedOutside}</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="py-2 px-4">Long-Term Survivors ( &gt; 1 year)</td>
              <td className="py-2 px-4">{longTermSurvival}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Dropdown Filter & Table */}
     {/* Filter Dropdown */}
<div className="max-w-sm">
  <label className="block mb-2 text-m font-semibold text-blue-800">
    Select Survival Status:
  </label>
  <select
    className="w-full p-2 border rounded-md shadow-sm text-blue-700"
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="">-- All Patients --</option>
    {Object.keys(statusGroups).map((status, i) => (
      <option key={i} value={status}>{status}</option>
    ))}
  </select>
</div>

{/* Filtered Table and Death Matrix */}
{statusFilter && (
  <div className="space-y-6">
    <h4 className="text-lg font-semibold text-blue-700">
      {statusFilter} — <span className="text-gray-600">Total: {selectedList.length}</span>
    </h4>
    {/* Filtered Patient Table */}
    <div className="overflow-auto rounded-lg shadow border border-gray-200">
      <table className="min-w-full text-sm text-gray-800 bg-white">
        <thead className="bg-blue-100">
          <tr className="text-left font-semibold">
            <th className="py-2 px-4">Record ID</th>
            <th className="py-2 px-4">SAPS-I</th>
            <th className="py-2 px-4">SOFA</th>
            <th className="py-2 px-4">LOS</th>
            <th className="py-2 px-4">Survival (days)</th>
          </tr>
        </thead>
        <tbody>
          {selectedList.map((p, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
              <td className="py-2 px-4">{p.RecordID}</td>
              <td className="py-2 px-4">{p["SAPS-I"]}</td>
              <td className="py-2 px-4">{p.SOFA}</td>
              <td className="py-2 px-4">{p.Length_of_stay}</td>
              <td className="py-2 px-4">{p.Survival < 0 ? "Unknown" : p.Survival}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}

    </div>
  );
}
