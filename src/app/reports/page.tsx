// "use client";

// import React, { useEffect, useState } from "react";
// import dynamic from "next/dynamic";

// // Lazy load to avoid SSR mismatch
// const ICUType = dynamic(() => import("@/components/Reports/ICUType"), { ssr: false });

// const REPORTS = [
//   { id: "icu", label: "ICU Type Report" }
// ];

// export default function ReportsPage() {
//   const [selectedReport, setSelectedReport] = useState("icu");
//   const [patientData, setPatientData] = useState<any[]>([]);

//   useEffect(() => {
//     const loadData = async () => {
//       const res = await fetch("/api/reports/icu-data");
//       const data = await res.json();
//       setPatientData(data);
//     };
//     loadData();
//   }, []);

//   return (
//     <div className="min-h-screen flex bg-gray-50">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white border-r p-6">
//         <h2 className="text-xl font-bold text-blue-600 mb-4">Reports</h2>
//         <ul className="space-y-2">
//           {REPORTS.map(report => (
//             <li
//               key={report.id}
//               className={`cursor-pointer p-2 rounded-md hover:bg-blue-100 ${
//                 selectedReport === report.id ? "bg-blue-200 font-semibold" : ""
//               }`}
//               onClick={() => setSelectedReport(report.id)}
//             >
//               {report.label}
//             </li>
//           ))}
//         </ul>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 space-y-10 overflow-auto">
//         <h1 className="text-2xl font-bold text-gray-800">
//           {REPORTS.find(r => r.id === selectedReport)?.label}
//         </h1>

//         {selectedReport === "icu" && <ICUType data={patientData} />}
//       </main>
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ICUType = dynamic(() => import("@/components/Reports/ICUType"), { ssr: false });

const REPORTS = [
  { id: "icu", label: "ICU Type Report" }
];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [patientData, setPatientData] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const res = await fetch("/api/reports/icu-data");
      const data = await res.json();
      setPatientData(data);
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6">
        <h2 className="text-xl font-bold text-blue-600 mb-4">Reports</h2>
        <ul className="space-y-2">
          {REPORTS.map(report => (
            <li
              key={report.id}
              className={`cursor-pointer p-2 rounded-md hover:bg-blue-100 ${
                selectedReport === report.id ? "bg-blue-200 font-semibold" : ""
              }`}
              onClick={() => setSelectedReport(report.id)}
            >
              {report.label}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 space-y-10 overflow-auto">
        {selectedReport === "icu" && (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">ICU Type Report</h1>
            <ICUType data={patientData} />
          </>
        )}
        {!selectedReport && (
          <div className="text-gray-500 text-center text-lg italic pt-10">
            Select a report from the sidebar to view data.
          </div>
        )}
      </main>
    </div>
  );
}
