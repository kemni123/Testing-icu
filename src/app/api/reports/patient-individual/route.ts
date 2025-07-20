import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const EXCLUDE_PARAMS = new Set([
  "RecordID", "Age", "Gender", "Height", "Weight", "ICUType"
]);

export async function GET() {
  const dir = path.join(process.cwd(), "src/data/patientData");
  const files = fs.readdirSync(dir);
  const patientVitals: {
    id: string;
    parameters: Record<string, number>;
    age?: number;
    gender?: string;
    height?: number;
    weight?: number;
    icuType?: string;
  }[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;

    const filePath = path.join(dir, file);
    let data;
    try {
      data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    } catch (error) {
      console.error(`❌ Failed to read ${file}:`, error);
      continue;
    }

    const firstHourEntries = data.filter((entry: any) => {
      const [h] = entry.Time?.split(":").map(Number) || [99];
      return h < 1 && entry.Parameter && entry.Value && !isNaN(entry.Value);
    });

    const parameterMap: Record<string, number> = {};
    for (const entry of firstHourEntries) {
      const value = parseFloat(entry.Value);
      if (!isNaN(value) && !EXCLUDE_PARAMS.has(entry.Parameter)) {
        parameterMap[entry.Parameter] = value;
      }
    }

    const getValue = (param: string) =>
      data.find((e: any) => e.Parameter === param)?.Value;

    const id = getValue("RecordID");
    if (id && Object.keys(parameterMap).length > 0) {
      patientVitals.push({
        id: id.toString(),
        parameters: parameterMap,
        age: parseFloat(getValue("Age")) || undefined,
        gender: getValue("Gender") === "0" ? "Female" : "Male",
        height: parseFloat(getValue("Height")) || undefined,
        weight: parseFloat(getValue("Weight")) || undefined,
        icuType: getValue("ICUType"),
      });
    }
  }

  return NextResponse.json(patientVitals);
}
