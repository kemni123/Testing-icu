// src/app/api/reports/length-of-stay/route.ts

import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function GET() {
  const filePath = path.join(process.cwd(), "src/data/outcome-a.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(raw);

  const filtered = data.filter((p: any) => p.Length_of_stay >= 0);

  return NextResponse.json(filtered);
}
