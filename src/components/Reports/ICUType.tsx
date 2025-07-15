"use client";

import React, { useState } from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Legend, CartesianGrid
} from "recharts";

// Refined vibrant pastel colors
const COLORS = [
  "#D0BCFF", "#B5F2EA", "#B6D7FF", "#FFD6E8",
  "#D7FFD9", "#FFFACD", "#F2C6DE", "#CDEBFF",
];

interface Patient {
  RecordID: string;
  ICUType: string;
  Age?: number;
  Gender?: string;
  heartRate?: number;
}

export default function ICUType({ data }: { data?: Patient[] }) {
  const [selectedICU, setSelectedICU] = useState<string | null>(null);

  if (!Array.isArray(data) || data.length === 0) {
    return <p className="text-sm text-center text-gray-500 italic">No patient data available.</p>;
  }

  const grouped = groupByICU(data);
  const icuTypes = Object.keys(grouped);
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
      value: parseFloat(((count / totalPatients) * 100).toFixed(1)),
      count,
      avgHR
    };
  });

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
                dataKey="value"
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

      {/* ICU Type Dropdown */}
      <div className="max-w-sm">
        <label className="block mb-2 text-m font-semibold text-blue-800">Select ICU Type:</label>
        <select
          className="w-full p-2 border rounded-md shadow-sm text-m text-blue-700"
          value={selectedICU || ""}
          onChange={(e) => setSelectedICU(e.target.value)}
        >
          <option value="">-- Select ICU Type --</option>
          {icuTypes.map((type, idx) => (
            <option key={idx} value={type}>
              ICU Type {type}
            </option>
          ))}
        </select>
      </div>

      {/* Selected ICU Matrix Table */}
      {selectedICU && grouped[selectedICU] && (
        <div>
          <h4 className="text-lg font-semibold text-blue-700 mb-2">
            ICU Type {selectedICU} — <span className="text-gray-600">Total: {grouped[selectedICU].length}</span>
          </h4>
          <div className="overflow-auto rounded-lg shadow border border-gray-200">
            <table className="min-w-full text-sm text-gray-800 bg-white">
              <thead style={{ backgroundColor: COLORS[icuTypes.indexOf(selectedICU) % COLORS.length] }}>
                <tr className="text-left font-semibold text-sm text-gray-800">
                  <th className="py-2 px-4">Patient ID</th>
                  <th className="py-2 px-4">Age</th>
                  <th className="py-2 px-4">Gender</th>
                  <th className="py-2 px-4">Heart Rate</th>
                </tr>
              </thead>
              <tbody>
                {grouped[selectedICU].map((p, i) => (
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
      )}
    </div>
  );
}

function groupByICU(data: Patient[]): Record<string, Patient[]> {
  const result: Record<string, Patient[]> = {};
  data.forEach((patient) => {
    const type = patient.ICUType || "Unknown";
    if (!result[type]) result[type] = [];
    result[type].push(patient);
  });
  return result;
}
