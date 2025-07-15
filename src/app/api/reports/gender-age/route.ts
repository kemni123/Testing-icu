import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const dir = path.join(process.cwd(), "src/data/patientData");
  const files = fs.readdirSync(dir);

  const patients: any[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;
    const filePath = path.join(dir, file);
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    const patient: any = {
      RecordID: null,
      Age: null,
      Gender: null,
      ICUType: null,
    };

    for (const entry of data) {
      if (entry.Parameter === "RecordID") patient.RecordID = entry.Value;
      if (entry.Parameter === "Age") patient.Age = parseInt(entry.Value);
      if (entry.Parameter === "Gender") patient.Gender = entry.Value;
      if (entry.Parameter === "ICUType") patient.ICUType = entry.Value;
    }

    if (patient.RecordID && patient.Gender !== null && patient.Age !== null) {
      patients.push(patient);
    }
  }

  const genderCount = {
    male: patients.filter((p) => p.Gender === "1").length,
    female: patients.filter((p) => p.Gender === "0").length,
    unknown: patients.filter((p) => p.Gender !== "0" && p.Gender !== "1").length,
  };

  const ageBuckets = Array(10).fill(0); // 0–9, 10–19, ..., 90–99

  for (const p of patients) {
    if (typeof p.Age === "number" && p.Age >= 0) {
      const bucketIndex = Math.min(Math.floor(p.Age / 10), 9); // cap at 90–99
      ageBuckets[bucketIndex]++;
    }
  }

  return NextResponse.json({
    patients,
    genderCount,
    ageDistribution: ageBuckets,
  });
}
