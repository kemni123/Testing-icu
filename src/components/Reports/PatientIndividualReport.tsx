"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

type PatientData = {
  id: string;
  parameters: { [param: string]: number };
  age?: number;
  gender?: string;
  height?: number;
  weight?: number;
  icuType?: string;
};

export default function PatientIndividualReport() {
  const [data, setData] = useState<PatientData[]>([]);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/reports/patient-individual")
      .then((res) => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  const filtered = data.filter((item) =>
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  const selectedPatient = data.find((p) => p.id === selectedId);

  const chartData =
    selectedPatient?.parameters
      ? Object.entries(selectedPatient.parameters).map(([parameter, value]) => ({
          parameter,
          value,
        }))
      : [];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 p-5 bg-white border-r shadow-sm overflow-auto">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Patient Records</h2>
        <input
          type="text"
          placeholder="Search by ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
        />
        <ul className="space-y-2 text-sm max-h-[calc(100vh-200px)] overflow-auto">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <li
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`cursor-pointer px-3 py-2 rounded-md transition duration-150 ${
                  selectedId === item.id
                    ? "bg-blue-100 text-blue-900 font-medium"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
              >
                {item.id}
              </li>
            ))
          ) : (
            <li className="text-gray-400 italic">No matching patients found.</li>
          )}
        </ul>
      </aside>

      {/* Main Chart */}
      <main className="flex-1 p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Patient Vitals Summary
        </h3>

        {selectedPatient ? (
          <>
            <div className="bg-white p-4 rounded-md shadow-sm border mb-6">
              <div className="text-md font-medium text-blue-700 mb-2">
                Patient ID: <span className="text-black">{selectedPatient.id}</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm text-gray-700">
                <div><strong>Age:</strong> {selectedPatient.age ?? "N/A"}</div>
                <div><strong>Gender:</strong> {selectedPatient.gender ?? "N/A"}</div>
                <div><strong>Height:</strong> {selectedPatient.height ?? "N/A"} cm</div>
                <div><strong>Weight:</strong> {selectedPatient.weight ?? "N/A"} kg</div>
                <div><strong>ICU Type:</strong> {selectedPatient.icuType ?? "N/A"}</div>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-2">
              <strong>X-axis:</strong> Vital Parameters | <strong>Y-axis:</strong> Value (first hour)
            </p>

            <div className="bg-white p-4 rounded-md shadow-sm border">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="parameter"
                    angle={-25}
                    textAnchor="end"
                    interval={0}
                    height={80}
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#60A5FA" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          <div className="text-gray-500 italic">Select a patient to view their vitals.</div>
        )}
      </main>
    </div>
  );
}
