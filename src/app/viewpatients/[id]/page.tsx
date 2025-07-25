"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";

const parameterLabels = [
  "Albumin", "ALP", "ALT", "AST", "Bilirubin", "BUN", "Cholesterol", "Cereatinine", "DiasABP", "FiO2", "GCS", "Glucose",
  "HCO3", "HCT", "K", "Lactate", "Magnesium", "MAP", "MechVent", "Na", "NIDiasABP", "NIMAP", "NISystABP", "Platelets",
  "pH", "RespRate", "SaO2", "SysABP", "Temp", "TropoI", "TropT", "Urine", "WBC", "ICUType"
];

const PatientPage = () => {
  const params = useParams();
  const router = useRouter();
  const [patient, setPatient] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const res = await fetch(`/api/viewpatientdata2/${params.id}`, {
          cache: "no-store",
        });
        
        if (!res.ok) {
          throw new Error("Failed to fetch patient");
        }
        
        const patientData = await res.json();
        setPatient(patientData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchPatient();
    }
  }, [params.id]);

  if (loading) return <div className="text-center p-8">Loading patient data...</div>;
  if (error) return <div className="text-center p-8 text-red-600">Error: {error}</div>;
  if (!patient) return <div className="text-center p-8">No patient data found</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 bg-white hover:bg-blue-50 text-blue-600 px-4 py-2 rounded-lg shadow-sm border border-blue-200 transition"
          >
            <FaArrowLeft className="text-sm" />
            Back to Patients
          </button>
        </div>

        <div className="bg-white p-8 shadow-lg rounded-lg border border-gray-300">
          <h1 className="text-3xl text-center font-bold text-blue-800 mb-8 tracking-wide">
            Patient Medical Report
          </h1>

          {/* Basic Info */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-blue-700 mb-4">Patient Information</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><strong>Patient ID:</strong> {patient._id}</div>
              <div><strong>Record ID:</strong> {patient.RecordID}</div>
              <div><strong>ICU Type:</strong> {patient.ICUType ?? "N/A"}</div>
              <div><strong>Age:</strong> {patient.Age}</div>
              <div><strong>Gender:</strong> {patient.Gender === 1 ? "Male" : patient.Gender === 0 ? "Female" : "Unknown"}</div>
              <div><strong>Date/Time:</strong> {patient.createdAt ? new Date(patient.createdAt).toLocaleString() : "N/A"}</div> 
              <div><strong>Doctor:</strong> Dr. A.K. Sharma</div>
            </div>
          </section>

          {/* Vitals */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-blue-700 mb-4">Vital Parameters</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-300 rounded-md">
                <thead className="bg-blue-100 text-blue-900">
                  <tr>
                    <th className="border px-3 py-2">Parameter</th>
                    <th className="border px-3 py-2">Value</th>
                    <th className="border px-3 py-2">Parameter</th>
                    <th className="border px-3 py-2">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {parameterLabels.reduce<React.ReactNode[]>((rows, label, index) => {
                    if (index % 2 === 0) {
                      rows.push(
                        <tr key={index} className="even:bg-gray-50">
                          <td className="border px-3 py-1">{label}</td>
                          <td className="border px-3 py-1">{patient[label] ?? "N/A"}</td>
                          <td className="border px-3 py-1">{parameterLabels[index + 1] ?? ""}</td>
                          <td className="border px-3 py-1">
                            {parameterLabels[index + 1] ? patient[parameterLabels[index + 1]] ?? "N/A" : ""}
                          </td>
                        </tr>
                      );
                    }
                    return rows;
                  }, [])}
                </tbody>
              </table>
            </div>
          </section>

          {/* Scores Table in 1 column each */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-blue-700 mb-4">Scoring Systems</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-300 rounded-md text-center">
                <thead className="bg-blue-100 text-blue-900">
                  <tr>
                    <th className="border px-4 py-2">APACHE</th>
                    <th className="border px-4 py-2">SAPS</th>
                    <th className="border px-4 py-2">SOFA</th>
                    <th className="border px-4 py-2">MPM</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="border px-4 py-2">{patient.Apache ?? "N/A"}</td>
                    <td className="border px-4 py-2">{patient.SAPS ?? "N/A"}</td>
                    <td className="border px-4 py-2">{patient.SOFA ?? "N/A"}</td>
                    <td className="border px-4 py-2">{patient.MPM ?? "N/A"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Prediction */}
          <section className="text-center my-10 border-4 border-blue-200 p-6 rounded-lg bg-blue-50">
            <h2 className="text-xl font-semibold text-blue-700 mb-2">Prediction Result</h2>
            <p className="text-lg font-bold text-blue-800">
              {patient.prediction ?? "80% chance of survival"}
            </p>
          </section>

          {/* Action Buttons */}
          <div className="text-center mt-8 flex justify-center gap-4">
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded shadow-sm transition"
              onClick={() => window.print()}
            >
              Print Report
            </button>
            <button
              onClick={() => router.back()}
              className="bg-white hover:bg-gray-50 text-blue-600 font-medium px-6 py-2 rounded shadow-sm border border-blue-200 transition"
            >
              Back to List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientPage;


// "use client";

// import React, { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { FaArrowLeft, FaPrint, FaUser, FaHeart, FaClipboardList, FaChartLine } from "react-icons/fa";

// const parameterLabels = [
//   "Albumin", "ALP", "ALT", "AST", "Bilirubin", "BUN", "Cholesterol", "Cereatinine", "DiasABP", "FiO2", "GCS", "Glucose",
//   "HCO3", "HCT", "K", "Lactate", "Magnesium", "MAP", "MechVent", "Na", "NIDiasABP", "NIMAP", "NISystABP", "Platelets",
//   "pH", "RespRate", "SaO2", "SysABP", "Temp", "TropoI", "TropT", "Urine", "WBC", "ICUType"
// ];

// const PatientPage = () => {
//   const params = useParams();
//   const router = useRouter();
//   const [patient, setPatient] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchPatient = async () => {
//       try {
//         const res = await fetch(`/api/viewpatientdata2/${params.id}`, {
//           cache: "no-store",
//         });
        
//         if (!res.ok) {
//           throw new Error("Failed to fetch patient");
//         }
        
//         const patientData = await res.json();
//         setPatient(patientData);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "An error occurred");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (params.id) {
//       fetchPatient();
//     }
//   }, [params.id]);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100">
//           <div className="flex items-center gap-4">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
//             <span className="text-blue-600 font-medium">Loading patient data...</span>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-200">
//           <div className="text-center">
//             <div className="text-blue-600 text-lg font-semibold mb-2">Error</div>
//             <div className="text-gray-600">{error}</div>
//             <button 
//               onClick={() => router.back()} 
//               className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
//             >
//               Go Back
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!patient) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100">
//           <div className="text-center text-gray-600">No patient data found</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-6">
//       <div className="max-w-6xl mx-auto px-6">
        
//         {/* Header with Back Button */}
//         <div className="flex items-center justify-between mb-8">
//           <button
//             onClick={() => router.back()}
//             className="flex items-center gap-2 bg-white hover:bg-blue-50 text-blue-600 px-4 py-2 rounded-lg shadow-sm border border-blue-200 transition"
//           >
//             <FaArrowLeft className="text-sm" />
//             Back to Patients
//           </button>
          
//           <div className="flex items-center gap-4">
//             <div className="bg-blue-100 text-blue-600 rounded-full p-3 shadow">
//               <FaUser className="text-xl" />
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold text-blue-700">Patient Medical Report</h1>
//               <p className="text-blue-600">Record ID: {patient.RecordID}</p>
//             </div>
//           </div>
//         </div>

//         {/* Patient Information Card */}
//         <div className="bg-white rounded-xl shadow-lg border border-blue-100 mb-6 overflow-hidden">
//           <div className="bg-blue-500 text-white px-6 py-4">
//             <div className="flex items-center gap-3">
//               <FaUser className="text-xl" />
//               <h2 className="text-xl font-semibold">Patient Information</h2>
//             </div>
//           </div>
//           <div className="p-6">
//             <div className="grid md:grid-cols-3 gap-6">
//               <div className="space-y-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-blue-600 font-medium min-w-[100px]">Patient ID:</span>
//                   <span className="text-gray-800">{patient._id}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className="text-blue-600 font-medium min-w-[100px]">Record ID:</span>
//                   <span className="text-gray-800">{patient.RecordID}</span>
//                 </div>
//               </div>
//               <div className="space-y-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-blue-600 font-medium min-w-[80px]">Age:</span>
//                   <span className="text-gray-800">{patient.Age} years</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className="text-blue-600 font-medium min-w-[80px]">Gender:</span>
//                   <span className="text-gray-800">{patient.Gender === 1 ? "Male" : patient.Gender === 0 ? "Female" : "Unknown"}</span>
//                 </div>
//               </div>
//               <div className="space-y-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-blue-600 font-medium min-w-[100px]">ICU Type:</span>
//                   <span className="text-gray-800">{patient.ICUType ?? "N/A"}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className="text-blue-600 font-medium min-w-[100px]">Doctor:</span>
//                   <span className="text-gray-800">Dr. A.K. Sharma</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Vital Parameters Card */}
//         <div className="bg-white rounded-xl shadow-lg border border-blue-100 mb-6 overflow-hidden">
//           <div className="bg-blue-500 text-white px-6 py-4">
//             <div className="flex items-center gap-3">
//               <FaHeart className="text-xl" />
//               <h2 className="text-xl font-semibold">Vital Parameters</h2>
//             </div>
//           </div>
//           <div className="p-6">
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm border border-gray-300 rounded-md">
//                 <thead className="bg-blue-100 text-blue-900">
//                   <tr>
//                     <th className="border px-3 py-2">Parameter</th>
//                     <th className="border px-3 py-2">Value</th>
//                     <th className="border px-3 py-2">Parameter</th>
//                     <th className="border px-3 py-2">Value</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {parameterLabels.reduce<React.ReactNode[]>((rows, label, index) => {
//                     if (index % 2 === 0) {
//                       rows.push(
//                         <tr key={index} className="even:bg-gray-50">
//                           <td className="border px-3 py-1">{label}</td>
//                           <td className="border px-3 py-1">{patient[label] ?? "N/A"}</td>
//                           <td className="border px-3 py-1">{parameterLabels[index + 1] ?? ""}</td>
//                           <td className="border px-3 py-1">
//                             {parameterLabels[index + 1] ? patient[parameterLabels[index + 1]] ?? "N/A" : ""}
//                           </td>
//                         </tr>
//                       );
//                     }
//                     return rows;
//                   }, [])}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>

//         {/* Scoring Systems Card */}
//         <div className="bg-white rounded-xl shadow-lg border border-blue-100 mb-6 overflow-hidden">
//           <div className="bg-blue-500 text-white px-6 py-4">
//             <div className="flex items-center gap-3">
//               <FaClipboardList className="text-xl" />
//               <h2 className="text-xl font-semibold">Scoring Systems</h2>
//             </div>
//           </div>
//           <div className="p-6">
//             <div className="grid md:grid-cols-4 gap-4">
//               {[
//                 { name: "APACHE", value: patient.Apache },
//                 { name: "SAPS", value: patient.SAPS },
//                 { name: "SOFA", value: patient.SOFA },
//                 { name: "MPM", value: patient.MPM }
//               ].map((score) => (
//                 <div key={score.name} className="p-4 rounded-lg border border-blue-200 bg-blue-50 text-center">
//                   <div className="text-2xl font-bold text-blue-800">{score.value ?? "N/A"}</div>
//                   <div className="text-sm font-medium text-blue-600 mt-1">{score.name}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Prediction Result Card */}
//         <div className="bg-white rounded-xl shadow-lg border border-blue-100 mb-6 overflow-hidden">
//           <div className="bg-blue-500 text-white px-6 py-4">
//             <div className="flex items-center gap-3">
//               <FaChartLine className="text-xl" />
//               <h2 className="text-xl font-semibold">Prediction Result</h2>
//             </div>
//           </div>
//           <div className="p-8">
//             <div className="text-center">
//               <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 inline-block">
//                 <div className="text-3xl font-bold text-blue-800 mb-2">
//                   {patient.prediction ?? "80% chance of survival"}
//                 </div>
//                 <div className="text-blue-600 font-medium">Mortality Risk Assessment</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-center gap-4 pb-8">
//           <button
//             className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg shadow-lg transition flex items-center gap-2"
//             onClick={() => window.print()}
//           >
//             <FaPrint />
//             Print Report
//           </button>
//           <button
//             onClick={() => router.back()}
//             className="bg-white hover:bg-gray-50 text-blue-600 font-medium px-6 py-3 rounded-lg shadow-lg border border-blue-200 transition"
//           >
//             Back to List
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PatientPage;





