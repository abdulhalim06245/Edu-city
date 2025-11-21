import React from "react";
import Image from "next/image";
import img1 from "../assets/Images/hero-men-1.png";
import img2 from "../assets/Images/hero-men-2.png";
import { RiCheckboxCircleFill } from "react-icons/ri";

const Hero = () => {
  return (
    <div>
      <div
        className="
          relative bg-[#1f2b2a] 
          overflow-hidden w-full mb-10
          h-auto md:h-[700px]
          px-4 md:px-0
        "
        style={{
          backgroundImage:
            "url(https://html.rrdevs.net/edcare/assets/img/new-update-2/shapes/hero-shape-1.png), url(https://html.rrdevs.net/edcare/assets/img/new-update-2/shapes/hero-shape-2.png)",
          backgroundPosition: "top left, top right",
          backgroundRepeat: "no-repeat",
          backgroundSize: "800px, 800px",
        }}
      >
        {/* LEFT IMAGE (large only) */}
        <Image
          src={img1}
          alt="Hero Image Left"
          className="absolute left-0 bottom-0 w-[420px] hidden md:block"
        />

        {/* RIGHT IMAGE (large only) */}
        <Image
          src={img2}
          alt="Hero Image Right"
          className="absolute right-0 bottom-0 w-[420px] hidden md:block"
        />

        {/* CONTENT */}
        <div className="relative z-20 flex flex-col items-center text-center py-16 space-y-6">
          
          {/* MAIN HEADING */}
          <h2
            className="
              font-bold text-white
              text-3xl sm:text-4xl md:text-6xl leading-tight
            "
          >
            Start learning from <br />
            the world’s{" "}
            <span className="text-teal-500">best institutions</span>
          </h2>

          {/* CHECK POINTS */}
          <div
            className="
              text-white font-semibold
              flex flex-col md:flex-row 
              gap-3 md:gap-8 text-sm sm:text-base
            "
          >
            <div className="flex items-center gap-2">
              <RiCheckboxCircleFill className="text-teal-500" />
              <p>Get Certified</p>
            </div>

            <div className="flex items-center gap-2">
              <RiCheckboxCircleFill className="text-teal-500" />
              <p>Gain Job-ready Skills</p>
            </div>

            <div className="flex items-center gap-2">
              <RiCheckboxCircleFill className="text-teal-500" />
              <p>Great Life</p>
            </div>
          </div>

          {/* SEARCH BOX */}
          <div
            className="
              bg-white shadow-sm rounded-full 
              pr-2 pl-4 py-1 
              w-full max-w-[480px] 
              flex items-center gap-4
            "
          >
            <input
              type="text"
              placeholder="what do you want to learn today ?"
              className="flex-1 outline-none text-gray-600 text-sm"
            />

            <button className="bg-teal-500 text-white px-4 py-2 md:px-5 md:py-3 rounded-full font-medium hover:bg-teal-600 transition text-sm">
              Search now
            </button>
          </div>

          {/* BOTTOM TEXT */}
          <p className="text-white font-bold text-lg sm:text-xl">
            Explore <span className="text-teal-500">1350+</span> Courses within Subject
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
