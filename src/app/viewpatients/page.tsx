// "use client";

// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { FaSearch, FaSort, FaUserMd } from "react-icons/fa";

// const Page = () => {
//   const [data, setData] = useState([]);
//   const [searchName, setSearchName] = useState("");
//   const [searchId, setSearchId] = useState("");
//   const [genderFilter, setGenderFilter] = useState("all");
//   const [filteredData, setFilteredData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [sortOption, setSortOption] = useState("");
//   const patientsPerPage = 8;
//   const router = useRouter();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // const res = await fetch("/api/viewpatientdata", { cache: "no-store" });
//         const res = await fetch("/api/viewpatientdata2", { cache: "no-store" });
//         const jsonData = await res.json();
//         console.log(res);

//         setData(jsonData);
//         setFilteredData(jsonData);
//       } catch (err) {
//         console.error("Failed to fetch data");
//       }
//     };
//     fetchData();
//   }, []);

//   const applySearchAndSort = (nameTerm: string, idTerm: string, sort: string, gender: string) => {
//     let filtered = data.filter((patient: any) =>
//       patient.patientname.toLowerCase().includes(nameTerm) &&
//       patient._id.toLowerCase().includes(idTerm) &&
//       (gender === "all" || patient.gender.toLowerCase() === gender)
//     );

//     // switch (sort) {
//     //   case "name-asc":
//     //     filtered.sort((a: any, b: any) => a.patientname.localeCompare(b.patientname));
//     //     break;
//     //   case "name-desc":
//     //     filtered.sort((a: any, b: any) => b.patientname.localeCompare(a.patientname));
//     //     break;
//     //   case "age-asc":
//     //     filtered.sort((a: any, b: any) => a.age - b.age);
//     //     break;
//     //   case "age-desc":
//     //     filtered.sort((a: any, b: any) => b.age - a.age);
//     //     break;
//     // }

//     setFilteredData(filtered);
//   };

//   const handleSearchName = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const term = e.target.value.toLowerCase();
//     setSearchName(term);
//     applySearchAndSort(term, searchId, sortOption, genderFilter);
//     setCurrentPage(1);
//   };

//   const handleSearchId = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const term = e.target.value.toLowerCase();
//     setSearchId(term);
//     applySearchAndSort(searchName, term, sortOption, genderFilter);
//     setCurrentPage(1);
//   };

//   const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const option = e.target.value;
//     setSortOption(option);
//     applySearchAndSort(searchName, searchId, option, genderFilter);
//   };

//   const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const selectedGender = e.target.value;
//     setGenderFilter(selectedGender);
//     applySearchAndSort(searchName, searchId, sortOption, selectedGender);
//     setCurrentPage(1);
//   };

//   const totalPages = Math.ceil(filteredData.length / patientsPerPage);
//   const startIndex = (currentPage - 1) * patientsPerPage;
//   const currentPatients = filteredData.slice(startIndex, startIndex + patientsPerPage);

//   const handlePageChange = (page: number) => {
//     if (page >= 1 && page <= totalPages) {
//       setCurrentPage(page);
//     }
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen p-6 max-w-7xl mx-auto font-sans">

//       {/* Heading with icon */}
//       <div className="flex items-center justify-center bg-white shadow-md rounded-xl py-5 px-6 mb-8">
//         <div className="flex items-center gap-4">
//           <div className="bg-blue-100 text-blue-700 rounded-full p-3 shadow">
//             <FaUserMd className="text-xl" />
//           </div>
//           <h1 className="text-4xl font-bold text-blue-800">All Patients</h1>
//         </div>
//       </div>

//       {/* Filters: Search + Sort + Gender */}
//       <div className="grid md:grid-cols-4 gap-4 mb-6">

//         {/* Search by ID */}
//         <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 shadow-sm">
//           <FaSearch className="text-blue-500" />
//           <input
//             type="text"
//             value={searchId}
//             onChange={handleSearchId}
//             placeholder="Search by Patient ID"
//             className="flex-1 outline-none bg-transparent text-gray-700"
//           />
//         </div>

//         {/* Search by Name */}
//         <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 shadow-sm">
//           <FaSearch className="text-blue-500" />
//           <input
//             type="text"
//             value={searchName}
//             onChange={handleSearchName}
//             placeholder="Search by Patient Name"
//             className="flex-1 outline-none bg-transparent text-gray-700"
//           />
//         </div>

//         {/* Sort Option */}
//         <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 shadow-sm">
//           <FaSort className="text-blue-500" />
//           <select
//             value={sortOption}
//             onChange={handleSortChange}
//             className="flex-1 outline-none bg-transparent text-gray-700"
//           >
//             <option value="">Sort By</option>
//             <option value="name-asc">Name (A → Z)</option>
//             <option value="name-desc">Name (Z → A)</option>
//             <option value="age-asc">Age (Low → High)</option>
//             <option value="age-desc">Age (High → Low)</option>
//           </select>
//         </div>

