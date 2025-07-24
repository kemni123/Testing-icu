import { NextResponse } from "next/server";
// import connect from "@/utils/db";
// import Patient from "@/models/Patient";

import connect from "@/utils/db";
import Patient from "@/models/PatientZeroHours";


export const GET = async () => {
  try {
    await connect();
    const patients = await Patient.find();
    return new NextResponse(JSON.stringify(patients), { status: 200 });
  } catch (err) {
    return new NextResponse("Database Error", { status: 500 });
  }
};