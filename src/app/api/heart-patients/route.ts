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

    const heartRates = data
      .filter((entry: any) => entry.Parameter === "HR" && !isNaN(entry.Value))
      .map((entry: any) => parseFloat(entry.Value));

const hasHeartIssue = heartRates.some((hr: number) => hr < 60 || hr > 100);

    if (hasHeartIssue) {
      const idEntry = data.find((entry: any) => entry.Parameter === "RecordID");
      if (idEntry?.Value) matchingPatients.push(idEntry.Value);
    }
  }

  return NextResponse.json(matchingPatients);
}