//         {/* Gender Filter */}
//         <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 shadow-sm">
//           <FaUserMd className="text-blue-500" />
//           <select
//             value={genderFilter}
//             onChange={handleGenderChange}
//             className="flex-1 outline-none bg-transparent text-gray-700"
//           >
//             <option value="all">All Genders</option>
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//           </select>
//         </div>
//       </div>

//       {/* Patient Table */}
//       {currentPatients.length === 0 ? (
//         <p className="text-center text-gray-500">No patients found.</p>
//       ) : (
//         <div className="overflow-x-auto rounded-lg shadow border border-blue-100 bg-white">
//           <table className="w-full text-sm text-left border-collapse">
//             <thead className="bg-blue-100 text-blue-900 uppercase text-sm">
//               <tr>
//                 <th className="px-6 py-3 border-b">Patient ID</th>
//                 <th className="px-6 py-3 border-b">Name</th>
//                 <th className="px-6 py-3 border-b">Age</th>
//                 <th className="px-6 py-3 border-b">Gender</th>
//               </tr>
//             </thead>
//             <tbody>
//               {currentPatients.map((patient: any, index: number) => (
//                 <tr
//                   key={patient._id}
//                   onClick={() => router.push(`/viewpatients/${patient._id}`)}
//                   className={`cursor-pointer transition hover:bg-blue-50 ${
//                     index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                   }`}
//                 >
//                   <td className="px-6 py-4 border-b">{patient._id}</td>
//                   <td className="px-6 py-4 border-b">{patient.patientname}</td>
//                   <td className="px-6 py-4 border-b">{patient.age}</td>
//                   <td className="px-6 py-4 border-b capitalize">{patient.gender}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Pagination */}
//       {totalPages > 1 && (
//         <div className="flex justify-center items-center gap-2 mt-6 text-sm">
//           <button
//             onClick={() => handlePageChange(1)}
//             disabled={currentPage === 1}
//             className="px-3 py-1 border rounded hover:bg-blue-100 disabled:opacity-50"
//           >
//             {"<<"}
//           </button>
//           <button
//             onClick={() => handlePageChange(currentPage - 1)}
//             disabled={currentPage === 1}
//             className="px-3 py-1 border rounded hover:bg-blue-100 disabled:opacity-50"
//           >
//             {"<"}
//           </button>
//           <span className="px-4">
//             Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
//           </span>
//           <button
//             onClick={() => handlePageChange(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className="px-3 py-1 border rounded hover:bg-blue-100 disabled:opacity-50"
//           >
//             {">"}
//           </button>
//           <button
//             onClick={() => handlePageChange(totalPages)}
//             disabled={currentPage === totalPages}
//             className="px-3 py-1 border rounded hover:bg-blue-100 disabled:opacity-50"
//           >
//             {">>"}
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Page;


// // "use client";

// // import React, { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";

// // const Page = () => {
// //   const [data, setData] = useState([]);

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const res = await fetch("/api/viewpatientdata2", { cache: "no-store" });
// //         const jsonData = await res.json();
// //         setData(jsonData);
// //       } catch (err) {
// //         console.error("Failed to fetch data");
// //       }
// //     };
// //     fetchData();
// //   }, []);

// //   return (
// //     <div>
// //       <h2>PatientZeroHours Data</h2>
// //       <ul>
// //         {data.map((patient: any) => (
// //           <li key={patient._id}>
// //             RecordID: {patient.RecordID}, Age: {patient.Age}, Gender: {patient.Gender === 1 ? "Male" : "Female"}
// //           </li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // };

// // export default Page;

"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaSearch, FaSort, FaUserMd } from "react-icons/fa";

