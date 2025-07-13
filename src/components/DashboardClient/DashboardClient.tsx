"use client";

import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Matrix from "@/components/Matrix/Matrix";
import { useRouter } from "next/navigation";
import Link from "next/link";

export interface PatientVital {
  recordID: string;
  heartRate: number | null;
  bloodPressure: {
    systolic: number | null;
    diastolic: number | null;
    map: number | null;
  };
  respiratoryRate: number | null;
  bun: number | null;
  gcs: number | null;
  temperature: number | null;
  classification: string[];
}

interface DashboardClientProps {
  classified: PatientVital[];
}

const PASTEL_COLORS = ["#A5D8FF", "#FFC9DE", "#D3F8E2", "#FFF3B0", "#E0BBE4"];
const DISEASE_PASTEL_COLORS: Record<
  | "Heart Disease"
  | "Blood Pressure"
  | "Lung Disease"
  | "Kidney Disease"
  | "Brain Disease",
  string
> = {
  "Heart Disease": "#FF6B6B",
  "Blood Pressure": "#A29BFE",
  "Lung Disease": "#4D96FF",
  "Kidney Disease": "#6BCB77",
  "Brain Disease": "#FFD93D",
};

export default function DashboardClient({ classified }: DashboardClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState<string | null>(null);

  const diseaseNames = [
    "Heart Disease",
    "Blood Pressure",
    "Lung Disease",
    "Kidney Disease",
    "Brain Disease",
  ] as const;

  const diseases = [
    { label: "Heart Disease", path: "heart" },
    { label: "Blood Pressure", path: "bp" },
    { label: "Lung Disease", path: "lungs" },
    { label: "Kidney Disease", path: "kidney" },
    { label: "Brain Disease", path: "brain" },
  ];

  const diseaseCounts = diseaseNames.map((name) => ({
    name,
    value: classified.filter((p: PatientVital) =>
      p.classification.includes(name)
    ).length,
  }));

  const total = diseaseCounts.reduce((sum, e) => sum + e.value, 0);

  const filteredData = selectedDisease
    ? classified.filter((p) => p.classification.includes(selectedDisease))
    : classified.slice(0, 10);

  const handleDonutClick: (data: any, index: number) => void = (_, index) => {
    const disease = diseaseCounts[index]?.name;
    if (disease) setSelectedDisease(disease);
  };

  const handleDiseaseClick = (disease: string) => {
    setSelectedDisease(disease);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length > 0) {
      const { name, value } = payload[0].payload;
      const percent = ((value / total) * 100).toFixed(1);
      return (
        <div className="bg-white border px-4 py-2 rounded-md shadow text-sm">
          <div className="font-semibold">{name}</div>
          <div>{percent}% of total</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      <aside className="bg-white shadow-md lg:w-64 w-full lg:h-screen sticky top-0 z-20">
        <div className="p-6 flex items-center justify-between lg:block">
          <h2 className="text-2xl font-bold text-blue-600">Diseases</h2>
          <button
            className="lg:hidden text-blue-600"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
        </div>
        <ul
          className={`space-y-3 px-6 pb-6 ${
            sidebarOpen ? "block" : "hidden lg:block"
          }`}
        >
          {diseases.map((item, idx) => (
            <Link href={`/dashboard/${item.path}`} key={idx}>
              <li
                key={idx}
                className="text-gray-700 p-2 rounded-lg hover:bg-blue-100 hover:text-blue-700 cursor-pointer"
              
              >
                {item.label}
              </li>
            </Link>
          ))}
        </ul>
      </aside>

      <main className="flex-1 px-4 sm:px-6 md:px-10 py-8 space-y-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Disease Dashboard
        </h1>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Donut Chart */}
          <div className="bg-white p-4 md:p-6 rounded-2xl shadow hover:shadow-lg">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              Donut Chart
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={diseaseCounts}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  nameKey="name"
                  onClick={handleDonutClick}
                  cursor="pointer"
                >
                  {diseaseCounts.map((_, index) => (
                    <Cell
                      key={`donut-${index}`}
                      fill={PASTEL_COLORS[index % PASTEL_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-4 md:p-6 rounded-2xl shadow hover:shadow-lg">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              Pie Chart
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={diseaseCounts}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  dataKey="value"
                  nameKey="name"
                  onClick={handleDonutClick}
                >
                  {diseaseCounts.map((entry, index) => (
                    <Cell
                      key={`pie-${index}`}
                      fill={
                        DISEASE_PASTEL_COLORS[
                          entry.name as keyof typeof DISEASE_PASTEL_COLORS
                        ]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <Matrix
          data={filteredData}
          onClassifyClick={handleDiseaseClick}
          selectedDisease={selectedDisease}
        />
      </main>
    </div>
  );
}
