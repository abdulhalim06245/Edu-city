"use client";

import Image from "next/image";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";
import { BiLogoBehance } from "react-icons/bi";

const Instructor = () => {
    const instructors = [
        {
            id: 1,
            name: "Mason D. Logan",
            role: "IT Trainer",
            img: "https://html.rrdevs.net/edcare/assets/img/team/team-men-1.png",
        },
        {
            id: 2,
            name: "Scarlett Hannah",
            role: "IT Trainer",
            img: "https://html.rrdevs.net/edcare/assets/img/team/team-men-2.png",
        },
        {
            id: 3,
            name: "Chloe Smith",
            role: "IT Trainer",
            img: "https://html.rrdevs.net/edcare/assets/img/team/team-men-3.png",
        },
        {
            id: 4,
            name: "Madison Chloe",
            role: "IT Trainer",
            img: "https://html.rrdevs.net/edcare/assets/img/team/team-men-4.png",
        },
    ];

    return (
        <div className="py-20 container mx-auto px-12 max-w-[1424px]">

            {/* Top badge */}
            <div className="flex justify-center">
                <div className="flex items-center gap-2 border px-4 py-2 rounded-full bg-white border-gray-200 shadow-sm">
                    <span className="text-teal-500 text-lg">⚡</span>
                    <p className="font-medium">Our Instructors</p>
                </div>
            </div>

            {/* Title */}
            <h2 className="text-5xl font-bold text-center mt-6 mb-16">
                Meet Our Expert Instructor
            </h2>

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {instructors.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition"
                    >
                        {/* Image */}
                        <div className="bg-gradient-to-b from-teal-100 to-white p-6 flex justify-center">
                            <Image
                                src={item.img}
                                alt={item.name}
                                width={260}
                                height={260}
                                className="rounded-xl object-cover h-[260px] w-full"
                            />
                        </div>

                        {/* Info */}
                        <div className="text-center py-6">
                            <h3 className="text-xl font-bold">{item.name}</h3>
                            <p className="text-teal-500 mt-1">{item.role}</p>

                            {/* Social Icons */}
                            <div className="flex justify-center gap-4 mt-6">
                                <div className="p-3 border rounded-full text-teal-500 hover:bg-teal-500 hover:text-white transition cursor-pointer">
                                    <FaFacebookF />
                                </div>
                                <div className="p-3 border rounded-full text-teal-500 hover:bg-teal-500 hover:text-white transition cursor-pointer">
                                    <FaInstagram />
                                </div>
                                <div className="p-3 border rounded-full text-teal-500 hover:bg-teal-500 hover:text-white transition cursor-pointer">
                                    <BiLogoBehance />
                                </div>
                                <div className="p-3 border rounded-full text-teal-500 hover:bg-teal-500 hover:text-white transition cursor-pointer">
                                    <FaPinterestP />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default Instructor;