const Page = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");
  const [searchId, setSearchId] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const [filteredData, setFilteredData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("");
  const patientsPerPage = 8;
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // const res = await fetch("/api/viewpatientdata", { cache: "no-store" });
        const res = await fetch("/api/viewpatientdata2", { cache: "no-store" });
        const jsonData = await res.json();
        
        console.log("Response status:", res.status);
        console.log("Response data:", jsonData);
        console.log("Data length:", jsonData.length);
        
        if (jsonData.length > 0) {
          console.log("First patient:", jsonData[0]);
        }

        setData(jsonData);
        setFilteredData(jsonData);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch data:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const applySearchAndSort = (nameTerm: string, idTerm: string, sort: string, gender: string) => {
    const filtered = data.filter((patient: any) => {
      const patientGender = patient.Gender === 1 ? "male" : patient.Gender === 0 ? "female" : "unknown";
      
      return String(patient.RecordID || '').toLowerCase().includes(nameTerm) &&
        String(patient._id || '').toLowerCase().includes(idTerm) &&
        (gender === "all" || patientGender === gender);
    });

    // switch (sort) {
    //   case "name-asc":
    //     filtered.sort((a: any, b: any) => a.patientname.localeCompare(b.patientname));
    //     break;
    //   case "name-desc":
    //     filtered.sort((a: any, b: any) => b.patientname.localeCompare(a.patientname));
    //     break;
    //   case "age-asc":
    //     filtered.sort((a: any, b: any) => a.age - b.age);
    //     break;
    //   case "age-desc":
    //     filtered.sort((a: any, b: any) => b.age - a.age);
    //     break;
    // }

    setFilteredData(filtered);
  };

  const handleSearchName = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchName(term);
    applySearchAndSort(term, searchId, sortOption, genderFilter);
    setCurrentPage(1);
  };

  const handleSearchId = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchId(term);
    applySearchAndSort(searchName, term, sortOption, genderFilter);
    setCurrentPage(1);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const option = e.target.value;
    setSortOption(option);
    applySearchAndSort(searchName, searchId, option, genderFilter);
  };

  const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedGender = e.target.value;
    setGenderFilter(selectedGender);
    applySearchAndSort(searchName, searchId, sortOption, selectedGender);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredData.length / patientsPerPage);
  const startIndex = (currentPage - 1) * patientsPerPage;
  const currentPatients = filteredData.slice(startIndex, startIndex + patientsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6 max-w-7xl mx-auto font-sans">

      {/* Heading with icon */}
      <div className="flex items-center justify-center bg-white shadow-md rounded-xl py-5 px-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 text-blue-700 rounded-full p-3 shadow">
            <FaUserMd className="text-xl" />
          </div>
          <h1 className="text-4xl font-bold text-blue-800">All Patients</h1>
        </div>
      </div>

      {/* Filters: Search + Sort + Gender */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">

        {/* Search by ID */}
        <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 shadow-sm">
          <FaSearch className="text-blue-500" />
          <input
            type="text"
            value={searchId}
            onChange={handleSearchId}
            placeholder="Search by Patient ID"
            className="flex-1 outline-none bg-transparent text-gray-700"
          />
        </div>

        {/* Search by Name */}
        <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 shadow-sm">
          <FaSearch className="text-blue-500" />
          <input
            type="text"
            value={searchName}
            onChange={handleSearchName}
            placeholder="Search by Record ID"
            className="flex-1 outline-none bg-transparent text-gray-700"
          />
        </div>

        {/* Sort Option */}
        <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 shadow-sm">
          <FaSort className="text-blue-500" />
          <select
            value={sortOption}
            onChange={handleSortChange}
            className="flex-1 outline-none bg-transparent text-gray-700"
          >
            <option value="">Sort By</option>
            <option value="name-asc">Name (A → Z)</option>
            <option value="name-desc">Name (Z → A)</option>
            <option value="age-asc">Age (Low → High)</option>
            <option value="age-dsc">Age (High → Low)</option>
          </select>
        </div>

        {/* Gender Filter */}
        <div className="flex items-center gap-2 bg-white border border-blue-200 rounded-lg px-3 py-2 shadow-sm">
          <FaUserMd className="text-blue-500" />
          <select
            value={genderFilter}
            onChange={handleGenderChange}
            className="flex-1 outline-none bg-transparent text-gray-700"
          >
            <option value="all">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      {/* Patient Table */}
      {loading ? (
        <p className="text-center text-gray-500">Loading patients...</p>
      ) : currentPatients.length === 0 ? (
        <div className="text-center text-gray-500">
          <p>No patients found.</p>
          <p className="text-sm">Total patients loaded: {data.length}</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow border border-blue-100 bg-white">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-blue-100 text-blue-900 uppercase text-sm">
              <tr>
                <th className="px-6 py-3 border-b">Patient ID</th>
                <th className="px-6 py-3 border-b">Record ID</th>
                <th className="px-6 py-3 border-b">Age</th>
                <th className="px-6 py-3 border-b">Gender</th>
              </tr>
            </thead>
            <tbody>
              {currentPatients.map((patient: any, index: number) => (
                <tr
                  key={patient._id}
                  onClick={() => router.push(`/viewpatients/${patient._id}`)}
                  className={`cursor-pointer transition hover:bg-blue-50 ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  }`}
                >
                  <td className="px-6 py-4 border-b">{patient._id}</td>
                  <td className="px-6 py-4 border-b">{patient.RecordID}</td>
                  <td className="px-6 py-4 border-b">{patient.Age}</td>
                  <td className="px-6 py-4 border-b capitalize">
                    {patient.Gender === 1 ? "Male" : patient.Gender === 0 ? "Female" : "Unknown"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6 text-sm">
          <button
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded hover:bg-blue-100 disabled:opacity-50"
          >
            {"<<"}
          </button>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded hover:bg-blue-100 disabled:opacity-50"
          >
            {"<"}
          </button>
          <span className="px-4">
            Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded hover:bg-blue-100 disabled:opacity-50"
          >
            {">"}
          </button>
          <button
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded hover:bg-blue-100 disabled:opacity-50"
          >
            {">>"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Page;