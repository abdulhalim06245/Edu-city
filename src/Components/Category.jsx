import React from 'react';

const Category = () => {
    const categories = [
        { img: "https://html.rrdevs.net/edcare/assets/img/new-update/icon/cat-icon-1.png", title: "Technology", course: "15 Courses" },
        { img: "https://html.rrdevs.net/edcare/assets/img/new-update/icon/cat-icon-2.png", title: "Development", course: "15 Courses" },
        { img: "https://html.rrdevs.net/edcare/assets/img/new-update/icon/cat-icon-3.png", title: "Marketing", course: "15 Courses" },
        { img: "https://html.rrdevs.net/edcare/assets/img/new-update/icon/cat-icon-4.png", title: "Financial", course: "15 Courses" },
        { img: "https://html.rrdevs.net/edcare/assets/img/new-update/icon/cat-icon-5.png", title: "Fitness Train", course: "15 Courses" },
        { img: "https://html.rrdevs.net/edcare/assets/img/new-update/icon/cat-icon-6.png", title: "Art & Design", course: "15 Courses" },
    ];
    return (
        <div>
            <div className="w-full bg-[#f5f6f8] py-20">
                <div className="max-w-[1424px] mx-auto px-12 lg:-mt-50   grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 ">

                    {categories.map((item, index) => (
                        <div
                            key={index}
                            className=" bg-white rounded-3xl shadow-sm p-6  flex flex-col items-center text-center hover:-translate-y-1 transition-all duration-500 bg-no-repeat hover:bg-[url('https://html.rrdevs.net/edcare/assets/img/new-update/shapes/category-shape-1.png')] hover:bg-right-top hover:bg-[length:160px] "
                        >

                            {/* Icon Image */}
                            <div className="bg-[#eef2f5] p-6 rounded-full mb-4">
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-12 h-12 object-contain"
                                />
                            </div>

                            <h3 className="text-lg font-semibold">{item.title}</h3>
                            <p className="text-gray-500 text-sm">{item.course}</p>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default Category;