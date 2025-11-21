import React from "react";
import CourseCard from "./CourseCard";
import { MdEnergySavingsLeaf } from "react-icons/md";
const TopCard = async () => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    // JSON fetch from public
    const res = await fetch(`${baseUrl}/data/courses.json`, {
        cache: "no-store",
    });

    const courses = await res.json();

    return (
        <div className="bg-teal-500 py-20">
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
            <div className="grid grid-cols-1 md:grid-cols-2  container mx-auto max-w-[1424px] px-4 lg:px-12 lg:grid-cols-3 gap-10">
                {courses.slice(0, 3).map((course) => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>
        </div>
    );
};

export default TopCard;
