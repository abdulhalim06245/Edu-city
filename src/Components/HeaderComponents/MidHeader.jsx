"use client";

import React from "react";
import { FiSearch } from "react-icons/fi";
import { CgMenuGridR } from "react-icons/cg";
import { IoIosArrowDown } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";

const MidHeader = ({ openMenu }) => {
  return (
    <div className="flex items-center justify-between container mx-auto px-6 lg:px-12 max-w-[1424px] py-4">

      {/* Logo */}
      <div className="flex items-center gap-1">
        <img src="https://html.rrdevs.net/edcare/assets/img/favicon.png" alt="" />
        <p className="text-3xl">
          <span className="font-bold">Edu</span>City
        </p>
      </div>

      {/* Desktop Search Bar */}
      <div className="hidden lg:block">
        <div className="flex items-center bg-white shadow-sm rounded-full px-5 py-3 w-[700px] gap-4">
          <button className="flex items-center gap-2 text-gray-700 font-medium">
            <CgMenuGridR className="text-xl" />
            Categories <IoIosArrowDown className="text-lg" />
          </button>

          <div className="h-6 w-px bg-gray-300"></div>

          <input
            type="text"
            placeholder="Search here..."
            className="flex-1 outline-none text-gray-600"
          />

          <button className="flex items-center gap-2 bg-teal-500 text-white px-5 py-2 rounded-full font-medium hover:bg-teal-600 transition">
            <FiSearch />
            Search
          </button>
        </div>
      </div>

      {/* Desktop Buttons */}
      <div className="hidden lg:flex items-center gap-4">
        <div className="flex gap-2">
          <FaRegHeart className="border rounded-full text-4xl p-2" />
          <IoCartOutline className="border rounded-full text-4xl p-2" />
        </div>
        <button className="bg-teal-500 text-white px-6 py-3 rounded-full font-medium hover:bg-teal-600 transition">
          Start Free Trial
        </button>
      </div>

      {/* Mobile Menu Icon */}
      <button onClick={openMenu} className="lg:hidden text-3xl">
        <CgMenuGridR />
      </button>
    </div>
  );
};

export default MidHeader;
