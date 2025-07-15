"use client";
import React, { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid,
} from "recharts";

const GENDER_COLORS = ["#8BC6EC", "#FFB6C1", "#CCCCCC"];

interface Patient {
  RecordID: string;
  Age: number;
  Gender: string;
  ICUType: string;
}

interface Props {
  data?: {
    patients: Patient[];
    genderCount: {
      male: number;
      female: number;
      unknown: number;
    };
    ageDistribution: number[];
  };
}

export default function GenderAgeReport({ data }: Props) {
  const [selectedGender, setSelectedGender] = useState<string>("");

  if (!data) {
    return <p className="text-center text-sm text-gray-500 italic">No gender/age data available.</p>;
  }

const totalGenderCount =
  data.genderCount.male + data.genderCount.female + data.genderCount.unknown;

const genderData = [
  {
    name: "Male",
    value: parseFloat(((data.genderCount.male / totalGenderCount) * 100).toFixed(1)),
    count: data.genderCount.male,
  },
  {
    name: "Female",
    value: parseFloat(((data.genderCount.female / totalGenderCount) * 100).toFixed(1)),
    count: data.genderCount.female,
  },
  {
    name: "Unknown",
    value: parseFloat(((data.genderCount.unknown / totalGenderCount) * 100).toFixed(1)),
    count: data.genderCount.unknown,
  },
];
const GenderTooltip = ({ active, payload }: any) => {
  if (!active || !payload || !payload.length) return null;
  const { name, value, count } = payload[0].payload;

  return (
    <div className="bg-white p-3 rounded-md shadow border border-gray-200 text-sm">
      <p className="font-semibold text-gray-800">{name}</p>
      <p>Count: {count}</p>
      <p>Percentage: {value}%</p>
    </div>
  );
};



  const ageData = data.ageDistribution.map((count, index) => ({
    ageRange: `${index * 10}–${index * 10 + 9}`,
    count,
  }));

  const maleAgeGroups = Array(10).fill(0);
  const femaleAgeGroups = Array(10).fill(0);

  for (const patient of data.patients) {
    if (typeof patient.Age === "number") {
      const index = Math.min(Math.floor(patient.Age / 10), 9);
      if (patient.Gender === "1") maleAgeGroups[index]++;
      else if (patient.Gender === "0") femaleAgeGroups[index]++;
    }
  }

  const maleAgeData = maleAgeGroups.map((count, index) => ({
    ageRange: `${index * 10}–${index * 10 + 9}`,
    count,
  }));

  const femaleAgeData = femaleAgeGroups.map((count, index) => ({
    ageRange: `${index * 10}–${index * 10 + 9}`,
    count,
  }));

  const genderLabelMap: Record<string, string> = {
    "1": "Male",
    "0": "Female",
    "unknown": "Unknown",
  };

  const filteredPatients = data.patients.filter((p) => {
    if (!selectedGender) return false;
    if (selectedGender === "unknown") return p.Gender !== "0" && p.Gender !== "1";
    return p.Gender === selectedGender;
  });

  return (
    <div className="space-y-12">
      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Gender Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
          <h3 className="text-xl font-semibold text-blue-800 mb-6 text-center">Gender Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={genderData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
              >
                {genderData.map((_, index) => (
                  <Cell key={index} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<GenderTooltip />} />

              <Legend verticalAlign="bottom" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Overall Age Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
          <h3 className="text-xl font-semibold text-blue-800 mb-6 text-center">Overall Age Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={ageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ageRange" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" name="Patients" fill="#7ED6DF" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Male & Female Age Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
          <h3 className="text-xl font-semibold text-pink-800 mb-6 text-center">Female Age Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={femaleAgeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ageRange" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" name="Female Patients" fill="#FFC0CB" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow border border-gray-100">
          <h3 className="text-xl font-semibold text-blue-700 mb-6 text-center">Male Age Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={maleAgeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ageRange" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" name="Male Patients" fill="#87CEEB" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gender Dropdown */}
      <div className="max-w-sm">
        <label className="block mb-5
        text-m font-semibold text-blue-800">Select Gender:</label>
        <select
          className="w-full p-2 border rounded-md shadow-sm text-m text-blue-700 mb-5 "
          value={selectedGender}
          onChange={(e) => setSelectedGender(e.target.value)}
        >
          <option value="">-- Select Gender --</option>
          <option value="1">Male</option>
          <option value="0">Female</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      {/* Gender Patient Matrix */}
      {selectedGender && (
        <div>
          <h4 className="text-lg font-semibold text-blue-700 mb-2">
            {genderLabelMap[selectedGender]} Patients —{" "}
            <span className="text-gray-600">Total: {filteredPatients.length}</span>
          </h4>
          <div className="overflow-auto rounded-lg shadow border border-gray-200">
            <table className="min-w-full text-sm text-gray-800 bg-white">
              <thead style={{ backgroundColor: GENDER_COLORS[selectedGender === "1" ? 0 : selectedGender === "0" ? 1 : 2] }}>
                <tr className="text-left font-semibold text-sm text-gray-800">
                  <th className="py-2 px-4">Patient ID</th>
                  <th className="py-2 px-4">Age</th>
                  <th className="py-2 px-4">Gender</th>
                  <th className="py-2 px-4">ICU Type</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((p, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="py-2 px-4 font-mono">{p.RecordID}</td>
                    <td className="py-2 px-4">{p.Age ?? "-"}</td>
                    <td className="py-2 px-4">
                      {p.Gender === "0" ? "Female" : p.Gender === "1" ? "Male" : "Unknown"}
                    </td>
                    <td className="py-2 px-4">{p.ICUType ?? "-"}</td>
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
