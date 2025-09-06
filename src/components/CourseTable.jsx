import React from "react";

const CourseTable = () => {
  const courses = [
    {
      name: "Executive Post Graduate Diploma in Advanced Business Analytics",
      views: "1.4K",
      fees: "₹12 Lakhs (Total Fees)",
      eligibility: "Graduation + CAT",
      applicationDate: "7 July - 08 Sept 2025",
      action: "Apply Now",
    },
    {
      name: "Master of Business Administration [MBA]",
      views: "920",
      fees: "₹20 Lakhs (Total Fees)",
      eligibility: "Graduation + IAT",
      applicationDate: "-",
      action: "Apply Now",
    },
    {
      name: "EPGP",
      views: "765",
      fees: "₹20 Lakhs (Total Fees)",
      eligibility: "Graduation",
      applicationDate: "7 July - 08 Sept 2025",
      action: "Apply Now",
    },
  ];

  return (
    <div className="container mx-auto p-1">
      <h5 className="text-2xl font-bold mb-4">Popular Part time Courses</h5>
      <table className="w-full text-left border-collapse table-fixed">
        <thead>
          <tr className="bg-blue-100">
            <th className="p-2 border w-[40%]">Course</th>
            <th className="p-2 border w-[15%]">Fees</th>
            <th className="p-2 border w-[15%]">Eligibility</th>
            <th className="p-2 border w-[20%]">Application Date</th>
            <th className="p-2 border w-[10%]">Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              <td className="p-2 border align-top whitespace-normal break-words">
                <div className="flex flex-col sm:flex-row sm:items-center">
                  <span className="text-blue-600 font-bold">{course.name}</span>
                </div>
              </td>
              <td className="p-2 border whitespace-normal break-words">
                <span className="text-green-600">{course.fees}</span><br></br>
                <a href="#" className="text-blue-600 ">
                  Check Details
                </a>
              </td>
              <td className="p-2 border">{course.eligibility}</td>
              <td className="p-2 border">{course.applicationDate}</td>
              <td className="p-2 border">
                <a href="#" className="text-blue-600 font-bold">
                  {course.action}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseTable;
