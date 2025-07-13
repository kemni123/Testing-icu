"use client";

import React from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Legend, CartesianGrid
} from "recharts";

// Refined vibrant pastel colors
const COLORS = [
  "#D0BCFF", // lavender
  "#B5F2EA", // mint
  "#B6D7FF", // baby blue
  "#FFD6E8", // light pink
  "#D7FFD9", // pale green
  "#FFFACD", // lemon
  "#F2C6DE", // light rose
  "#CDEBFF", // soft sky
];

interface Patient {
  RecordID: string;
  ICUType: string;
  Age?: number;
  Gender?: string;
  heartRate?: number;
}

export default function ICUType({ data }: { data?: Patient[] }) {
  if (!Array.isArray(data) || data.length === 0) {
    return <p className="text-sm text-center text-gray-500 italic">No patient data available.</p>;
  }

  const grouped = groupByICU(data);
  const totalPatients = data.length;

  const chartData = Object.entries(grouped).map(([icuType, patients]) => {
    const count = patients.length;
    const avgHR = parseFloat(
      (
        patients.reduce((sum, p) => sum + (p.heartRate || 0), 0) /
        (patients.filter(p => typeof p.heartRate === "number").length || 1)
      ).toFixed(1)
    );

    return {
      name: `ICU ${icuType}`,
      icuType,
      value: parseFloat(((count / totalPatients) * 100).toFixed(1)), // used for donut % display
      count,
      avgHR
    };
  });

  // ✅ Tooltip component for donut chart
  const DonutTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;

    const { name, count, value } = payload[0].payload;

    return (
      <div className="bg-white p-3 rounded-md shadow border border-gray-200 text-sm">
        <p className="font-semibold text-gray-800">{name}</p>
        <p>Count: {count}</p>
        <p>Distribution: {value}%</p>
      </div>
    );
  };

  return (
    <div className="space-y-12">
      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Donut Chart */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">ICU Distribution (%)</h3>
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value" // represents percentage
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                {chartData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
              <Legend verticalAlign="bottom" iconType="diamond" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">Patients per ICU Type</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" name="Patient Count">
                {chartData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Matrix Table */}
      <div className="space-y-10">
        {Object.entries(grouped).map(([icuType, patients], idx) => (
          <div key={icuType}>
            <h4 className="text-lg font-semibold text-blue-700 mb-2">
              ICU Type {icuType} — <span className="text-gray-600">Total: {patients.length}</span>
            </h4>
            <div className="overflow-auto rounded-lg shadow border border-gray-200">
              <table className="min-w-full text-sm text-gray-800 bg-white">
                <thead style={{ backgroundColor: COLORS[idx % COLORS.length] }}>
                  <tr className="text-left font-semibold text-sm text-gray-800">
                    <th className="py-2 px-4">Patient ID</th>
                    <th className="py-2 px-4">Age</th>
                    <th className="py-2 px-4">Gender</th>
                    <th className="py-2 px-4">Heart Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((p, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-2 px-4 font-mono">{p.RecordID}</td>
                      <td className="py-2 px-4">{p.Age ?? "-"}</td>
                      <td className="py-2 px-4">
                        {p.Gender === "0" ? "Female" : p.Gender === "1" ? "Male" : "-"}
                      </td>
                      <td className="py-2 px-4">
                        {typeof p.heartRate === "number" ? p.heartRate : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Helper to group data by ICUType
function groupByICU(data: Patient[]): Record<string, Patient[]> {
  const result: Record<string, Patient[]> = {};
  data.forEach((patient) => {
    const type = patient.ICUType || "Unknown";
    if (!result[type]) result[type] = [];
    result[type].push(patient);
  });
  return result;
}
