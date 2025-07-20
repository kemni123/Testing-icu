"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
const PatientIndividualReport = dynamic(() => import("@/components/Reports/PatientIndividualReport"), { ssr: false });

const ICUType = dynamic(() => import("@/components/Reports/ICUType"), {
  ssr: false,
});
import SapsSofa from "@/components/Reports/SapsSpfa";

const LengthOfStay = dynamic(
  () => import("@/components/Reports/LengthOfStay"),
  { ssr: false }
);
const MechVenti = dynamic(() => import("@/components/Reports/MechVenti"), {
  ssr: false,
});
const GenderAgeReport = dynamic(
  () => import("@/components/Reports/GenderAgeReport"),
  { ssr: false }
);
import SurvivalReport from "@/components/Reports/SurvivalReport";
const FutureHRPatientReport = dynamic(
  () => import("@/components/Reports/FutureHRPatient"),
  { ssr: false }
);
const ComparisonPatientReport = dynamic(() => import("@/components/Reports/ComparisonPatientReport"), { ssr: false });

const REPORTS = [
  { id: "icu", label: "ICU Type Report" },
  { id: "mechvent", label: "Mechanical Ventilation Report" },
  { id: "mortality", label: "Mortality Report" },
  { id: "no.ofBeds", label: "Number of Beds Report" },
  { id: "lengthOfStay", label: "Length of Stay Report" },
  { id: "gender_age", label: "Gender and Age Distribution Report" },
  { id: "survival", label: "Survival Analysis Report" },
  { id: "saps_sofa", label: "SAPS & SOFA Report" },
  { id: "future_hr", label: "Future HR Patient Report" },
  { id: "individual", label: "Patient Individual Report" },
  { id: "compare", label: "Comparison Patient ID Report" }, 
];


export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [icuData, setIcuData] = useState<any[]>([]);
  const [mechVentData, setMechVentData] = useState<{
    ventilated: any[];
    nonVentilated: any[];
  }>({
    ventilated: [],
    nonVentilated: [],
  });
  const [genderAgeData, setGenderAgeData] = useState<any>(null);

  useEffect(() => {
    if (selectedReport === "icu") {
      fetchICUData();
    } else if (selectedReport === "mechvent") {
      fetchMechVentData();
    } else if (selectedReport === "gender_age") {
      fetchGenderAgeData();
    } else if (selectedReport === "saps_sofa") {
      fetchSapsSofaData();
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

  const [survivalData, setSurvivalData] = useState<any[]>([]);
  const fetchSurvivalData = async () => {
    try {
      const res = await fetch("/api/reports/survival-data");
      const data = await res.json();
      setSurvivalData(data);
    } catch (err) {
      console.error("Error loading survival data:", err);
    }
  };
  const [sapsSofaData, setSapsSofaData] = useState<any[]>([]);

  const fetchSapsSofaData = async () => {
    try {
      const res = await fetch("/api/reports/saps-sofa");
      const data = await res.json();
      setSapsSofaData(data);
    } catch (err) {
      console.error("Error loading SAPS & SOFA data:", err);
    }
  };

  useEffect(() => {
    if (selectedReport === "icu") {
      fetchICUData();
    } else if (selectedReport === "mechvent") {
      fetchMechVentData();
    } else if (selectedReport === "gender_age") {
      fetchGenderAgeData();
    } else if (selectedReport === "survival") {
      fetchSurvivalData();
    } else if (selectedReport === "lengthOfStay") {
      fetchLengthOfStay();
    }
  }, [selectedReport]);

  const [lengthStayData, setLengthStayData] = useState<any[]>([]);

  const fetchLengthOfStay = async () => {
    try {
      const res = await fetch("/api/reports/length-of-stay");
      const data = await res.json();
      setLengthStayData(data);
    } catch (err) {
      console.error("Error loading length of stay data:", err);
    }
  };

  const renderReport = () => {
    switch (selectedReport) {
      case "icu":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              ICU Type Report
            </h1>
            <ICUType data={icuData} />
          </>
        );
      case "mechvent":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Mechanical Ventilation Report
            </h1>
            <MechVenti data={mechVentData} />
          </>
        );
      case "gender_age":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Gender and Age Distribution Report
            </h1>
            <GenderAgeReport data={genderAgeData} />
          </>
        );
      case "mortality":
        return (
          <div className="text-gray-600 text-center italic mb-10 text-lg font-semibold">
            Mortality Report coming soon...
          </div>
        );
      case "no.ofBeds":
        return (
          <div className="text-gray-600 mb-10 text-lg font-semibold text-center italic">
            Number of Beds Report coming soon...
          </div>
        );

      case "survival":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Survival Analysis Report
            </h1>
            <SurvivalReport data={survivalData} />
          </>
        );
      case "lengthOfStay":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Length of Stay Report
            </h1>
            <LengthOfStay data={lengthStayData} />
          </>
        );
      case "saps_sofa":
        return (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              SAPS & SOFA Score Report
            </h1>
            <SapsSofa data={sapsSofaData} />
          </>
        );
        case "future_hr":
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">
        Future HR Patient Report
      </h1>
      <FutureHRPatientReport />
    </>
  );
  case "individual":
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Patient Individual Report</h1>
      <PatientIndividualReport />
    </>
  );
case "compare":
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Comparison Patient ID Report</h1>
      <ComparisonPatientReport />
    </>
  );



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
      <main className="flex-1 p-6 space-y-10 overflow-auto">
        {renderReport()}
      </main>
    </div>
  );
}
