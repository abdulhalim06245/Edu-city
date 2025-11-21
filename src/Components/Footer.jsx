import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#0d1f23] text-white pt-16 px-12 pb-4 md:px-20 mt-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Get in Touch */}
                <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                        <span className="inline-block w-3 h-3 bg-green-400 rounded-full"></span>
                        GET IN TOUCH!
                    </h3>
                    <p className="text-gray-300 mb-4">
                        Fusce varius, dolor tempor interdum tristique bibendum.
                    </p>
                    <p className="text-lg font-medium mb-1">01609429786</p>
                    <p className="text-gray-300 mb-4">abdulhalim06245@gmail.com</p>
                    <div className="flex gap-4 text-xl">
                        <i className="fab fa-facebook"></i>
                        <i className="fab fa-instagram"></i>
                        <i className="fab fa-behance"></i>
                        <i className="fab fa-youtube"></i>
                    </div>
                </div>

                {/* Company Info */}
                <div>
                    <h3 className="text-xl font-semibold mb-3">COMPANY INFO</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li>About Us</li>
                        <li>Resource Center</li>
                        <li>Careers</li>
                        <li>Instructor</li>
                        <li>Become A Teacher</li>
                    </ul>
                </div>

                {/* Useful Links */}
                <div>
                    <h3 className="text-xl font-semibold mb-3">USEFUL LINKS</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li>All Courses</li>
                        <li>Digital Marketing</li>
                        <li>Design & Branding</li>
                        <li>Storytelling & Voice Over</li>
                        <li>News & Blogs</li>
                    </ul>
                </div>

                {/* Recent Posts */}
                <div>
                    <h3 className="text-xl font-semibold mb-3">RECENT POST</h3>
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <img src="https://html.rrdevs.net/edcare/assets/img/images/footer-post-1.png" alt="post" className="w-20 h-20 object-cover rounded" />
                            <div>
                                <p className="font-medium">Where Dreams Find A Home</p>
                                <p className="text-gray-400 text-sm">20 April, 2025</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <img src="https://html.rrdevs.net/edcare/assets/img/images/footer-post-2.png" alt="post" className="w-20 h-20 object-cover rounded" />
                            <div>
                                <p className="font-medium">Where Dreams Find A Home</p>
                                <p className="text-gray-400 text-sm">20 April, 2025</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <p className="text-center text-gray-400 mt-12 border-t border-gray-700 pt-8 text-sm">
                Copyright © 2025 EduCare. All Rights Reserved.
            </p>
        </footer>
    );
};

export default Footer;
