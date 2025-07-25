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
      console.error(` Failed to parse ${file}:`, err);
      continue;
    }

    // Find all glucose entries and sort by time
    const glucoseEntries = data
      .filter((entry: any) => entry.Parameter?.toLowerCase() === "glucose" && !isNaN(parseFloat(entry.Value)))
      .sort((a: any, b: any) => {
        const [ah, am] = a.Time.split(":").map(Number);
        const [bh, bm] = b.Time.split(":").map(Number);
        return ah * 60 + am - (bh * 60 + bm);
      });

    if (glucoseEntries.length === 0) continue;

    const firstGlucose = parseFloat(glucoseEntries[0].Value);
    if (firstGlucose >= 0) {
      const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
      if (idEntry?.Value) matchingPatients.push(idEntry.Value.toString());
    }
  }

  return NextResponse.json(matchingPatients);
}
