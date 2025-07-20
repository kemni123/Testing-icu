"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

type PatientData = {
  id: string;
  parameters: { [param: string]: number };
};

export default function ComparisonPatientReport() {
  const [data, setData] = useState<PatientData[]>([]);
  const [search, setSearch] = useState("");
  const [patientA, setPatientA] = useState<string | null>(null);
  const [patientB, setPatientB] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/reports/patient-individual")
      .then((res) => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  const filtered = data.filter((item) =>
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  const patientAData = data.find((p) => p.id === patientA);
  const patientBData = data.find((p) => p.id === patientB);

  
  const mergedParams = Array.from(
    new Set([
      ...Object.keys(patientAData?.parameters || {}),
      ...Object.keys(patientBData?.parameters || {}),
    ])
  );

  const chartData = mergedParams.map((param) => ({
    parameter: param,
    [patientAData?.id || "Patient A"]: patientAData?.parameters[param] || 0,
    [patientBData?.id || "Patient B"]: patientBData?.parameters[param] || 0,
  }));

  return (
    <div className="flex h-full bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 p-4 bg-white border-r overflow-auto">
        <h2 className="text-lg font-semibold text-blue-700 mb-4">
          Select Patients
        </h2>
        <input
          type="text"
          placeholder="Search ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 mb-4 border rounded-md text-sm"
        />
        <div className="space-y-2 text-sm">
          {filtered.map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <span>{item.id}</span>
              <div className="space-x-1">
                <button
                  onClick={() => setPatientA(item.id)}
                  className={`px-2 py-0.5 text-xs rounded ${
                    patientA === item.id ? "bg-green-400" : "bg-green-100"
                  }`}
                >
                  A
                </button>
                <button
                  onClick={() => setPatientB(item.id)}
                  className={`px-2 py-0.5 text-xs rounded ${
                    patientB === item.id ? "bg-purple-400" : "bg-purple-100"
                  }`}
                >
                  B
                </button>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Charts */}
      <main className="flex-1 p-6 space-y-10">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Vital Comparison Between Patients
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-md font-medium text-green-700 mb-2">
              Patient A: {patientA || "Not selected"}
            </h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="parameter" angle={-25} textAnchor="end" height={80} interval={0} />
                <YAxis />
                <Tooltip />
                <Bar dataKey={patientAData?.id || "Patient A"} fill="#86EFAC" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h4 className="text-md font-medium text-purple-700 mb-2">
              Patient B: {patientB || "Not selected"}
            </h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="parameter" angle={-25} textAnchor="end" height={80} interval={0} />
                <YAxis />
                <Tooltip />
                <Bar dataKey={patientBData?.id || "Patient B"} fill="#C4B5FD" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart */}
        <div>
          <h4 className="text-md font-medium text-blue-700 mb-2">
            Line Chart Comparison
          </h4>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="parameter" angle={-25} textAnchor="end" interval={0} height={80} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey={patientAData?.id || "Patient A"}
                stroke="#34D399"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey={patientBData?.id || "Patient B"}
                stroke="#8B5CF6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}



// "use client";

// import React, { useEffect, useState } from "react";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// type PatientData = {
//   id: string;
//   parameters: Record<string, number>;
// };

// export default function ComparisonPatientReport() {
//   const [data, setData] = useState<PatientData[]>([]);
//   const [idA, setIdA] = useState<string>("");
//   const [idB, setIdB] = useState<string>("");

//   useEffect(() => {
//     fetch("/api/reports/patient-individual")
//       .then((res) => res.json())
//       .then(setData)
//       .catch(console.error);
//   }, []);

//   const patientA = data.find((p) => p.id === idA);
//   const patientB = data.find((p) => p.id === idB);

//   const mergedVitals: string[] = Array.from(
//     new Set([
//       ...(patientA ? Object.keys(patientA.parameters) : []),
//       ...(patientB ? Object.keys(patientB.parameters) : []),
//     ])
//   );

//   const lineChartData = mergedVitals.map((param) => ({
//     parameter: param,
//     A: patientA?.parameters[param] ?? 0,
//     B: patientB?.parameters[param] ?? 0,
//   }));

//   const barChartDataA = patientA
//     ? Object.entries(patientA.parameters).map(([param, value]) => ({
//         parameter: param,
//         value,
//       }))
//     : [];

//   const barChartDataB = patientB
//     ? Object.entries(patientB.parameters).map(([param, value]) => ({
//         parameter: param,
//         value,
//       }))
//     : [];

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold text-gray-800 mb-4">Compare Two Patients</h2>

//       <div className="flex flex-wrap gap-4 mb-6">
//         <div className="flex-1 min-w-[200px]">
//           <label className="text-sm font-semibold text-gray-600">Select Patient A</label>
//           <input
//             type="text"
//             placeholder="Enter ID for Patient A"
//             value={idA}
//             onChange={(e) => setIdA(e.target.value)}
//             className="w-full px-3 py-2 mt-1 border rounded"
//           />
//         </div>
//         <div className="flex-1 min-w-[200px]">
//           <label className="text-sm font-semibold text-gray-600">Select Patient B</label>
//           <input
//             type="text"
//             placeholder="Enter ID for Patient B"
//             value={idB}
//             onChange={(e) => setIdB(e.target.value)}
//             className="w-full px-3 py-2 mt-1 border rounded"
//           />
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
//         <div>
//           <h3 className="font-semibold text-gray-700 mb-2">Patient A - {idA}</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={barChartDataA}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="parameter" angle={-25} textAnchor="end" interval={0} height={80} />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="value" fill="#88ccf2" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//         <div>
//           <h3 className="font-semibold text-gray-700 mb-2">Patient B - {idB}</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={barChartDataB}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="parameter" angle={-25} textAnchor="end" interval={0} height={80} />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="value" fill="#ffa07a" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div>
//         <h3 className="font-semibold text-gray-700 mb-2 text-center">Line Chart Comparison</h3>
//         <ResponsiveContainer width="100%" height={400}>
//           <LineChart data={lineChartData}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="parameter" angle={-25} textAnchor="end" interval={0} height={80} />
//             <YAxis />
//             <Tooltip />
//             <Line type="monotone" dataKey="A" stroke="#1f77b4" name="Patient A" />
//             <Line type="monotone" dataKey="B" stroke="#ff7f0e" name="Patient B" />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }
