import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

// Vibrant soft colors for lines (vivid pastel variants)
const VIBRANT_SOFT_COLORS = [
  "#5DADE2", "#F1948A", "#7DCEA0", "#F9E79F", "#BB8FCE", "#48C9B0", "#F5B041", "#EC7063",
  "#73C6B6", "#AF7AC5", "#F7DC6F", "#E59866", "#DC7633", "#85C1E9", "#D98880", "#F0B27A"
];

// Human-readable names for vitals
const PARAM_DISPLAY_NAMES: { [key: string]: string } = {
  HR: "Heart Rate",
  Temp: "Temperature",
  SysBP: "Systolic Blood Pressure",
  DiaBP: "Diastolic Blood Pressure",
  MAP: "Mean Arterial Pressure",
  RR: "Respiratory Rate",
  GCS: "Glasgow Coma Scale",
  BUN: "Blood Urea Nitrogen",
  ALT: "Alanine Aminotransferase",
  AST: "Aspartate Aminotransferase",
  ALP: "Alkaline Phosphatase",
  Bilirubin: "Bilirubin",
  Cholesterol: "Cholesterol",
  Creatinine: "Creatinine",
  Glucose: "Glucose",
  HCO3: "Bicarbonate",
  HCT: "Hematocrit",
  K: "Potassium",
  Mg: "Magnesium",
  Na: "Sodium",
  Platelets: "Platelets",
  SaO2: "Oxygen Saturation",
  WBC: "White Blood Cells",
  MechVent: "Mechanical Ventilation",
  FiO2: "Fraction of Inspired Oxygen",
  Urine: "Urine Output"
};

// Unit labels for Y-axis
const getYAxisLabel = (param: string) => {
  const units: { [key: string]: string } = {
    HR: "bpm",
    Temp: "°C",
    SysBP: "mmHg",
    DiaBP: "mmHg",
    MAP: "mmHg",
    RR: "breaths/min",
    GCS: "Score",
  };
  return units[param] ?? "";
};

const PatientVitalsCharts = ({
  chartData,
  vitalParameters
}: {
  chartData: any[];
  vitalParameters: string[];
}) => (
  <div className="charts-container space-y-14 w-full px-4 sm:px-8 py-8">
    {vitalParameters.map((param, idx) => {
      const hasData = chartData.some(d => d[param] !== undefined && d[param] !== null && d[param] !== "");
      if (!hasData) return null;

      return (
        <div
          key={param}
          className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4 tracking-tight">
            {PARAM_DISPLAY_NAMES[param] || param}
          </h2>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 13, fill: "#6b7280" }}
                axisLine={{ stroke: "#d1d5db" }}
              />
              <YAxis
                label={{
                  value: getYAxisLabel(param),
                  angle: -90,
                  position: "insideLeft",
                  style: { fill: "#6b7280", fontSize: 13 }
                }}
                tick={{ fontSize: 13, fill: "#6b7280" }}
                axisLine={{ stroke: "#d1d5db" }}
              />
              <Tooltip
                contentStyle={{ fontSize: 13, borderRadius: 8 }}
                labelStyle={{ fontWeight: "bold", color: "#374151" }}
              />
              <Legend wrapperStyle={{ fontSize: 13, color: "#374151" }} />
              <Line
                type="monotone"
                dataKey={param}
                stroke={VIBRANT_SOFT_COLORS[idx % VIBRANT_SOFT_COLORS.length]}
                name={PARAM_DISPLAY_NAMES[param] || param}
                connectNulls
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                strokeWidth={2.5}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      );
    })}
  </div>
);

export default PatientVitalsCharts;
