import { NextResponse } from "next/server";
// import connect from "@/utils/db";
// import Patient from "@/models/Patient";
import connect from "@/utils/db";
import Patient from "@/models/PatientZeroHours";

export const GET = async (req: Request, { params }: { params: { id: string } }) => {
  try {
    await connect();
    const patient = await Patient.findById(params.id);
    if (!patient) {
      return new NextResponse("Patient not found", { status: 404 });
    }
    return new NextResponse(JSON.stringify(patient), { status: 200 });
  } catch (err) {
    return new NextResponse("Database Error", { status: 500 });
  }
};



