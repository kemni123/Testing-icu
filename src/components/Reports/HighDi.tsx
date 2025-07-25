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
  Label,
} from "recharts";

const PASTEL_COLORS = ["#D0BCFF", "#B5F2EA", "#B6D7FF"];

export default function DiabeticPatientReport() {
  const [patientIds, setPatientIds] = useState<string[]>([]);
  const [patientMatrix, setPatientMatrix] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showAll, setShowAll] = useState<boolean>(false);

  useEffect(() => {
    fetch("/api/reports/highdi")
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
        const glucose = json
          .filter((e: any) => e.Parameter.toLowerCase() === "glucose" && !isNaN(e.Value))
          .sort((a: any, b: any) => {
            const [ah, am] = a.Time.split(":").map(Number);
            const [bh, bm] = b.Time.split(":").map(Number);
            return ah * 60 + am - (bh * 60 + bm);
          })[0]?.Value;

        if (gender && age && glucose) {
          results.push({ id, gender, age, glucose: parseFloat(glucose) });
        }
      }

      setPatientMatrix(results);
    };

    if (patientIds.length > 0) fetchMatrix();
  }, [patientIds]);

  const getCategory = (glucose: number) => {
    if (glucose < 140) return "Normal";
    if (glucose < 200) return "Prediabetic";
    return "Diabetic";
  };

  const donutData = ["Normal", "Prediabetic", "Diabetic"].map((category) => {
    const count = patientMatrix.filter((p) => getCategory(p.glucose) === category).length;
    return {
      name: category,
      value: count,
      percent: patientMatrix.length > 0 ? ((count / patientMatrix.length) * 100).toFixed(1) + "%" : "0%",
    };
  });

  const glucoseRanges: Record<string, number> = {};
  patientMatrix.forEach((p) => {
    const range = getCategory(p.glucose);
    glucoseRanges[range] = (glucoseRanges[range] || 0) + 1;
  });

  const barData = Object.entries(glucoseRanges).map(([range, count]) => ({
    range,
    count,
  }));

  const maleCount = patientMatrix.filter((p) => p.gender === "1").length;
  const femaleCount = patientMatrix.filter((p) => p.gender === "0").length;

  const filteredMatrix = selectedCategory === "All"
    ? patientMatrix
    : patientMatrix.filter((p) => getCategory(p.glucose) === selectedCategory);

  const visibleRows = showAll ? filteredMatrix : filteredMatrix.slice(0, 10);

  return (
    <div className="space-y-12 bg-gray-50 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-xl shadow-xl border border-gray-200">
          <h3 className="text-md font-semibold text-pink-800 mb-1">
            Donut Chart – Diabetic Risk (% Distribution)
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            Based on initial glucose measurements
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
                label={(entry: any) => `${entry.name} (${entry.percent})`}
              >
                {donutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PASTEL_COLORS[index % PASTEL_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value} patients`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-xl border border-gray-200">
          <h3 className="text-md font-semibold text-indigo-800 mb-1">
            Bar Chart – Diabetic Category Counts
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            X-axis: Category | Y-axis: Number of patients
          </p>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" angle={-20} textAnchor="end" height={60} />
              <YAxis />
              <Tooltip />
              <Legend
                formatter={() => (
                  <span className="text-sm text-indigo-800 font-medium">Patients</span>
                )}
              />
              <Bar dataKey="count">
                {barData.map((entry, index) => (
                  <Cell key={`bar-cell-${index}`} fill={PASTEL_COLORS[index % PASTEL_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-xl border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Glucose Category:
            </label>
            <select
              className="border rounded px-3 py-2 text-sm"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setShowAll(true);
              }}
            >
              <option value="All">All</option>
              <option value="Normal">Normal</option>
              <option value="Prediabetic">Prediabetic</option>
              <option value="Diabetic">Diabetic</option>
            </select>
          </div>

          <div className="text-sm text-gray-600 bg-gray-100 p-4 rounded-2xl hover:bg-gray-200">
            <span className="mr-4 font-medium text-blue-700">Gender Count:</span>
            <span className="mr-4">Male: {maleCount}</span>
            <span>Female: {femaleCount}</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-indigo-800 mb-4">
          Patient Matrix {showAll ? "" : "(First 10)"}
        </h3>
        <div className="overflow-auto rounded-lg border">
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="bg-indigo-100">
              <tr>
                <th className="px-4 py-2">Patient ID</th>
                <th className="px-4 py-2">Gender</th>
                <th className="px-4 py-2">Age</th>
                <th className="px-4 py-2">Glucose (mg/dL)</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((p, i) => (
                <tr
                  key={i}
                  className={`${
                    i % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-indigo-100 transition-colors duration-150`}
                >
                  <td className="px-4 py-2 font-medium">{p.id}</td>
                  <td className="px-4 py-2">{p.gender === "0" ? "Female" : "Male"}</td>
                  <td className="px-4 py-2">{p.age}</td>
                  <td className="px-4 py-2">{p.glucose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
