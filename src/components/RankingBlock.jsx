import React from "react";

const agencies = [
    {
        heading: "IIM Ahmedabad Financial Times Ranking",
        rank: "#31",
        description: "out of 100 in International 2025",
        logo: "https://image-static.collegedunia.com/public/college_data/images/agencyLogo/ft_logo_11566396229.png?h=89.35&w=164.59&mode=stretch", // fake link, apna replace kar sakte ho
    },
    {
        heading: "IIM Ahmedabad NIRF Ranking",
        rank: "#1",
        description: "out of 125 in India 2025",
        subline: "#1 in Gujarat",
        linkText: "View NIRF Ranked Colleges",
        linkUrl: "#",
        logo: "https://image-static.collegedunia.com/public/college_data/images/agencyLogo/nirf1569843987.png?h=89.35&w=164.59&mode=stretch",
    },
    {
        heading: "IIM Ahmedabad Outlook Ranking",
        rank: "#1",
        description: "out of 25 in India 2025",
        linkText: "View Outlook Ranked Colleges",
        linkUrl: "#",
        logo: "https://image-static.collegedunia.com/public/college_data/images/agencyLogo/outlook1569844006.png?h=89.35&w=164.59&mode=stretch", // fake link
    },
];

export default function RankingsBlock() {
    return (
        <div className="bg-white rounded-xl shadow border border-gray-200 p-0 max-w-[850px] mx-auto mt-8">
            {/* Section Heading */}
            <div className="px-6 pt-5">
                <div className="font-semibold text-lg text-gray-800">IIM Ahmedabad Rankings 2025</div>
                <div className="text-sm text-gray-500 mb-3">
                    You can check college rankings with different ranking agencies.
                </div>
                {/* Filter Pills */}
                <div className="flex gap-2 mb-2">
                    <button className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-600">
                        MBA
                    </button>
                    <button className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                        Overall
                    </button>
                </div>
            </div>

            {/* Agency Rankings */}
            <div className="divide-y divide-dotted divide-gray-300">
                {agencies.map((agency) => (
                    <div key={agency.heading} className="flex items-center justify-between px-6 py-2">
                        {/* Left Info */}
                        <div className="flex flex-col gap-1">
                            <div className="font-medium text-gray-800">{agency.heading}</div>
                            <div className="flex items-baseline gap-1 mt-1">
                                <span className="text-orange-500 text-lg font-bold flex items-center">
                                    <span className="mr-1">{agency.rank}</span>
                                    <span className="text-yellow-400">{'\u2605'}</span>
                                </span>
                                <span className="text-gray-600 text-sm font-normal ml-1">
                                    {agency.description}
                                </span>
                            </div>
                            {agency.subline && (
                                <div className="text-gray-800 text-sm font-semibold mt-0.5">{agency.subline}</div>
                            )}
                            {agency.linkText && (
                                <a
                                    href={agency.linkUrl}
                                    className="text-blue-600 text-xs font-semibold underline mt-1 w-fit text-decoration-none"
                                >
                                    {agency.linkText}
                                </a>
                            )}
                        </div>
                        <div className="ml-4">
                            <img
                                src={agency.logo}
                                alt="agency-logo"
                                className="w-40 h-20 object-contain bg-white border border-gray-200 rounded-lg"
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-center px-6 pb-5 pt-1">
                <button className="rounded-full border-2 border-gray-300 px-6 py-2 text-gray-800 font-medium text-sm hover:bg-gray-100 transition">
                    View All Agencies Data
                </button>
            </div>
        </div>
    );
}