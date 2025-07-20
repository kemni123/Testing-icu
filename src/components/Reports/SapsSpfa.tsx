"use client";

import React, { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Legend, CartesianGrid, Label
} from "recharts";

interface Outcome {
  RecordID: number;
  "SAPS-I": number;
  SOFA: number;
  Length_of_stay: number;
  Survival: number;
  "In-hospital_death": number;
}

export default function SapsSofa({ data }: { data: Outcome[] }) {
  const [selectedSaps, setSelectedSaps] = useState<string>("All");
  const [selectedSofa, setSelectedSofa] = useState<string>("All");

  if (!Array.isArray(data) || data.length === 0) {
    return <p className="text-sm text-center text-gray-500 italic">No SAPS-SOFA data available.</p>;
  }

  const sapsRanges = ["0-10", "11-20", "21-30", "31+"];
  const sofaRanges = ["0-5", "6-10", "11-15", "16+"];

  const sapsBins = sapsRanges.map(range => {
    const [min, max] = range === "31+" ? [31, Infinity] : range.split("-").map(Number);
    const group = data.filter(p => p["SAPS-I"] >= min && p["SAPS-I"] <= max);
    return {
      range,
      Survived: group.filter(p => p["In-hospital_death"] === 0).length,
      Died: group.filter(p => p["In-hospital_death"] === 1).length,
    };
  });

  const sofaBins = sofaRanges.map(range => {
    const [min, max] = range === "16+" ? [16, Infinity] : range.split("-").map(Number);
    const group = data.filter(p => p.SOFA >= min && p.SOFA <= max);
    return {
      range,
      Survived: group.filter(p => p["In-hospital_death"] === 0).length,
      Died: group.filter(p => p["In-hospital_death"] === 1).length,
    };
  });

  const filteredSaps = selectedSaps === "All" ? sapsBins : sapsBins.filter(b => b.range === selectedSaps);
  const filteredSofa = selectedSofa === "All" ? sofaBins : sofaBins.filter(b => b.range === selectedSofa);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* SAPS-I Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">SAPS-I vs Outcome</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sapsBins} margin={{ top: 10, right: 30, left: 40, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range">
                <Label value="SAPS-I Score Range" offset={-40} position="insideBottom" />
              </XAxis>
              <YAxis>
                <Label
                  value="Number of Patients"
                  angle={-90}
                  position="insideLeft"
                  style={{ textAnchor: "middle" }}
                />
              </YAxis>
              <Tooltip />
              <Legend />
              <Bar dataKey="Survived" fill="#6BCB77" />
              <Bar dataKey="Died" fill="#FF6B6B" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* SOFA Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow border">
          <h3 className="text-xl font-semibold text-blue-800 mb-6">SOFA vs Outcome</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sofaBins} margin={{ top: 10, right: 30, left: 40, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range">
                <Label value="SOFA Score Range" offset={-40} position="insideBottom" />
              </XAxis>
              <YAxis>
                <Label
                  value="Number of Patients"
                  angle={-90}
                  position="insideLeft"
                  style={{ textAnchor: "middle" }}
                />
              </YAxis>
              <Tooltip />
              <Legend />
              <Bar dataKey="Survived" fill="#6BCB77" />
              <Bar dataKey="Died" fill="#FF6B6B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SAPS-I Matrix Table */}
      <div className="bg-white p-6 rounded-2xl shadow border">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-blue-800">SAPS-I Outcome Matrix</h3>
          <select
            className="text-sm px-3 py-1 border rounded bg-white"
            value={selectedSaps}
            onChange={(e) => setSelectedSaps(e.target.value)}
          >
            <option value="All">All</option>
            {sapsRanges.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="overflow-auto mb-4">
          <table className="min-w-full text-sm text-gray-700 border border-gray-200 rounded-md">
            <thead className="bg-blue-100 text-left font-semibold">
              <tr>
                <th className="py-2 px-4">Score Range</th>
                <th className="py-2 px-4">Survived</th>
                <th className="py-2 px-4">In-hospital Deaths</th>
              </tr>
            </thead>
            <tbody>
              {filteredSaps.map((r, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="py-2 px-4">{r.range}</td>
                  <td className="py-2 px-4">{r.Survived}</td>
                  <td className="py-2 px-4">{r.Died}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedSaps !== "All" && (
          <div className="overflow-auto">
            <h4 className="text-blue-700 font-medium mb-2">Patients in range {selectedSaps}</h4>
            <table className="min-w-full text-sm text-gray-700 border border-gray-200 rounded-md">
              <thead className="bg-blue-50 text-left font-semibold">
                <tr>
                  <th className="py-2 px-4">Record ID</th>
                  <th className="py-2 px-4">SAPS-I</th>
                  <th className="py-2 px-4">Survival</th>
                  <th className="py-2 px-4">In-hospital Death</th>
                </tr>
              </thead>
              <tbody>
                {data.filter(p => {
                  const [min, max] = selectedSaps === "31+" ? [31, Infinity] : selectedSaps.split("-").map(Number);
                  return p["SAPS-I"] >= min && p["SAPS-I"] <= max;
                }).map((p, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50 hover:bg-blue-300 cursor:pointer" : "bg-white hover:bg-blue-300 cursor:pointer"}>
                    <td className="py-2 px-4">{p.RecordID}</td>
                    <td className="py-2 px-4">{p["SAPS-I"]}</td>
                    <td className="py-2 px-4">{p.Survival < 0 ? "Unknown" : p.Survival}</td>
                    <td className="py-2 px-4">{p["In-hospital_death"] === 1 ? "Yes" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* SOFA Matrix Table */}
      <div className="bg-white p-6 rounded-2xl shadow border">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-blue-800">SOFA Outcome Matrix</h3>
          <select
            className="text-sm px-3 py-1 border rounded bg-white"
            value={selectedSofa}
            onChange={(e) => setSelectedSofa(e.target.value)}
          >
            <option value="All">All</option>
            {sofaRanges.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="overflow-auto mb-4">
          <table className="min-w-full text-sm text-gray-700 border border-gray-200 rounded-md">
            <thead className="bg-blue-100 text-left font-semibold">
              <tr>
                <th className="py-2 px-4">Score Range</th>
                <th className="py-2 px-4">Survived</th>
                <th className="py-2 px-4">In-hospital Deaths</th>
              </tr>
            </thead>
            <tbody>
              {filteredSofa.map((r, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-gray-50 hover:bg-blue-300 cursor:pointer" : "bg-white hover:bg-blue-300 cursor:pointer"}>
                  <td className="py-2 px-4">{r.range}</td>
                  <td className="py-2 px-4">{r.Survived}</td>
                  <td className="py-2 px-4">{r.Died}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedSofa !== "All" && (
          <div className="overflow-auto">
            <h4 className="text-blue-700 font-medium mb-2">Patients in range {selectedSofa}</h4>
            <table className="min-w-full text-sm text-gray-700 border border-gray-200 rounded-md">
              <thead className="bg-blue-50 text-left font-semibold">
                <tr>
                  <th className="py-2 px-4">Record ID</th>
                  <th className="py-2 px-4">SOFA</th>
                  <th className="py-2 px-4">Survival</th>
                  <th className="py-2 px-4">In-hospital Death</th>
                </tr>
              </thead>
              <tbody>
                {data.filter(p => {
                  const [min, max] = selectedSofa === "16+" ? [16, Infinity] : selectedSofa.split("-").map(Number);
                  return p.SOFA >= min && p.SOFA <= max;
                }).map((p, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50 hover:bg-blue-300 cursor:pointer" : "bg-white hover:bg-blue-300"}>
                    <td className="py-2 px-4">{p.RecordID}</td>
                    <td className="py-2 px-4">{p.SOFA}</td>
                    <td className="py-2 px-4">{p.Survival < 0 ? "Unknown" : p.Survival}</td>
                    <td className="py-2 px-4">{p["In-hospital_death"] === 1 ? "Yes" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
