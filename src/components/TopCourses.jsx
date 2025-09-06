import React from "react";

const TopCourses = () => {
  const courses = [
    {
      title: "PG Programme in Food and Agri-Business Management (PGP-FABM)",
      duration: "2 Years",
      fees: "₹2700000",
      fullTime: true,
    },
    {
      title: "Ph.D. Management",
      duration: "3 Years",
      fees: "₹45667",
      fullTime: true,
    },
    {
      title: "PGPX",
      duration: "1 Year",
      fees: "₹6750000",
      fullTime: true,
    },
  ];

  return (
    <div className="max-w-md bg-white rounded-lg border p-6 mt-6">
      <h4 className="text-lg font-semibold mb-4">Top Courses</h4>
      {courses.map((course, index) => (
        <div key={index} className="mb-4 border-b last:border-b-0 pb-4 last:pb-0">
          <h6 className="font-medium text-gray-900">{course.title}</h6>
          <div className="flex items-center text-sm text-gray-500 mt-1">
            <span className="mr-1">🕒</span>
            <span>Course Duration: {course.duration}</span>
          </div>
          <div className="text-green-600 font-semibold text-sm mt-1">
            {course.fees} <span className="text-gray-500 font-normal">First Year Fees</span>
          </div>
          <div className="text-sm text-gray-600">Full Time</div>
        </div>
      ))}
      <button className="w-full mt-2 border border-gray-300 rounded-full py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
        View All Courses
      </button>
    </div>
  );
};

export default TopCourses;