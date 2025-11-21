import Instructor from '@/Components/Instructor';
import Link from 'next/link';
import React from 'react';
import { MdEnergySavingsLeaf } from "react-icons/md";
const page = () => {
    const features = [
        {
            title: "Interactive Learning Tools",
            desc:
                "Incorporating features like quizzes, simulations, and multimedia content that actively engage students.",
            icon: "https://html.rrdevs.net/edcare/assets/img/icon/about-feature-1.png",
        },
        {
            title: "Easy Flexible Access",
            desc:
                "Incorporating features like quizzes, simulations, and multimedia content that actively engage students.",
            icon: "https://html.rrdevs.net/edcare/assets/img/icon/about-feature-1.png",
        },
        {
            title: "Personalized Learning Paths",
            desc:
                "Incorporating features like quizzes, simulations, and multimedia content that actively engage students.",
            icon: "https://html.rrdevs.net/edcare/assets/img/icon/about-feature-1.png",
        },
    ];
    return (
        <div className=''>
            <div>
                <section
                    className="w-full overflow-hidden bg-cover bg-center relative h-[200px] lg:h-[400px] mt-0"
                    style={{ backgroundImage: `url('https://html.rrdevs.net/edcare/assets/img/bg-img/page-header-bg.png')` }}
                >
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/50"></div>


                    <div className="relative max-w-[1424px] mx-auto px-4 sm:px-6 lg:px-12 py-10 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">


                        {/* Left Content */}
                        <div className="flex-1 text-center lg:text-left">
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                                About Us
                            </h1>
                            <p className="mt-3 text-sm sm:text-base text-white font-bold">
                                <Link href="/">
                                    <span> Home</span>
                                </Link>
                                <span className="text-teal-400"> / About us</span>
                            </p>
                        </div>


                        {/* Right Image (hidden on small) */}
                        <div className="hidden lg:block flex-shrink-0">
                            <div
                                className="relative w-[420px] h-[300px] rounded-xl shadow-lg bg-cover bg-center"
                                style={{ backgroundImage: `url('/mnt/data/Screenshot 2025-11-19 215812.png')` }}
                            >
                                {/* Decorative Circle */}
                                <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-gradient-to-tr from-[#7fe0db] to-transparent opacity-30 rotate-12" />
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <div className='py-20 container mx-auto max-w-[1424px] px-12'>
                <div>
                    <div className="flex items-center justify-center">
                        <div className='flex items-center  gap-2 border w-56 px-2 py-2 shadow-md rounded-full bg-white border-gray-200 '>
                            <MdEnergySavingsLeaf className='text-2xl border rounded-full p-1 text-teal-500 ' />
                            <p>Our Features</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-5xl font-bold my-4 pb-8 text-center">Online Education That Improves You</h3>
                    </div>
                </div>
                <div className="grid gap-8 grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto  py-12">
                    {features.map((f, i) => (
                        <div
                            key={i}
                            className="relative bg-white rounded-xl shadow-sm p-10 pt-16 text-center border border-gray-200"
                        >
                            {/* Icon Circle */}
                            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                                <div className="w-28 h-28 rounded-full bg-white shadow-md flex items-center justify-center">
                                    <img
                                        src={f.icon}
                                        className="w-16 h-16 object-contain"
                                        alt="feature icon"
                                    />
                                </div>
                            </div>

                            <h3 className="text-xl font-semibold text-[#132f32] mt-4">{f.title}</h3>
                            <p className="mt-4 text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <section className="w-full bg-[#06A29C] py-16">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 text-center text-white">

                        {/* Card 1 */}
                        <div className="py-10 border-b sm:border-b-0 md:border-r border-white/20">
                            <h2 className="text-4xl font-extrabold">3,192+</h2>
                            <p className="mt-3 text-sm font-semibold tracking-wide">
                                SUCCESSFULLY TRAINED
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="py-10 border-b sm:border-b-0 md:border-r border-white/20">
                            <h2 className="text-4xl font-extrabold">15,485+</h2>
                            <p className="mt-3 text-sm font-semibold tracking-wide">
                                CLASSES COMPLETED
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="py-10 border-b sm:border-b-0 md:border-r border-white/20">
                            <h2 className="text-4xl font-extrabold">97.55%</h2>
                            <p className="mt-3 text-sm font-semibold tracking-wide">
                                SATISFACTION RATE
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="py-10">
                            <h2 className="text-4xl font-extrabold">97.55%</h2>
                            <p className="mt-3 text-sm font-semibold tracking-wide">
                                SATISFACTION RATE
                            </p>
                        </div>

                    </div>
                </section>
            </div>
            <div>
                <Instructor></Instructor>
            </div>
        </div>
    );
};

export default page;