import React from 'react';
import { MdEnergySavingsLeaf } from "react-icons/md";

const PickCourse = () => {
    const categories = [
        {
            id: 1,
            title: "Data Science",
            courses: 120,
            icon: "https://html.rrdevs.net/edcare/assets/img/new-update-2/icon/cat-icon-1.png"
        },
        {
            id: 2,
            title: "Social Science",
            courses: 120,
            icon: "https://html.rrdevs.net/edcare/assets/img/new-update-2/icon/cat-icon-2.png"
        },
        {
            id: 3,
            title: "Computer Science",
            courses: 120,
            icon: "https://html.rrdevs.net/edcare/assets/img/new-update-2/icon/cat-icon-3.png"
        },
        {
            id: 4,
            title: "Business Develop",
            courses: 120,
            icon: "https://html.rrdevs.net/edcare/assets/img/new-update-2/icon/cat-icon-4.png"
        },
        {
            id: 5,
            title: "Language Academy",
            courses: 120,
            icon: "https://html.rrdevs.net/edcare/assets/img/new-update-2/icon/cat-icon-5.png"
        },
        {
            id: 6,
            title: "Information Tech",
            courses: 120,
            icon: "https://html.rrdevs.net/edcare/assets/img/new-update-2/icon/cat-icon-6.png"
        },
        {
            id: 7,
            title: "Art & Humanities",
            courses: 120,
            icon: "https://html.rrdevs.net/edcare/assets/img/new-update-2/icon/cat-icon-7.png"
        },
        {
            id: 8,
            title: "Health Science",
            courses: 120,
            icon: "https://html.rrdevs.net/edcare/assets/img/new-update-2/icon/cat-icon-8.png"
        }
    ];

    return (
        <div className='container mx-auto px-12 max-w-[1424px] my-12'>
            <div className='flex items-center justify-between' >
                <div className='space-y-2'>
                    <div className='flex items-center  gap-2 border w-46 px-2 py-2 shadow-md rounded-full bg-white border-gray-200 '>
                        <MdEnergySavingsLeaf className='text-2xl border rounded-full bg-teal-200 p-1 text-teal-500 ' />
                        <p>Our Categories</p>
                    </div>
                    <h2 className='text-4xl  font-bold'>Pick A Course To Get Started</h2>
                </div>
                <div className='border border-gray-200 bg-teal-500 px-8 py-2 rounded-full text-white font-semibold'>
                    <p>Explore All Categories</p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 pt-12">
                {categories.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center gap-5 p-4 bg-gray-200 shadow-sm border border-gray-200 rounded-md hover:shadow-md transition-all duration-300"
                    >
                        <div className="w-16 h-16 flex items-center justify-center bg-teal-50 rounded-xl">
                            <img src={item.icon} alt="" className="w-10 h-10" />
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold">{item.title}</h3>
                            <p className="text-gray-500">{item.courses} Courses</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PickCourse;