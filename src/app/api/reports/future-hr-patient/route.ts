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

//     // Get only the FIRST heart rate entry
//     const firstHeartRateEntry = data.find((entry: any) => 
//       entry.Parameter === "HR" && !isNaN(entry.Value)
//     );

//     if (firstHeartRateEntry) {
//       const firstHeartRate = parseFloat(firstHeartRateEntry.Value);
//       const hasHeartIssue = firstHeartRate > 60 && firstHeartRate < 70 || firstHeartRate>90 &&firstHeartRate < 100;

//       if (hasHeartIssue) {
//         const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
//         if (idEntry?.Value) matchingPatients.push(idEntry.Value);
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
    let data;
    try {
      data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    } catch (err) {
      console.error(`❌ Failed to parse ${file}:`, err);
      continue;
    }

    // Find the first HR value based on time
    const hrEntries = data
      .filter((entry: any) => entry.Parameter === "HR" && !isNaN(parseFloat(entry.Value)))
      .sort((a: any, b: any) => {
        // Sort by time (HH:MM)
        const [ah, am] = a.Time.split(":").map(Number);
        const [bh, bm] = b.Time.split(":").map(Number);
        return ah * 60 + am - (bh * 60 + bm);
      });

    if (hrEntries.length === 0) continue;

    const firstHR = parseFloat(hrEntries[0].Value);
    const isAtRisk = (firstHR >= 60 && firstHR <= 70) || (firstHR >= 90 && firstHR <= 100);

    if (isAtRisk) {
      const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
      if (idEntry?.Value) matchingPatients.push(idEntry.Value.toString());
    }
  }

  return NextResponse.json(matchingPatients);
}
