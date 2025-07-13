import fs from "fs";
import path from "path";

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
function classifyPatient(vital: Omit<PatientVital, "classification">): string[] {
  const conditions: string[] = [];

  if (vital.heartRate !== null && (vital.heartRate < 60 || vital.heartRate > 100)) {
    conditions.push("Heart Disease");
  }

  if (
    (vital.bloodPressure.systolic !== null && (vital.bloodPressure.systolic < 90 || vital.bloodPressure.systolic > 140)) ||
    (vital.bloodPressure.diastolic !== null && (vital.bloodPressure.diastolic < 60 || vital.bloodPressure.diastolic > 90)) ||
    (vital.bloodPressure.map !== null && (vital.bloodPressure.map < 70 || vital.bloodPressure.map > 100))
  ) {
    conditions.push("Blood Pressure");
  }

  if (vital.respiratoryRate !== null && (vital.respiratoryRate < 12 || vital.respiratoryRate > 20)) {
    conditions.push("Lung Disease");
  }

  if (vital.bun !== null && vital.bun > 20) {
    conditions.push("Kidney Disease");
  }

  if (vital.gcs !== null && vital.gcs < 15) {
    conditions.push("Brain Disease");
  }

  return conditions;
}



export function loadAllPatients(): PatientVital[] {
  // ✅ Fix the path here
  const folderPath = path.join(process.cwd(), "src", "data", "patientData");

  if (!fs.existsSync(folderPath)) {
    console.warn("⚠️ Folder not found:", folderPath);
    return [];
  }

  const files = fs.readdirSync(folderPath).filter((file) => file.endsWith(".json"));

  const patients: PatientVital[] = [];

  for (const fileName of files) {
    const fullPath = path.join(folderPath, fileName);
    const content = JSON.parse(fs.readFileSync(fullPath, "utf-8"));

    const map: Omit<PatientVital, "classification"> = {
      recordID: "",
      heartRate: null,
      bloodPressure: { systolic: null, diastolic: null, map: null },
      respiratoryRate: null,
      bun: null,
      gcs: null,
      temperature: null,
    };

    for (const row of content) {
      if (row.Parameter === "RecordID") map.recordID = row.Value;
      if (row.Parameter === "HR" && map.heartRate === null) map.heartRate = Number(row.Value);
      if (row.Parameter === "NISysABP" && map.bloodPressure.systolic === null) map.bloodPressure.systolic = Number(row.Value);
      if (row.Parameter === "NIDiasABP" && map.bloodPressure.diastolic === null) map.bloodPressure.diastolic = Number(row.Value);
      if (row.Parameter === "NIMAP" && map.bloodPressure.map === null) map.bloodPressure.map = Number(row.Value);
      if (row.Parameter === "RespRate" && map.respiratoryRate === null) map.respiratoryRate = Number(row.Value);
      if (row.Parameter === "BUN" && map.bun === null) map.bun = Number(row.Value);
      if (row.Parameter === "GCS" && map.gcs === null) map.gcs = Number(row.Value);
      if (row.Parameter === "Temp" && map.temperature === null) map.temperature = Number(row.Value);
    }

    patients.push({
      ...map,
      classification: classifyPatient(map),
    });
  }

  return patients;
}
