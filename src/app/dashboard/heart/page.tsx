"use client";

import React, { useEffect, useState } from "react";
import PatientVitalsCharts from "@/components/PatientVitalsCharts/PatientVitalsCharts";

const VITAL_PARAMETERS = [
  "HR", "Temp", "SysBP", "DiaBP", "MAP", "RR", "GCS", "BUN", "ALT", "AST", "ALP",
  "Bilirubin", "Cholesterol", "Creatinine", "Glucose", "HCO3", "HCT", "K", "Mg", "Na",
  "Platelets", "SaO2", "WBC", "MechVent", "FiO2", "Urine"
];

const PARAM_MAP: Record<string, string> = {
  HR: "HR", Temp: "Temp", NISysABP: "SysBP", NIDiasABP: "DiaBP", MAP: "MAP",
  RespRate: "RR", GCS: "GCS", BUN: "BUN", ALT: "ALT", AST: "AST", ALP: "ALP",
  Bilirubin: "Bilirubin", Cholesterol: "Cholesterol", Creatinine: "Creatinine",
  Glucose: "Glucose", HCO3: "HCO3", HCT: "HCT", K: "K", Mg: "Mg", Na: "Na",
  Platelets: "Platelets", SaO2: "SaO2", WBC: "WBC", MechVent: "MechVent",
  FiO2: "FiO2", Urine: "Urine", SysABP: "SysBP", DiasABP: "DiaBP"
};

export default function Page() {
  const [patientIds, setPatientIds] = useState<string[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [patientInfo, setPatientInfo] = useState<any>({});

  useEffect(() => {
    fetch("/api/heart-patients")
      .then(res => res.json())
      .then(setPatientIds)
      .catch(err => console.error("Failed to load heart patients", err));
  }, []);

  useEffect(() => {
    if (!selectedPatient) return;
    import(`@/data/patientData/${selectedPatient}.json`).then((mod) => {
      const json = mod.default;
      const info: any = {};
      const timeMap: Record<string, any> = {};

      json.forEach((item: any) => {
        if (["RecordID", "Age", "Gender", "ICUType", "Height", "Weight"].includes(item.Parameter)) {
          info[item.Parameter] = item.Value;
        }
        if (!item.Time || !item.Parameter || item.Value === undefined) return;
        if (!timeMap[item.Time]) timeMap[item.Time] = { time: item.Time };
        const chartKey = PARAM_MAP[item.Parameter] || item.Parameter;
        const value = isNaN(parseFloat(item.Value)) ? item.Value : parseFloat(item.Value);
        timeMap[item.Time][chartKey] = value;
      });

      const sorted = Object.values(timeMap).sort((a: any, b: any) => {
        const [ah, am] = a.time.split(":" ).map(Number);
        const [bh, bm] = b.time.split(":" ).map(Number);
        return ah * 60 + am - (bh * 60 + bm);
      });

      setPatientInfo(info);
      setChartData(sorted);
    });
  }, [selectedPatient]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-2 text-center md:text-left">
        Heart Disease Patients
      </h1>
      <p className=" text-sm text-gray-500 mb-6">
        Total 
        <span className="font-bold text-blue-600"> {patientIds.length}</span> patient{patientIds.length !== 1 && "s"} with this disease
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
          <h2 className="text-xl font-semibold mb-4 text-blue-600">Patient IDs</h2>
          {patientIds.map((id) => (
            <div
              key={id}
              className={`p-3 rounded-md cursor-pointer mb-2 text-sm  border hover:bg-blue-100 transition ${
                selectedPatient === id ? "bg-blue-200 font-bold" : "bg-white"
              }`}
              onClick={() => setSelectedPatient(id)}
            >
              Patient ID={id}
            </div>
          ))}
        </div>

        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md border border-blue-100">          
           <h2 className="text-xl font-semibold mb-2 text-blue-600 text-center">
            {selectedPatient ? `Vitals for Patient ID: ${selectedPatient}` : "Select a patient"}
          </h2>

          {patientInfo.Age && (
            <div className="mb-9 mt-10 text-gray-700 text-sm flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-center">
              <div><strong>Age:</strong> {patientInfo.Age}</div>
              <div><strong>Gender:</strong> {patientInfo.Gender === "0" ? "Female" : "Male"}</div>
              {patientInfo.Height && <div><strong>Height:</strong> {patientInfo.Height} cm</div>}
              {patientInfo.Weight && <div><strong>Weight:</strong> {patientInfo.Weight} kg</div>}
              {patientInfo.ICUType && <div><strong>ICU Type:</strong> {patientInfo.ICUType}</div>}
            </div>
          )}
          <div className="border-dashed border-2 border-blue-300 rounded-md p-4 min-h-[400px] bg-blue-50 flex items-center justify-center">
            {chartData.length > 0 ? (
              <PatientVitalsCharts
                chartData={chartData}
                vitalParameters={VITAL_PARAMETERS}
                patientInfo={patientInfo}
              />
            ) : (
              <p className="text-gray-500 text-center">
                {selectedPatient ? "No vitals available." : "Select a patient to view vitals."}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
