"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ICUType = dynamic(() => import("@/components/Reports/ICUType"), { ssr: false });
const MechVenti = dynamic(() => import("@/components/Reports/MechVenti"), { ssr: false });
const GenderAgeReport = dynamic(() => import("@/components/Reports/GenderAgeReport"), { ssr: false });

const REPORTS = [
  { id: "icu", label: "ICU Type Report" },
  { id: "mechvent", label: "Mechanical Ventilation Report" },
  { id: "mortality", label: "Mortality Report" },
  { id: "no.ofBeds", label: "Number of Beds Report" },
  { id: "lengthOfStay", label: "Length of Stay Report" },
  { id: "gender_age", label: "Gender and Age Distribution Report" },
];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [icuData, setIcuData] = useState<any[]>([]);
  const [mechVentData, setMechVentData] = useState<{ ventilated: any[]; nonVentilated: any[] }>({
    ventilated: [],
    nonVentilated: []
  });
  const [genderAgeData, setGenderAgeData] = useState<any>(null);

  useEffect(() => {
    if (selectedReport === "icu") {
      fetchICUData();
    } else if (selectedReport === "mechvent") {
      fetchMechVentData();
    } else if (selectedReport === "gender_age") {
      fetchGenderAgeData();
    }
  }, [selectedReport]);

  const fetchICUData = async () => {
    try {
      const res = await fetch("/api/reports/icu-data");
      const data = await res.json();
      setIcuData(data);
    } catch (err) {
      console.error("Error loading ICU data:", err);
    }
  };

  const fetchMechVentData = async () => {
    try {
      const res = await fetch("/api/reports/mec-vent");
      const data = await res.json();
      setMechVentData(data);
    } catch (err) {
      console.error("Error loading MechVent data:", err);
    }
  };

  const fetchGenderAgeData = async () => {
    try {
      const res = await fetch("/api/reports/gender-age");
      const data = await res.json();
      setGenderAgeData(data);
    } catch (err) {
      console.error("Error loading Gender/Age data:", err);
    }
  };

  const renderReport = () => {
    switch (selectedReport) {
      case "icu":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">ICU Type Report</h1>
            <ICUType data={icuData} />
          </>
        );
      case "mechvent":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Mechanical Ventilation Report</h1>
            <MechVenti data={mechVentData} />
          </>
        );
      case "gender_age":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Gender and Age Distribution Report</h1>
            <GenderAgeReport data={genderAgeData} />
          </>
        );
      case "mortality":
        return <div className="text-gray-600 text-center italic mb-10 text-lg font-semibold">Mortality Report coming soon...</div>;
      case "no.ofBeds":
        return <div className="text-gray-600 mb-10 text-lg font-semibold text-center italic">Number of Beds Report coming soon...</div>;
      case "lengthOfStay":
        return <div className="text-gray-600 text-center italic mt-10 mb-10 text-lg font-semibold">Length of Stay Report coming soon...</div>;
      default:
        return (
          <div className="text-gray-500 text-center text-lg italic pt-10">
            Select a report from the sidebar to view data.
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6">
        <h2 className="text-xl font-bold text-blue-600 mb-4">Reports</h2>
        <ul className="space-y-2">
          {REPORTS.map((report) => (
            <li
              key={report.id}
              className={`cursor-pointer p-2 rounded-md hover:bg-blue-100 ${
                selectedReport === report.id ? "bg-blue-200 font-semibold" : ""
              }`}
              onClick={() => setSelectedReport(report.id)}
            >
              {report.label}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 space-y-10 overflow-auto">{renderReport()}</main>
    </div>
  );
}
