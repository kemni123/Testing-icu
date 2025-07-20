"use client";

import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

const PASTEL_COLORS = ["#FFB6C1", "#FFD6A5"];

const getHRRange = (hr: number) => {
  const base = Math.floor(hr / 3) * 3;
  return `${base}–${base + 2}`;
};

export default function FutureHRPatientReport() {
  const [patientIds, setPatientIds] = useState<string[]>([]);
  const [patientMatrix, setPatientMatrix] = useState<any[]>([]);
  const [selectedRange, setSelectedRange] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/reports/future-hr-patient")
      .then((res) => res.json())
      .then(setPatientIds)
      .catch(console.error);
  }, []);

  useEffect(() => {
    const fetchMatrix = async () => {
      const results: any[] = [];

      for (const id of patientIds) {
        const mod = await import(`@/data/patientData/${id}.json`);
        const json = mod.default;

        const gender = json.find((e: any) => e.Parameter === "Gender")?.Value;
        const age = json.find((e: any) => e.Parameter === "Age")?.Value;
        const hr = json
          .filter((e: any) => e.Parameter === "HR" && !isNaN(e.Value))
          .sort((a: any, b: any) => {
            const [ah, am] = a.Time.split(":").map(Number);
            const [bh, bm] = b.Time.split(":").map(Number);
            return ah * 60 + am - (bh * 60 + bm);
          })[0]?.Value;

        if (gender && age && hr) {
          results.push({ id, gender, age, hr: parseFloat(hr) });
        }
      }

      setPatientMatrix(results);
    };

    if (patientIds.length > 0) fetchMatrix();
  }, [patientIds]);

  const donutData = [
    {
      name: "HR 60–70 bpm",
      value: patientMatrix.filter((p) => p.hr >= 60 && p.hr <= 70).length,
    },
    {
      name: "HR 90–100 bpm",
      value: patientMatrix.filter((p) => p.hr >= 90 && p.hr <= 100).length,
    },
  ];

  const hrRangeCounts: Record<string, number> = {};
  patientMatrix.forEach((p) => {
    const range = getHRRange(p.hr);
    hrRangeCounts[range] = (hrRangeCounts[range] || 0) + 1;
  });

  const barData = Object.entries(hrRangeCounts).map(([range, count]) => ({
    range,
    count,
  }));

  const availableRanges = Object.keys(hrRangeCounts).sort();

  const maleCount = patientMatrix.filter((p) => p.gender === "1").length;
  const femaleCount = patientMatrix.filter((p) => p.gender === "0").length;

  return (
    <div className="space-y-12 bg-gray-50 p-6">
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Chart */}
        <div className="bg-white p-4 rounded-xl shadow border">
          <h3 className="text-md font-semibold text-pink-800 mb-1">
            Donut Chart – HR Risk Distribution
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            X-axis: HR category | Y-axis: Patient count
          </p>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={donutData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                label
              >
                {donutData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={PASTEL_COLORS[index % PASTEL_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-4 rounded-xl shadow border">
          <h3 className="text-md font-semibold text-purple-800 mb-1">
            Bar Chart – HR Range Counts
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            X-axis: HR range | Y-axis: Number of patients
          </p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="range"
                interval={0}
                angle={-20}
                textAnchor="end"
                height={60}
              />
              <YAxis />
              <Tooltip />
              <Legend
                formatter={() => (
                  <span className="text-sm text-purple-800 font-medium">
                    Number of Patients
                  </span>
                )}
              />
              <Bar dataKey="count" fill="#BDFCC9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Matrix Section */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <div className="flex justify-between items-center mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by HR Range:
            </label>
            <select
              className="border rounded px-3 py-2 text-sm"
              value={selectedRange || ""}
              onChange={(e) => setSelectedRange(e.target.value || null)}
            >
              <option value="">All</option>
              {availableRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-600 bg-gray-100 p-5 rounded-2xl hover:bg-gray-200">
            <span className="mr-4 font-medium text-blue-700">
              Gender Count:
            </span>
            <span className="mr-4">Male: {maleCount}</span>
            <span>Female: {femaleCount}</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-blue-800 mb-4">
          Patient Matrix
        </h3>
        <div className="overflow-auto rounded-lg border">
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-4 py-2">Patient ID</th>
                <th className="px-4 py-2">Gender</th>
                <th className="px-4 py-2">Age</th>
                <th className="px-4 py-2">First HR</th>
              </tr>
            </thead>
            <tbody>
              {patientMatrix
                .filter(
                  (p) => !selectedRange || getHRRange(p.hr) === selectedRange
                )
                .map((p, i) => (
                  <tr
                    key={i}
                    className={`${
                      i % 2 === 0 ? "bg-gray-50" : "bg-white"
                    } hover:bg-blue-300 transition-colors duration-150`}
                  >
                    <td className="px-4 py-2 font-medium">{p.id}</td>
                    <td className="px-4 py-2">
                      {p.gender === "0" ? "Female" : "Male"}
                    </td>
                    <td className="px-4 py-2">{p.age}</td>
                    <td className="px-4 py-2">{p.hr}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
