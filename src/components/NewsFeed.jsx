import React from "react";

const newsItems = [
  {
    title:
      "NIRF Rankings 2025 Released; IIT Madras Leads in Overall and Engineering Categories",
    time: "1 day Ago",
    image: "https://image-static.collegedunia.com/public/image/04-15:51-NIRF%20Ranking%202025.png?h=72&w=72&mode=stretch", // Replace with your actual image path
  },
  {
    title:
      "GMAT vs CAT: Choose the Right MBA Entrance and Know the Difference between CAT and GMAT",
    time: "1 week Ago",
    image: "https://image-static.collegedunia.com/public/image/15-14:31-Featured%20new%20Admission%20cat89.png?h=72&w=72&mode=stretch",
  },
  {
    title:
      "CAT LR Preparation 2023: Check Calendar Questions with Solutions",
    time: "2 weeks Ago",
    image: "https://image-static.collegedunia.com/public/image/02-13:47-Featured%20new%20Admission%20Calender.png?h=72&w=72&mode=stretch",
  },
  {
    title:
      "CAT Logical Reasoning Preparation 2023: Check LR Quiz with Solutions",
    time: "2 weeks Ago",
    image: "https://image-static.collegedunia.com/public/image/29-16:22-Featured%20new%20Admission%20cat%20Logical%20Quiz.png?h=72&w=72&mode=stretch",
  },
];

const NewsFeed = () => {
  return (
    <div className="max-w-md bg-white rounded-lg  border p-4 overflow-y-scroll h-[500px] mt-10 ">
      <h4 className="text-lg font-semibold mb-4">News</h4>

      {newsItems.map((item, index) => (
        <div key={index} className="mb-4 border-b pb-4 flex justify-between items-start last:border-none last:pb-0">
          <div className="pr-3 flex-1">
            <p className="text-sm text-gray-800 font-medium leading-snug">{item.title}</p>
            <p className="text-xs text-gray-500 mt-1">{item.time}</p>
          </div>
          <div className="w-16 h-16 flex-shrink-0">
            <img
              src={item.image}
              alt="news-thumbnail"
              className="w-full h-full object-cover rounded-md"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsFeed;
