import Link from "next/link";
import React from "react";

const Page = async ({ params }) => {
  const { course_id } = await params;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const res = await fetch(`${baseUrl}/data/courses.json`, {
    cache: "no-store",
  });

  const courses = await res.json();

  const course = courses.find((c) => c.id == course_id);

  if (!course) {
    return (
      <div className="text-center text-red-500 py-20 text-xl">
        Course Not Found
      </div>
    );
  }

  return (
    <div>
      <div>
        <section
          className="
      w-full overflow-hidden bg-cover bg-center relative
      h-[200px] md:h-[380px]
      md:bg-[url('https://html.rrdevs.net/edcare/assets/img/bg-img/page-header-bg.png')]
      bg-teal-600
    "
          style={{
            backgroundImage:
              "url('https://html.rrdevs.net/edcare/assets/img/bg-img/page-header-bg.png')",
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60 md:bg-black/60"></div>

          <div
            className="
        relative max-w-[1424px] mx-auto
        px-4 md:px-12
        py-6 md:py-16 lg:py-20
        flex md:flex-row flex-col
        items-start md:items-center
        justify-between gap-6
      "
          >
            {/* Left Content */}
            <div className="flex-1 min-w-0 text-white">
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight">
                Course Details Page
              </h1>

              <p className="mt-2 text-sm sm:text-base font-bold">
                <Link href="/">
                  <span>Home</span>
                </Link>
                <span className="text-white md:text-teal-400"> / course details page</span>
              </p>
            </div>

            {/* Right Image (Only shown on md+) */}
            <div className="flex-shrink-0 hidden md:block">
              <div
                className="relative w-[380px] lg:w-[420px] h-[260px] lg:h-[300px] rounded-xl shadow-lg bg-cover bg-center"
                style={{
                  backgroundImage: `url('/mnt/data/Screenshot 2025-11-19 215812.png')`,
                }}
              >
                <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-gradient-to-tr from-[#7fe0db] to-transparent opacity-30 rotate-12" />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="max-w-[1424px] mx-auto py-10 px-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* LEFT SECTION */}
        <div className="lg:col-span-2">
          {/* Thumbnail */}
          <img
            src={course.thumbnail}
            alt={course.title}
            className="rounded-xl w-full mb-6"
          />

          {/* Tags */}
          <div className="flex gap-3 mb-4">
            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
              {course.tag}
            </span>
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
              Latest
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            {course.title}
          </h1>

          {/* Meta Info */}
          <div className="flex items-center flex-wrap gap-6 text-gray-600 mb-8">
            <div className="flex items-center gap-2">
              <img
                src={course.instructor.image}
                alt={course.instructor.name}
                className="w-10 h-10 rounded-full"
              />
              <span className="font-medium">{course.instructor.name}</span>
            </div>

            <div className="flex items-center gap-2">
              📚 Lessons: {course.lessons}
            </div>

            <div className="flex items-center gap-2">👩‍🎓 {course.students} Students</div>

            <div className="flex items-center gap-2">👁 {course.views} Views</div>

            <div className="flex items-center gap-2">⭐ {course.rating}</div>
          </div>

          {/* Description Section */}
          <div className="border-b flex gap-8 text-gray-600 font-semibold mb-6">
            <button className="py-3 border-b-2 border-blue-500 text-blue-600">
              Overview
            </button>
            <button className="py-3">Curriculum</button>
            <button className="py-3">Instructor</button>
            <button className="py-3">Reviews</button>
          </div>

          {/* Description */}
          <h2 className="text-xl font-semibold mb-3">Description</h2>

          <p className="text-gray-700 leading-7 mb-6">
            This course helps you learn modern concepts with step-by-step guidance.
            Perfect for beginners and advanced learners who want to sharpen their
            skills with real-world examples.
          </p>

          {/* Learn Section */}
          <h2 className="text-xl font-semibold mb-3">What Will You Learn?</h2>

          <ul className="list-disc ml-6 text-gray-700 leading-7 space-y-2">
            <li>Modern web development fundamentals.</li>
            <li>Hands-on project-based learning.</li>
            <li>Mastering advanced techniques effectively.</li>
            <li>Improve logical thinking and UI workflow.</li>
          </ul>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="lg:col-span-1">
          {/* Price Card */}
          <div className="p-6 border border-gray-200 rounded-xl shadow-sm mb-6">
            <h3 className="text-3xl font-bold mb-4">${course.price}</h3>

            <button className="w-full bg-teal-600 text-white py-3 rounded-lg mb-3">
              ADD TO CART
            </button>

            <button className="w-full border border-gray-200 text-green-600 py-3 rounded-lg">
              BUY NOW
            </button>
          </div>

          {/* Course Information */}
          <div className="p-6 border border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-5">Course Information</h3>

            <ul className="space-y-3 text-gray-700">
              <li>👨‍🏫 Instructor: {course.instructor.name}</li>
              <li>📚 Lessons: {course.lessons}</li>
              <li>👩‍🎓 Total Students: {course.students}</li>
              <li>⭐ Rating: {course.rating}</li>
              <li>💰 Price: ${course.price}</li>
            </ul>

            <button className="mt-5 w-full bg-blue-100 text-blue-600 py-2 rounded-lg">
              Share This Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
