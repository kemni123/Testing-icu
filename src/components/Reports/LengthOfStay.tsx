"use client";

import React, { useState } from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from "recharts";

// Reusable colors
const COLORS = ["#D0BCFF", "#B5F2EA", "#B6D7FF", "#FFD6E8"];

interface Outcome {
  RecordID: number;
  "SAPS-I": number;
  SOFA: number;
  Length_of_stay: number;
  Survival: number;
  "In-hospital_death": number;
}

export default function LengthOfStay({ data }: { data: Outcome[] }) {
  const [filter, setFilter] = useState("");

  if (!Array.isArray(data) || data.length === 0) {
    return <p className="text-center text-sm text-gray-500 italic">No length of stay data available.</p>;
  }

  const valid = data.filter(p => p.Length_of_stay >= 0);

  const stayGroups = {
    "0-5": valid.filter(p => p.Length_of_stay <= 5),
    "6-10": valid.filter(p => p.Length_of_stay >= 6 && p.Length_of_stay <= 10),
    "11-20": valid.filter(p => p.Length_of_stay >= 11 && p.Length_of_stay <= 20),
    "20+": valid.filter(p => p.Length_of_stay > 20),
  };

  const barData = Object.entries(stayGroups).map(([range, patients]) => ({
    range,
    count: patients.length,
  }));

  const pieData = barData.map(({ range, count }) => ({
    name: range,
    value: count,
  }));

  const selected = filter ? stayGroups[filter as keyof typeof stayGroups] : [];

  const DonutTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;
    const { name, value } = payload[0].payload;

    return (
      <div className="bg-white p-3 rounded-md shadow border border-gray-200 text-sm">
        <p className="font-semibold text-gray-800">Stay Range: {name}</p>
        <p>Patient Count: {value}</p>
        <p>Percentage: {((value / valid.length) * 100).toFixed(1)}%</p>
      </div>
    );
  };

  return (
    <div className="space-y-12">
      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Donut Chart */}
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">Length of Stay Distribution (%)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
              <Legend verticalAlign="bottom" iconType="diamond" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">Length of Stay (in days)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} margin={{ top: 10, right: 30, left: 20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="range" 
                label={{ value: "Stay Duration (days)", position: "bottom", offset: 10 }}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                // label={{ value: "Patient Count", angle: -90, position: "insideLeft" }}
                // tick={{ fontSize: 12 }}
              />
              <Tooltip />
              {/* <Legend /> */}
              <Bar dataKey="count" name="Patient Count">
                {barData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dropdown */}
      <div className="max-w-sm">
        <label className="block mb-2 text-m font-semibold text-blue-800">Select Stay Range:</label>
        <select
          className="w-full p-2 border rounded-md shadow-sm text-blue-700"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">-- All Patients --</option>
          {Object.keys(stayGroups).map((key, i) => (
            <option key={i} value={key}>{key}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      {filter && (
        <div>
          <h4 className="text-lg font-semibold text-blue-700 mb-2">
            Stay: {filter} — <span className="text-gray-600">Total: {selected.length}</span>
          </h4>
          <div className="overflow-auto rounded-lg shadow border border-gray-200">
            <table className="min-w-full text-sm text-gray-800 bg-white">
              <thead className="bg-blue-100">
                <tr className="text-left font-semibold">
                  <th className="py-2 px-4">Record ID</th>
                  <th className="py-2 px-4">SAPS-I</th>
                  <th className="py-2 px-4">SOFA</th>
                  <th className="py-2 px-4">Length of Stay</th>
                </tr>
              </thead>
              <tbody>
                {selected.map((p, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="py-2 px-4">{p.RecordID}</td>
                    <td className="py-2 px-4">{p["SAPS-I"]}</td>
                    <td className="py-2 px-4">{p.SOFA}</td>
                    <td className="py-2 px-4">{p.Length_of_stay}</td>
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
