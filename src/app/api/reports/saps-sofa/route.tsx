import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const filePath = path.join(process.cwd(), "src/data/outcome-a.json");
  const rawData = fs.readFileSync(filePath, "utf-8");
  const sapssofa = JSON.parse(rawData);

  return NextResponse.json(sapssofa);
}
