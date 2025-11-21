import Link from 'next/link';
import React from 'react';
import { FiUser, FiMail, FiChevronDown, FiMessageCircle, FiPhone, FiMapPin, FiClock } from "react-icons/fi";
const page = () => {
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
                    {/* Dark Overlay (stronger for better readability) */}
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
                                Contact Us
                            </h1>

                            <p className="mt-2 text-sm sm:text-base font-bold">
                                <Link href="/">
                                    <span>Home</span>
                                </Link>
                                <span className="text-white md:text-teal-400"> / Contact us</span>
                            </p>
                        </div>

                        {/* Right Image – only visible on md+ */}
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

            <div>
                <section className="max-w-[1424px] mx-auto px-12 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* LEFT SIDE - FORM */}
                    <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                        <h2 className="text-3xl font-bold text-[#1b2e46] mb-2">Leave A Reply</h2>
                        <p className="text-gray-500 mb-8">
                            Fill-up The Form and Message us of your amazing question
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Name */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 pl-12 outline-none"
                                />
                                <FiUser className="absolute left-4 top-3.5 text-gray-400 text-lg" />
                            </div>

                            {/* Email */}
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 pl-12 outline-none"
                                />
                                <FiMail className="absolute left-4 top-3.5 text-gray-400 text-lg" />
                            </div>
                        </div>

                        {/* Subject */}
                        <div className="relative mt-6">
                            <input
                                type="text"
                                placeholder="Select Subject"
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 pr-12 outline-none"
                            />
                            <FiChevronDown className="absolute right-4 top-3.5 text-gray-400 text-lg" />
                        </div>

                        {/* Message */}
                        <div className="relative mt-6">
                            <textarea
                                placeholder="Message"
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 h-40 outline-none pr-12"
                            ></textarea>
                            <FiMessageCircle className="absolute right-4 top-4 text-gray-400 text-xl" />
                        </div>

                        {/* Button */}
                        <button className="w-full bg-[#06b3b3] text-white font-semibold py-4 rounded-lg mt-6 hover:bg-[#089d9d] transition">
                            Submit Message
                        </button>
                    </div>

                    {/* RIGHT SIDE - INFO BOX */}
                    <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">

                        <h2 className="text-3xl font-bold text-[#1b2e46] mb-6">Office Information</h2>
                        <p className="text-gray-500 mb-8">
                            Completely recapitalize 24/7 communities via standards compliant metrics whereas.
                        </p>

                        {/* Phone */}
                        <div className="flex items-start gap-4 pb-8 border-b border-gray-200">
                            <div className="bg-[#e7f8f5] p-4 rounded-xl">
                                <FiPhone className="text-[#06b3b3] text-xl" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Phone Number & Email</h3>
                                <p className="text-gray-600">01609429786</p>
                                <p className="text-gray-600">hello@educare.com</p>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="flex items-start gap-4 py-8 border-b border-gray-200">
                            <div className="bg-[#e7f8f5] p-4 rounded-xl">
                                <FiMapPin className="text-[#06b3b3] text-xl" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Our Office Address</h3>
                                <p className="text-gray-600">
                                    2690 Hilton Street Victoria Road,<br />
                                    New York, Canada
                                </p>
                            </div>
                        </div>

                        {/* Office Time */}
                        <div className="flex items-start gap-4 pt-8">
                            <div className="bg-[#e7f8f5] p-4 rounded-xl">
                                <FiClock className="text-[#06b3b3] text-xl" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Official Work Time</h3>
                                <p className="text-gray-600">Monday - Friday: 09:00 – 20:00</p>
                                <p className="text-gray-600">Sunday & Saturday: 10:30 – 22:00</p>
                            </div>
                        </div>

                    </div>

                </section>
            </div>
        </div>
    );
};

export default page;