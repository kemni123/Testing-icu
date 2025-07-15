// import { NextResponse } from "next/server";
// import fs from "fs";
// import path from "path";

// export async function GET() {
//   const dir = path.join(process.cwd(), "src/data/patientData");
//   const files = fs.readdirSync(dir);
//   const matchingPatients: string[] = [];

//   for (const file of files) {
//     if (!file.endsWith(".json")) continue;

//     const filePath = path.join(dir, file);
//     const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

//     let systolic: number | null = null;
//     let diastolic: number | null = null;
//     let map: number | null = null;

//     for (const entry of data) {
//       if (entry.Parameter === "SysABP" && !isNaN(entry.Value)) {
//         systolic = parseFloat(entry.Value);
//       }
//       if (entry.Parameter === "DiasABP" && !isNaN(entry.Value)) {
//         diastolic = parseFloat(entry.Value);
//       }
//       if (entry.Parameter === "MAP" && !isNaN(entry.Value)) {
//         map = parseFloat(entry.Value);
//       }
//     }

//     const hasBPIssue =
//       (systolic !== null && (systolic < 90 || systolic > 140)) ||
//       (diastolic !== null && (diastolic < 60 || diastolic > 90)) ||
//       (map !== null && (map < 70 || map > 100));

//     if (hasBPIssue) {
//       const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
//       if (idEntry?.Value) {
//         matchingPatients.push(idEntry.Value);
//       }
//     }
//   }

//   return NextResponse.json(matchingPatients);
// }
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const dir = path.join(process.cwd(), "src/data/patientData");
  const files = fs.readdirSync(dir);
  const matchingPatients: string[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;

    const filePath = path.join(dir, file);
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    // Get the first reading for each BP parameter
    const firstSystolicEntry = data.find((entry: any) => 
      entry.Parameter === "SysABP" && !isNaN(entry.Value)
    );
    const firstDiastolicEntry = data.find((entry: any) => 
      entry.Parameter === "DiasABP" && !isNaN(entry.Value)
    );
    const firstMapEntry = data.find((entry: any) => 
      entry.Parameter === "MAP" && !isNaN(entry.Value)
    );

    const systolic = firstSystolicEntry ? parseFloat(firstSystolicEntry.Value) : null;
    const diastolic = firstDiastolicEntry ? parseFloat(firstDiastolicEntry.Value) : null;
    const map = firstMapEntry ? parseFloat(firstMapEntry.Value) : null;

    const hasBPIssue =
      (systolic !== null && (systolic < 90 || systolic > 140)) ||
      (diastolic !== null && (diastolic < 60 || diastolic > 90)) ||
      (map !== null && (map < 70 || map > 100));

    if (hasBPIssue) {
      const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
      if (idEntry?.Value) {
        matchingPatients.push(idEntry.Value);
      }
    }
  }

  return NextResponse.json(matchingPatients);
}