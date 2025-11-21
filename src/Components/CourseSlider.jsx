"use client";

import React, { useEffect, useState, useRef } from "react";
import CourseCard from "./CourseCard";

const CourseSlider = () => {
  const [courses, setCourses] = useState([]);
  const sliderRef = useRef(null);
  let position = 0;
  const cardWidth = 360; // including gap
  const gap = 24;

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("/data/courses.json");
        const data = await res.json();
        setCourses(data);
      } catch (error) {
        console.error("Failed to load courses.json", error);
      }
    };

    loadData();
  }, []);

  const handleNext = () => {
    if (!sliderRef.current) return;

    const maxScroll = -(cardWidth + gap) * (courses.length - 3); 
    if (position <= maxScroll) return; // prevent over-slide

    position -= cardWidth + gap;
    sliderRef.current.style.transform = `translateX(${position}px)`;
  };

  const handlePrev = () => {
    if (position >= 0) return; // prevent infinite left slide

    position += cardWidth + gap;
    sliderRef.current.style.transform = `translateX(${position}px)`;
  };

  return (
    <div className="container mx-auto max-w-[1424px] px-4 lg:px-12">
      {/* Header Row */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Our Popular Courses</h2>

        {/* Stylish Arrows */}
        <div className="flex gap-4">
          <button
            onClick={handlePrev}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-blue-600 hover:text-white transition"
          >
            <span className="text-2xl font-bold">‹</span>
          </button>

          <button
            onClick={handleNext}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-blue-600 hover:text-white transition"
          >
            <span className="text-2xl font-bold">›</span>
          </button>
        </div>
      </div>

      {/* Slider Wrapper */}
      <div className="overflow-hidden relative">
        <div
          ref={sliderRef}
          className="flex transition-transform duration-500 gap-4"
        >
          {courses.map((course) => (
            <div
              key={course.id}
              className="min-w-[370px] max-w-[370px] h-[560px]"
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseSlider;
