import React from "react";

async function getPatient(id: string) {
  const res = await fetch(`http://localhost:3000/api/viewpatientdata/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch patient");
  }
  return res.json();
}

const parameterLabels = [
  "Albumin", "ALP", "ALT", "AST", "Bilirubin", "BUN", "Cholesterol", "Cereatinine", "DiasABP", "FiO2", "GCS", "Glucose",
  "HCO3", "HCT", "K", "Lactate", "Magnesium", "MAP", "MechVent", "Na", "NIDiasABP", "NIMAP", "NISystABP", "Platelets",
  "pH", "RespRate", "SaO2", "SysABP", "Temp", "TropoI", "TropT", "Urine", "WBC", "ICUType"
];

const PatientPage = async ({ params }: { params: { id: string } }) => {
  const patient = await getPatient(params.id);

  return (
    <div className="max-w-5xl mx-auto p-8 bg-white text-black font-sans shadow-lg rounded-lg border border-gray-300">
      <h1 className="text-3xl text-center font-bold text-blue-800 mb-8 tracking-wide">
        Patient Medical Report
      </h1>

      {/* Basic Info */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Patient Information</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div><strong>Patient ID:</strong> {patient._id}</div>
          <div><strong>ICU Type:</strong> {patient.ICUType ?? "N/A"}</div>
          <div><strong>Patient Name:</strong> {patient.patientname}</div>
          <div><strong>Age:</strong> {patient.age}</div>
          <div><strong>Gender:</strong> {patient.gender}</div>
          {/* <div><strong>Date/Time:</strong> {new Date(patient.createdAt).toLocaleString()}</div> */}
          {/* <div><strong>Doctor:</strong> Dr. A.K. Sharma</div> */}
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

      {/* Print Button */}
      <div className="text-center mt-8">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded shadow-sm transition"
        >
          Print Report
        </button>
      </div>
    </div>
  );
};

export default PatientPage;



