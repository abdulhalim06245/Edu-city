import { promises as fs } from "fs";
import Link from "next/link";
import path from "path";
import { LuCalendar, LuFolder } from "react-icons/lu";
import { MdEnergySavingsLeaf } from "react-icons/md";

const Page = async () => {
    const filePath = path.join(process.cwd(), "public/data/blogs.json");
    const jsonData = await fs.readFile(filePath, "utf8");
    const blogs = JSON.parse(jsonData);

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
                    {/* DARK Overlay — Stronger Darkness */}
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
                                Blog Page
                            </h1>

                            <p className="mt-2 text-sm sm:text-base font-bold">
                                <Link href="/">
                                    <span> Home</span>
                                </Link>
                                <span className="text-white md:text-teal-400"> / Blog page</span>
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


            <div className="mt-12">
                <div className="flex items-center justify-center">
                    <div className='flex items-center  gap-2 border w-56 px-2 py-2 shadow-md rounded-full bg-white border-gray-200 '>
                        <MdEnergySavingsLeaf className='text-2xl border rounded-full p-1 text-teal-500 ' />
                        <p>Top blogs</p>
                    </div>
                </div>
                <div>
                    <h3 className="text-5xl font-bold my-4 pb-8 text-center"> Explore Featured Blogs</h3>
                </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6 p-6 container mx-auto px-12 max-w-[1424px]">
                {blogs.map((b) => (
                    <div
                        key={b.id}
                        className="bg-white shadow-md rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all"
                    >
                        {/* Image */}
                        <div className="w-full h-56 overflow-hidden">
                            <img
                                src={b.image}
                                alt={b.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-5">
                            {/* Date + Category */}
                            <div className="flex items-center gap-5 text-gray-500 text-sm mb-3">
                                <div className="flex items-center gap-2">
                                    <LuCalendar className="text-green-600" />
                                    <span>{b.date}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <LuFolder className="text-blue-600" />
                                    <span>{b.category}</span>
                                </div>
                            </div>

                            {/* Title */}
                            <h2 className="text-xl font-semibold text-gray-800 mb-4 leading-snug hover:text-teal-600 transition">
                                {b.title}
                            </h2>

                            {/* Button */}
                            <button className="border border-gray-300 px-5 py-2 rounded-full text-gray-700 font-medium hover:bg-teal-600 hover:text-white transition flex items-center gap-2">
                                Read More →
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Page;
