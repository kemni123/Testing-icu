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

//     const respRates = data
//       .filter((entry: any) => entry.Parameter === "RespRate" && !isNaN(entry.Value))
//       .map((entry: any) => parseFloat(entry.Value));

//     const hasLungIssue = respRates.some(
//       (rr: number) => rr < 12 || rr > 20
//     );

//     if (hasLungIssue) {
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

    // Get only the FIRST Respiratory Rate entry
    const firstRespRateEntry = data.find((entry: any) => 
      entry.Parameter === "RespRate" && !isNaN(entry.Value)
    );

    const hasLungIssue = firstRespRateEntry ? 
      (parseFloat(firstRespRateEntry.Value) < 12 || parseFloat(firstRespRateEntry.Value) > 20) : false;

    if (hasLungIssue) {
      const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
      if (idEntry?.Value) {
        matchingPatients.push(idEntry.Value);
      }
    }
  }

  return NextResponse.json(matchingPatients);
}