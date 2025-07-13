import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const dir = path.join(process.cwd(), "src/data/patientData");
  const files = fs.readdirSync(dir);
  const allPatients: any[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;
    const filePath = path.join(dir, file);
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    const flat: any = {
      RecordID: null,
      Age: null,
      Gender: null,
      ICUType: null,
      heartRate: null
    };

    for (const entry of data) {
      if (entry.Parameter === "RecordID") flat.RecordID = entry.Value;
      if (entry.Parameter === "Age") flat.Age = entry.Value;
      if (entry.Parameter === "Gender") flat.Gender = entry.Value;
      if (entry.Parameter === "ICUType") flat.ICUType = entry.Value;
      if (entry.Parameter === "HR") flat.heartRate = parseFloat(entry.Value);
    }

    if (flat.RecordID) allPatients.push(flat);
  }

  return NextResponse.json(allPatients);
}
