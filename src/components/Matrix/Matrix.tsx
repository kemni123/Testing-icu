import React from "react";

interface Vital {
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
  classification?: string[];
}

interface MatrixProps {
  data: Vital[];
  onClassifyClick: (disease: string) => void;
  selectedDisease?: string | null;
  
}

const vitalLabels = [
  { key: "heartRate", label: "Heart Rate" },
  { key: "bloodPressure.systolic", label: "BP Systolic" },
  { key: "bloodPressure.diastolic", label: "BP Diastolic" },
  { key: "bloodPressure.map", label: "MAP" },
  { key: "respiratoryRate", label: "Resp. Rate" },
  { key: "bun", label: "BUN" },
  { key: "gcs", label: "GCS" },
  { key: "temperature", label: "Temp (°C)" },
];

function getValue(patient: Vital, key: string) {
  if (key.startsWith("bloodPressure.")) {
    const bpKey = key.split(".")[1];
    return patient.bloodPressure?.[bpKey as keyof typeof patient.bloodPressure] ?? "-";
  }
  return (patient as any)[key] ?? "-";
  
}
const Matrix: React.FC<MatrixProps> = ({ data, onClassifyClick, selectedDisease }) => {
  // console.log("Matrix component rendered with data:", data);

  return (
    <div className="w-full overflow-x-auto px-4 mt-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 text-center">
        Patient Vitals Matrix
      </h2>

      <h3 className="text-center text-md text-gray-700">
        {selectedDisease ? (
          <>
            Patients with{" "}
            <span className="font-bold text-blue-600">{selectedDisease}</span>
          </>
        ) : (
          <span className="font-semibold text-gray-800">Top {data.length} Patients</span>
        )}
      </h3>

     {selectedDisease && (
  <p className="text-center text-sm text-gray-500 mt-1 mb-6">
    Total {data.length} patient{data.length !== 1 && "s"}
  </p>
)}

      <div className="min-w-[900px] rounded-xl overflow-hidden shadow-lg border border-gray-300 mt-3">
        <table className="min-w-full bg-white">
          <thead className="bg-blue-100">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-center border-b">S.No.</th>
              <th className="px-4 py-3 text-sm font-semibold text-left border-b">Patient ID</th>
              {vitalLabels.map((vital) => (
                <th
                  key={vital.key}
                  className="px-4 py-3 text-sm font-semibold text-center border-b"
                >
                  {vital.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {data.map((patient, index) => (
              <tr
                key={patient.recordID}
                className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-blue-50`}
              >
                <td className="px-4 py-3 border-b text-center font-medium">{index + 1}</td>
                <td className="px-4 py-3 border-b font-mono whitespace-nowrap">
                  {patient.recordID}
                </td>
                {vitalLabels.map((vital) => (
                  <td key={vital.key} className="px-4 py-3 border-b text-center">
                    {getValue(patient, vital.key)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Matrix;
