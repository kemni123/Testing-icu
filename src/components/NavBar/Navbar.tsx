// import React from 'react';
// import logo from "@/assets/logo.png";
// import Link from "next/link";
// import Image from 'next/image';

// const Navbar = () => {
//   return (
//     <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      
//       <div className="flex items-center gap-4 cursor-pointer">
//         <Link href="/">
//         <Image
//           src={logo}
//           alt="Logo"
//           width={60}
//           height={60}
//           className="rounded-full shadow-md hover:scale-105 transition duration-300"
//         />
//         </Link>
        
//       </div>

//       <div className="space-x-4">
//         <Link
//           href="#about"
//           className="text-purple-700 border-2 border-purple-400 px-5 py-2 rounded-full font-semibold shadow-sm hover:bg-purple-100 hover:text-purple-900 hover:shadow-md transition duration-300 ease-in-out transform hover:scale-105"
//         >
//           About
//         </Link>

//         <Link
//           href="/dashboard"
//           className="text-white bg-purple-700 px-5 py-2 rounded-full font-semibold shadow-sm hover:bg-purple-800 hover:shadow-md transition duration-300 ease-in-out transform hover:scale-105"
//         >
//           Dashboard
//         </Link>
//         <Link
//           href="/viewpatients"
//           className="text-white bg-purple-600 px-5 py-2 rounded-full font-semibold shadow-sm hover:bg-pink-300 hover:shadow-md transition duration-300 ease-in-out transform hover:scale-105"
//         >
//           View
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/logo.png";
import {
  FaInfoCircle,
  FaTachometerAlt,
  FaUsers,
} from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3">
        <Image
          src={logo}
          alt="Logo"
          width={50}
          height={50}
          className="rounded-full hover:scale-105 transition-transform duration-300"
        />
        <span className="text-lg font-bold text-gray-800 tracking-tight hidden sm:inline">
          ICUMP
        </span>
      </Link>

      {/* Nav Links */}
      <div className="flex gap-3 items-center">
        <Link
          href="#about"
          className="flex items-center gap-2 text-blue-700 hover:text-blue-900 px-4 py-2 rounded-md font-medium transition duration-200 border border-blue-300 hover:bg-blue-50 shadow-sm"
        >
          <FaInfoCircle />
          <span className="hidden sm:inline">About</span>
        </Link>

        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-white bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md font-medium shadow-sm transition duration-200"
        >
          <FaTachometerAlt />
          <span className="hidden sm:inline">Dashboard</span>
        </Link>

        <Link
          href="/viewpatients"
          className="flex items-center gap-2 text-white bg-black hover:bg-gray-800 px-4 py-2 rounded-md font-medium shadow-sm transition duration-200"
        >
          <FaUsers />
          <span className="hidden sm:inline">View</span>
        </Link>
        <Link
          href="/reports"
          className="flex items-center gap-2 text-white bg-blue-900 hover:bg-blue-800 px-4 py-2 rounded-md font-medium shadow-sm transition duration-200"
        >
          <FaUsers />
          <span className="hidden sm:inline">Reports</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
