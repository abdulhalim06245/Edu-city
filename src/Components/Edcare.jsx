"use client";

import { useState } from "react";
import Image from "next/image";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Edcare = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            q: "What is a digital learning platform?",
            a: "A digital learning platform is an online system that provides educational courses, training programs, and learning materials accessible anytime and anywhere.We offer both self-paced and live instructor-led sessions depending on the course type."
        },
        {
            q: "Are the courses self-paced or live?",
            a: "We offer both self-paced and live instructor-led sessions depending on the course type.A digital learning platform is an online system that provides educational courses, training programs, and learning materials accessible anytime and anywhere"
        },
        {
            q: "Will I receive a certificate after completing a course?",
            a: "Yes, after successfully completing a course you will receive a verified certificate.A digital learning platform is an online system that provides educational courses, training programs, and learning materials accessible anytime and anywhere"
        },
        {
            q: "Can I access the platform on mobile devices?",
            a: "Absolutely! You can access all your courses from any mobile device anytime.A digital learning platform is an online system that provides educational courses, training programs, and learning materials accessible anytime and anywhere"
        },
    ];

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="container mx-auto max-w-[1424px] px-12 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* LEFT CONTENT */}
            <div>
                {/* Badge */}
                <div className="flex items-center gap-2 border w-44 px-4 py-2 shadow-md rounded-full bg-white border-gray-200 mb-6">
                    <span className="text-teal-500 text-lg">⚡</span>
                    <p className="font-medium">Some FAQ</p>
                </div>

                {/* Title */}
                <h2 className="text-4xl font-bold mb-10">
                    How to learn With <span className="text-teal-500">Edcare</span>?
                </h2>

                {/* FAQ ACCORDION */}
                <div className="space-y-6">
                    {faqs.map((item, index) => (
                        <div key={index} className="border-b border-gray-200 pb-4 cursor-pointer">
                            {/* Question Row */}
                            <div
                                className="flex justify-between items-center"
                                onClick={() => toggleFaq(index)}
                            >
                                <h3 className="text-lg font-semibold">{item.q}</h3>
                                {openIndex === index ? (
                                    <FaChevronUp className="text-gray-500" />
                                ) : (
                                    <FaChevronDown className="text-gray-500" />
                                )}
                            </div>

                            {/* Answer */}
                            {openIndex === index && (
                                <p className="text-gray-600 mt-4 leading-relaxed">
                                    {item.a}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative rounded-3xl overflow-hidden shadow-lg">
                <Image
                    src="https://html.rrdevs.net/edcare/assets/img/new-update-2/faq-img.png"
                    alt="Learning Video"
                    width={800}
                    height={600}
                    className="rounded-3xl object-cover w-full h-full"
                />

                
            </div>

        </div>
    );
};

export default Edcare;
