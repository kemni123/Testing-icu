// "use client";
// import React, { useState } from "react";
// import Link from "next/link";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import { useRouter } from "next/navigation";
// import { diseases, data } from "@/data/homedata";
// import Matrix from "@/components/Matrix/Matrix";
// import jasdata from "@/data/disease.json";

// // Colors
// const PASTEL_COLORS = ["#A5D8FF", "#FFC9DE", "#D3F8E2", "#FFF3B0", "#E0BBE4"];
// const DISEASE_PASTEL_COLORS: Record<string, string> = {
//   "Heart Disease": "#FF6B6B",
//   "Blood Pressure": "#A29BFE",
//   "Lung Disease": "#4D96FF",
//   "Kidney Disease": "#6BCB77",
//   "Brain Disease": "#FFD93D",
// };

// // Custom Tooltip
// const CustomTooltip = ({ active, payload, total }: any) => {
//   if (active && payload && payload.length > 0) {
//     const { name, value } = payload[0].payload;
//     const percent = ((value / total) * 100).toFixed(1);

//     return (
//       <div className="bg-white border border-gray-300 shadow-lg rounded-md px-4 py-2 text-sm text-gray-800">
//         <div className="font-semibold text-gray-700">{name}</div>
//         <div>
//           <span className="text-blue-600 font-medium">{percent}%</span> of
//           total
//         </div>
//       </div>
//     );
//   }
//   return null;
// };

// const total = data.reduce((sum, entry) => sum + entry.value, 0);

// const Dashboard = () => {
//   const router = useRouter();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const handleDonutClick = (data: any, index: number) => {
//     if (index !== undefined && diseases[index]) {
//       router.push(`/dashboard/${diseases[index].path}`);
//     }
//   };

//   return (
//     <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <aside className="bg-white shadow-md lg:w-64 w-full lg:h-screen sticky top-0 z-20">
//         <div className="p-6 flex items-center justify-between lg:block">
//           <h2 className="text-2xl font-bold text-blue-600">Diseases</h2>
//           <button
//             className="lg:hidden text-blue-600"
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//           >
//             ☰
//           </button>
//         </div>
//         <ul
//           className={`space-y-3 px-6 pb-6 transition-all duration-300 ease-in-out ${
//             sidebarOpen ? "block" : "hidden lg:block"
//           }`}
//         >
//           {diseases.map((item, idx) => (
//             <li
//               key={idx}
//               className="text-gray-700 p-2 rounded-lg transition hover:bg-blue-100 hover:text-blue-700"
//             >
//               <Link href={`/dashboard/${item.path}`}>{item.label}</Link>
//             </li>
//           ))}
//         </ul>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 px-4 sm:px-6 md:px-10 py-8 space-y-10">
//         <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 text-center sm:text-left">
//           Disease Dashboard
//         </h1>

//         {/* Donut & Pie Charts */}
//         <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
//           {/* Donut Chart */}
//           <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 hover:shadow-lg transition">
//             <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
//               Donut Chart
//             </h2>
//             <ResponsiveContainer width="100%" height={250}>
//               <PieChart>
//                 <Pie
//                   data={data}
//                   cx="50%"
//                   cy="50%"
//                   innerRadius={60}
//                   outerRadius={90}
//                   paddingAngle={4}
//                   dataKey="value"
//                   nameKey="name"
//                   onClick={(_, index) => handleDonutClick(_, index)}
//                   cursor="pointer"
//                 >
//                   {data.map((_, index) => (
//                     <Cell
//                       key={`donut-${index}`}
//                       fill={PASTEL_COLORS[index % PASTEL_COLORS.length]}
//                     />
//                   ))}
//                 </Pie>
//                 <Tooltip
//                   formatter={(value: number, name: string) => {
//                     const percent = ((value / total) * 100).toFixed(1);
//                     return [`${percent}%`, name];
//                   }}
//                 />
//                 <Legend verticalAlign="bottom" iconType="circle" />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>

//           {/* Pie Chart */}
//           <div className="bg-white rounded-2xl shadow-md p-4 md:p-6 hover:shadow-lg transition">
//             <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
//               Pie Chart
//             </h2>
//             <ResponsiveContainer width="100%" height={250}>
//               <PieChart>
//                 <Pie
//                   data={data}
//                   cx="50%"
//                   cy="50%"
//                   outerRadius={90}
//                   dataKey="value"
//                   nameKey="name"
//                 >
//                   {data.map((entry, index) => (
//                     <Cell
//                       key={`pie-${index}`}
//                       fill={DISEASE_PASTEL_COLORS[entry.name] || "#ccc"}
//                     />
//                   ))}
//                 </Pie>
//                 <Tooltip content={<CustomTooltip total={total} />} />
//                 <Legend verticalAlign="bottom" iconType="circle" />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <Matrix onclicl />
//       </main>
//     </div>
//   );
// };

// export default Dashboard;

// src/app/dashboard/page.tsx
import DashboardClient from "@/components/DashboardClient/DashboardClient";
import { loadAllPatients } from "@/lib/loadPatients";

export default function DashboardPage() {
  const patients = loadAllPatients(); // This runs only on the server
  return <DashboardClient classified={patients} />;
}
