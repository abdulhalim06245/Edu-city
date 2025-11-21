import React from "react";
import {
  FaPhone,
  FaUser,
  FaFacebook,
  FaYoutube,
  FaInstagram, 
  FaTwitter,
  FaLocationDot,
} from "react-icons/fa6";
import { IoTime } from "react-icons/io5";

const TopHeader = () => {
  return (
    // HIDDEN ON MOBILE → SHOW ONLY ON MD+
    <div className="bg-[#1f2c30] text-white py-2 hidden md:block">
      <div className="flex items-center justify-between container mx-auto max-w-[1424px] px-12">
        
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-1">
            <FaPhone />
            <p className="hover:text-[#07a698]">01609429786</p>
          </div>

          <div className="flex items-center gap-1">
            <FaLocationDot />
            <p className="hover:text-[#07a698]">Mohakhali, Dhaka</p>
          </div>

          <div className="flex items-center gap-1">
            <IoTime />
            <p className="hover:text-[#07a698]">Mon - Sat: 8:00 - 15:00</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <FaUser />
            <p className="hover:text-[#07a698]">Login / Register</p>
          </div>

          <div className="flex items-center gap-2">
            <p className="hover:text-[#07a698]">Follow us</p>
            <FaFacebook />
            <FaYoutube />
            <FaInstagram />
            <FaTwitter />
          </div>
        </div>

      </div>
    </div>
  );
};

export default TopHeader;
