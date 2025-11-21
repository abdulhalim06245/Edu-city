"use client";

import { FaRegEye, FaStar } from "react-icons/fa";
import { PiStudent } from "react-icons/pi";
import { LuFileText } from "react-icons/lu";
import Link from "next/link";

const CourseCard = ({ course }) => {
    return (
        <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-200">
            {/* Image */}
            <div className="w-full h-56 overflow-hidden rounded-xl mb-4">
                <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Tag */}
            <span className="px-4 py-1 bg-teal-100 text-teal-500 rounded-full text-sm font-medium">
                {course.tag}
            </span>

            {/* Title */}
            <h2 className="text-xl font-semibold mt-3">
                {course.title}
            </h2>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-3 text-gray-500 text-sm">
                <div className="flex items-center gap-1">
                    <LuFileText />
                    <span>Lesson {course.lessons}</span>
                </div>

                <div className="flex items-center gap-1">
                    <PiStudent />
                    <span>Students {course.students}</span>
                </div>

                <div className="flex items-center gap-1">
                    <FaRegEye />
                    <span>View: {course.views}</span>
                </div>
            </div>

            {/* Instructor */}
            <div className="flex items-center gap-3 mt-4">
                <img
                    src={course.instructor.image}
                    className="w-12 h-12 rounded-full"
                />
                <div className="flex items-center gap-12">
                    <div>
                        <p className="font-medium">{course.instructor.name}</p>
                    <p className="text-gray-500 text-sm">{course.instructor.role}</p>
                    </div>
                    <p className=" flex items-center gap-1">
                        <FaStar className="text-teal-500" /> 
                        <FaStar className="text-teal-500" /> 
                        <FaStar className="text-teal-500" /> 
                        <FaStar className="text-teal-500" /> 
                        <FaStar className="text-teal-500" /> 

                        {course.rating}
                    </p>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="flex justify-between items-center mt-5">
                <p className="text-xl font-semibold">${course.price}</p>
                <Link
                    href={`/courses/${course.id}`}
                    className="px-5 py-2 rounded-full border border-teal-400 text-teal-600 font-medium hover:bg-teal-50"
                >
                    View Details
                </Link>

            </div>
        </div>
    );
};

export default CourseCard;
