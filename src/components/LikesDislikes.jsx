import React, { useState } from "react";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";

export default function LikesDislikes() {
    const [showLastTwoLikes, setShowLastTwoLikes] = useState(true);
    const [showLastTwoDislikes, setShowLastTwoDislikes] = useState(true);

    const likes = [
        "All the faculties are excellent and not to be comparisons in any aspects. They use a unique methodology to teach any difficult topics very easily. ~ Bali Sharma, MBA",
        "The placement cell at IIMA holds considerable clout with leading companies and this reputation helps students claim not only a guaranteed placement at leading companies but also of their choice. The breadth of industries is also quite commendable. ~ Aditya Govil, MBA",
        "The faculty and the teaching experience is top class. With world renowned faculty and interactive teaching methods, students are forced to think differently leading to immensely healthy and fruitful discussions. ~ Aditya Govil, MBA",
        "The campus life is one in lifetime experience ~ Kalpana Mahala, PGPM",
        "Students from diverse backgrounds helped me learn a lot ~ Kalpana Mahala, PGPM",
    ];

    const dislikes = [
        "I dislike some not have learning facilities ~ Review Guru, PG Program",
        "Mosquitoes (huge and every year students get infected with dengue) ~ Sony Praneetha Dasari, PG Program",
        "Rigorous schedule, even on Saturdays during few terms ~ Saxena Niranjana, PG Program",
        "The development in some areas are needed for better views. ~ Bali Sharma, MBA",
        "I dislike Waste products management is poor ~ Review Guru, PG Program",
    ];

    return (
        <div className=" flex gap-3 justify-center mt-8 flex-wrap">
            {/* Likes Card */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 w-[380px] min-h-[400px] flex flex-col justify-between">
                <div className="flex items-center mb-2">
                    <FaThumbsUp className="text-green-600 mr-2" />
                    <span className="font-semibold text-green-700 text-lg">Likes</span>
                </div>
                <ul className="text-sm text-green-900 space-y-4 pl-4 list-disc">
                    {likes.slice(0, -2).map((like, idx) => (
                        <li key={idx}>{like}</li>
                    ))}
                    {showLastTwoLikes &&
                        likes.slice(-2).map((like, idx) => (
                            <li key={`last-like-${idx}`}>{like}</li>
                        ))}
                </ul>
                <button
                    className="mt-2 text-green-600 hover:underline text-xs font-semibold cursor-pointer"
                    onClick={() => setShowLastTwoLikes(!showLastTwoLikes)}
                >
                    {showLastTwoLikes ? "Hide Likes" : "Show Likes"}
                </button>
            </div>

            {/* Dislikes Card */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 w-[380px] min-h-[400px] flex flex-col justify-between">
                <div className="flex items-center mb-2">
                    <FaThumbsDown className="text-red-600 mr-2" />
                    <span className="font-semibold text-red-700 text-lg">Dislikes</span>
                </div>
                <ul className="text-sm text-red-900 space-y-4 pl-4 list-disc">
                    {dislikes.slice(0, -2).map((dislike, idx) => (
                        <li key={idx}>{dislike}</li>
                    ))}
                    {showLastTwoDislikes &&
                        dislikes.slice(-2).map((dislike, idx) => (
                            <li key={`last-dislike-${idx}`}>{dislike}</li>
                        ))}
                </ul>
                <button
                    className="mt-2 text-red-600 hover:underline text-xs font-semibold cursor-pointer"
                    onClick={() => setShowLastTwoDislikes(!showLastTwoDislikes)}
                >
                    {showLastTwoDislikes ? "Hide Dislikes" : "Show Dislikes"}
                </button>
            </div>
        </div>
    );
}
