// // src/app/api/brain/route.ts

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

//     const gcsValues = data
//       .filter((entry: any) => entry.Parameter === "GCS" && !isNaN(entry.Value))
//       .map((entry: any) => parseFloat(entry.Value));

//     const hasBrainIssue = gcsValues.some((gcs: number) => gcs < 15);

//     if (hasBrainIssue) {
//       const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
//       if (idEntry?.Value) {
//         matchingPatients.push(idEntry.Value);
//       }
//     }
//   }

//   return NextResponse.json(matchingPatients);
// }
// src/app/api/brain/route.ts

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

    // Get only the FIRST GCS entry
    const firstGcsEntry = data.find((entry: any) => 
      entry.Parameter === "GCS" && !isNaN(entry.Value)
    );

    const hasBrainIssue = firstGcsEntry ? parseFloat(firstGcsEntry.Value) < 15 : false;

    if (hasBrainIssue) {
      const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
      if (idEntry?.Value) {
        matchingPatients.push(idEntry.Value);
      }
    }
  }

  return NextResponse.json(matchingPatients);
}
