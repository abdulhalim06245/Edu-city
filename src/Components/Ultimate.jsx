import React from 'react';
import { MdEnergySavingsLeaf } from "react-icons/md";

const Ultimate = () => {
    return (
        <div className='container mx-auto max-w-[1424px] mt-12 px-4 lg:px-12 mb-4
                        flex flex-col lg:flex-row items-center justify-center'>

            {/* LEFT IMAGES */}
            <div className='flex-1 relative'>

                {/* FIRST IMAGE — large untouched */}
                <img
                    className='rounded-md relative hidden lg:block'
                    src="https://html.rrdevs.net/edcare/assets/img/new-update-2/about-img-1.png"
                    alt=""
                />

                {/* FIRST IMAGE for small */}
                <img
                    className='rounded-md w-full lg:hidden'
                    src="https://html.rrdevs.net/edcare/assets/img/new-update-2/about-img-1.png"
                    alt=""
                />

                {/* SECOND IMAGE — large untouched */}
                <img
                    className='hidden lg:block relative bottom-52 border border-4 
                               border-gray-200 rounded-t-full left-48'
                    src="https://html.rrdevs.net/edcare/assets/img/new-update-2/about-img-2.png"
                    alt=""
                />

                {/* SECOND IMAGE for small — stacked */}
                <img
                    className='lg:hidden mt-6 w-48 mx-auto rounded-t-full border-4 border-gray-200'
                    src="https://html.rrdevs.net/edcare/assets/img/new-update-2/about-img-2.png"
                    alt=""
                />
            </div>

            {/* RIGHT CONTENT */}
            <div className='flex-1 space-y-8 lg:pb-44 mt-10 lg:mt-0'>

                <div className='flex items-center gap-2 border w-56 px-2 py-2 shadow-md rounded-full border-gray-200'>
                    <MdEnergySavingsLeaf className='text-2xl border rounded-full p-1 text-teal-500' />
                    <p>About Company</p>
                </div>

                <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold'>
                    The Ultimate Online Platform <br className='hidden lg:block' />
                    for Interactive and Personalized Learning
                </h2>

                <div className='flex items-center justify-center gap-4 shadow-md border border-gray-200 
                                px-4 py-2 rounded-full w-full sm:w-96'>
                    <div className='border border-gray-200 px-4 py-2 rounded-full text-white bg-teal-500'>
                        <p>Our Mission</p>
                    </div>
                    <div className='border border-gray-200 px-4 py-2 rounded-full'>
                        <p>Our Vision</p>
                    </div>
                    <div className='border border-gray-200 px-4 py-2 rounded-full'>
                        <p>Our Goal</p>
                    </div>
                </div>

                <p className='text-gray-500'>
                    Dictumst hendrerit velinunc justo. pulvinar massa diam vitae. Montes, orci fringilla maecenas
                    tellus in convallis sed id. Sed ut commodo risus aenean. Quam consectetur ut vulputate ultrices diam.
                </p>

                <div className='space-y-4'>
                    <div className='flex items-center gap-6'>
                        <p className='border border-gray-200 px-3 shadow-md font-bold text-teal-500 py-2 rounded-full w-12 text-center'>01</p>
                        <p className='font-bold'>Quality Content and Expert Instruction</p>
                    </div>

                    <div className='flex items-center gap-6'>
                        <p className='border border-gray-200 px-3 font-bold shadow-md py-2 text-teal-500 rounded-full w-12 text-center'>02</p>
                        <p className='font-bold'>Student Engagement and Retention</p>
                    </div>
                </div>

                <div className='border border-gray-200 w-48 px-4 py-2 text-white bg-teal-500 rounded-full text-center'>
                    <p>Great a free lesson</p>
                </div>
            </div>
        </div>
    );
};

export default Ultimate;
