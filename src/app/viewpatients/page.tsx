import React from "react";
import Link from "next/link";

async function getData() {
  const res = await fetch("http://localhost:3000/api/viewpatientdata", {
    cache: "no-store",
  });
  if (!res.ok) {
    return [];
  }
  return res.json();
}

const Page = async () => {
  const data = await getData();

  return (
    <div>
      <h1>All Patients</h1>
      <ul>
        {data.length === 0 && <li>No patients found.</li>}
        {data.map((patient: any) => (
          <li key={patient._id}>
            <Link href={`/viewpatients/${patient._id}`}>
              {patient.patientname} - Age: {patient.age} - Gender: {patient.gender}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Page;