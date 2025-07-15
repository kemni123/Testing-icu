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

//     const bunValues = data
//       .filter((entry: any) => entry.Parameter === "BUN" && !isNaN(entry.Value))
//       .map((entry: any) => parseFloat(entry.Value));

//     const hasKidneyIssue = bunValues.some((bun: number) => bun > 20);

//     if (hasKidneyIssue) {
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

    // Get only the FIRST BUN entry
    const firstBunEntry = data.find((entry: any) => 
      entry.Parameter === "BUN" && !isNaN(entry.Value)
    );

    const hasKidneyIssue = firstBunEntry ? parseFloat(firstBunEntry.Value) > 20 : false;

    if (hasKidneyIssue) {
      const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
      if (idEntry?.Value) {
        matchingPatients.push(idEntry.Value);
      }
    }
  }

  return NextResponse.json(matchingPatients);
}