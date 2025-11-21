import React from "react";
import CourseCard from "@/Components/CourseCard";
import path from "path";
import fs from "fs";
import { MdEnergySavingsLeaf } from "react-icons/md";
import Link from "next/link";

const page = async () => {
  // Read JSON from public folder
  const filePath = path.join(process.cwd(), "public/data/courses.json");
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const courses = JSON.parse(jsonData);

  return (
    <div className=" mx-auto lg:pb-14">
      <div>
        <section
          className="
w-full overflow-hidden bg-cover bg-center relative
h-[200px] lg:h-[400px] /* height reduced */
mt-0 /* margin top removed */
lg:bg-[url('https://html.rrdevs.net/edcare/assets/img/bg-img/page-header-bg.png')]
bg-teal-500
"
        >
          {/* Overlay (Large only) */}
          <div className="absolute inset-0 bg-black/50 hidden lg:block"></div>


          <div
            className="relative max-w-[1424px] mx-auto px-4 sm:px-6 lg:px-12
py-12 lg:py-16 flex items-center justify-between gap-8"
          >
            {/* LEFT CONTENT */}
            <div className="flex-1 min-w-0 text-white">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                Course Page
              </h1>


              <p className="mt-3 text-base font-bold">
                <Link href="/">
                  <span>Home</span>
                </Link>
                <span className="text-black lg:text-teal-500"> / course page</span>
              </p>
            </div>


            {/* RIGHT SIDE IMAGE — Hidden on small */}
            <div className="hidden lg:block flex-shrink-0">
              <div
                className="relative w-[420px] h-[280px] rounded-xl shadow-lg bg-cover bg-center"
                style={{
                  backgroundImage: `url('/mnt/data/Screenshot 2025-11-19 215812.png')`,
                }}
              >
                {/* Decorative Circle */}
                <div
                  className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full
bg-gradient-to-tr from-[#7fe0db] to-transparent
opacity-30 transform rotate-12"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="mt-12">
        <div className="flex items-center justify-center">
          <div className='flex items-center  gap-2 border w-56 px-2 py-2 shadow-md rounded-full bg-white border-gray-200 '>
            <MdEnergySavingsLeaf className='text-2xl border rounded-full p-1 text-teal-500 ' />
            <p>Top Class Courses</p>
          </div>
        </div>
        <div>
          <h3 className="text-5xl font-bold my-4 pb-8 text-center"> Explore Featured Courses</h3>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 container mx-auto max-w-[1424px] px-12 lg:grid-cols-3 gap-10">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default page;
