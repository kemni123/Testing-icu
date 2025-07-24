// import { FaUserDoctor } from "react-icons/fa6";

// export default function DoctorInfoCard() {
//   return (
//     <div className="flex justify-center mt-10">
//       <div className="bg-white w-full max-w-4xl p-8 rounded-2xl shadow-md border border-gray-200">
//         <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center gap-3">
//           <FaUserDoctor className="text-blue-600 text-xl" />
//           Doctor Information
//         </h3>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-center">
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2 text-center">
//               Doctor ID
//             </label>
//             <input
//               type="text"
//               placeholder="Enter Doctor ID"
//               className="w-full text-center px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2 text-center">
//               Doctor Name
//             </label>
//             <input
//               type="text"
//               placeholder="Enter Doctor Name"
//               className="w-full text-center px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { FaUserDoctor } from "react-icons/fa6";

const doctorList = [
  { id: "dr-smith", name: "Dr. John Smith" },
  { id: "dr-gupta", name: "Dr. Rina Gupta" },
  { id: "dr-patel", name: "Dr. Arjun Patel" },
  { id: "dr-chen", name: "Dr. Li Chen" },
  { id: "dr-khan", name: "Dr. Ayesha Khan" },
];

export default function DoctorInfoCard() {
  return (
    <div className="flex justify-center mt-12 px-4">
      <div className="bg-white w-full max-w-4xl p-10 rounded-2xl shadow-lg border border-gray-200">
        {/* Header */}
        <h3 className="text-3xl font-semibold text-gray-800 mb-10 text-center flex items-center justify-center gap-4">
          <FaUserDoctor className="text-blue-600 text-2xl" />
          Doctor Information
        </h3>

        {/* Dropdown */}
        <div className="flex justify-center">
          <div className="w-full sm:w-2/3 md:w-1/2">
            <label className="block text-sm font-semibold text-black mb-1 text-center">
              Select Doctor
            </label>
            <select
              className="w-full text-center px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              defaultValue=""
            >
              <option value="" disabled>
                -- Choose a doctor --
              </option>
              {doctorList.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
