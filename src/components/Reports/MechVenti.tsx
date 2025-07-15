//C:\Users\Akanksha\Desktop\research_internship\code\icu_mortality_prediction\src\components\Reports\MechVenti.tsx
"use client";
import React, { useState } from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Legend, CartesianGrid
} from "recharts";

const COLORS = ["#B6D7FF", "#FFD6E8"];

interface Patient {
  RecordID: string;
  ICUType: string;
  Age?: number;
  Gender?: string;
  heartRate?: number;
  mechanicalVentilation?: boolean;
}

interface Props {
  data?: {
    ventilated: Patient[];
    nonVentilated: Patient[];
  };
}

export default function MechVenti({ data }: Props) {
  const [selected, setSelected] = useState<"ventilated" | "nonVentilated" | "">("");

  if (!data || (!data.ventilated?.length && !data.nonVentilated?.length)) {
    return <p className="text-sm text-center text-gray-500 italic">No patient data available.</p>;
  }

  const total = data.ventilated.length + data.nonVentilated.length;

  const chartData = [
    { name: "On Ventilator", value: data.ventilated.length },
    { name: "Not on Ventilator", value: data.nonVentilated.length }
  ];

  const DonutTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;
    const { name, value } = payload[0].payload;
    return (
      <div className="bg-white p-3 rounded-md shadow border border-gray-200 text-sm">
        <p className="font-semibold text-gray-800">{name}</p>
        <p>Count: {value}</p>
        <p>Distribution: {((value / total) * 100).toFixed(1)}%</p>
      </div>
    );
  };

  const selectedPatients =
    selected === "ventilated" ? data.ventilated : selected === "nonVentilated" ? data.nonVentilated : [];

  return (
    <div className="space-y-12">
      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Donut Chart */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
          <h3 className="text-xl font-semibold text-blue-800 mb-6 text-center">
            Mechanical Ventilation Distribution
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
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
          <h3 className="text-xl font-semibold text-blue-800 mb-6 text-center">
            Count of Ventilated vs Non-Ventilated Patients
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Patient Count">
                {chartData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dropdown */}
      <div className="max-w-sm mx-auto">
        <label className="block mb-2 text-m font-semibold text-blue-800">Select Patient Group:</label>
        <select
          className="w-full p-2 border rounded-md shadow-sm text-m text-blue-700"
          value={selected}
          onChange={(e) => setSelected(e.target.value as "ventilated" | "nonVentilated" | "")}
        >
          <option value="">-- Select Group --</option>
          <option value="ventilated">On Mechanical Ventilation</option>
          <option value="nonVentilated">Not on Mechanical Ventilation</option>
        </select>
      </div>

      {/* Matrix Table */}
      {selected && (
        <div className="max-w-4xl mx-auto">
          <h4 className="text-lg font-semibold text-blue-700 mb-2">
            {selected === "ventilated" ? "On Ventilator" : "Not on Ventilator"} —{" "}
            <span className="text-gray-600">Total: {selectedPatients.length}</span>
          </h4>
          <div className="overflow-auto rounded-lg shadow border border-gray-200">
            <table className="min-w-full text-sm text-gray-800 bg-white">
              <thead style={{ backgroundColor: selected === "ventilated" ? COLORS[0] : COLORS[1] }}>
                <tr className="text-left font-semibold text-sm text-gray-800">
                  <th className="py-2 px-4">Patient ID</th>
                  <th className="py-2 px-4">Age</th>
                  <th className="py-2 px-4">Gender</th>
                  <th className="py-2 px-4">Heart Rate</th>
                </tr>
              </thead>
              <tbody>
                {selectedPatients.map((p, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="py-2 px-4 font-mono">{p.RecordID}</td>
                    <td className="py-2 px-4">{p.Age ?? "-"}</td>
                    <td className="py-2 px-4">{p.Gender === "0" ? "Female" : p.Gender === "1" ? "Male" : "-"}</td>
                    <td className="py-2 px-4">{typeof p.heartRate === "number" ? p.heartRate : "-"}</td>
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
