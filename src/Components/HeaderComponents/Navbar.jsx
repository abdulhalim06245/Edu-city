"use client";

import Link from "next/link";
import React, { useState } from "react";
import { CgMenuGridR } from "react-icons/cg";
import { IoClose } from "react-icons/io5";

const Navbar = ({ isOpen, closeMenu }) => {
  return (
    <>
      {/* Desktop Navbar */}
      <div className="border-t border-gray-200 py-6 hidden lg:block">
        <div className="flex items-center gap-24 container mx-auto px-12 max-w-[1424px]">
          <button className="flex items-center gap-2 font-medium">
            <CgMenuGridR className="text-xl text-[#07a698]" />
            <p className="text-xl font-bold">Categories</p>
          </button>

          <div className="flex items-center gap-8 text-xl font-semibold">
            <Link href="/" className="text-[#07a698]">Home</Link>
            <Link href="/courses" className="hover:text-[#07a698]">Courses</Link>
            <Link href="/about" className="hover:text-[#07a698]">About</Link>
            <Link href="/blog" className="hover:text-[#07a698]">Blog</Link>
            <Link href="/contact" className="hover:text-[#07a698]">Contact</Link>
          </div>
        </div>
      </div>

      {/* Mobile Slide Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-lg transition-transform duration-300 z-50 p-6 
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Menu</h2>
          <IoClose className="text-3xl cursor-pointer" onClick={closeMenu} />
        </div>

        <div className="flex flex-col gap-4 text-lg font-medium">
          <Link onClick={closeMenu} href="/">Home</Link>
          <Link onClick={closeMenu} href="/courses">Courses</Link>
          <Link onClick={closeMenu} href="/about">About</Link>
          <Link onClick={closeMenu} href="/blog">Blog</Link>
          <Link onClick={closeMenu} href="/contact">Contact</Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
