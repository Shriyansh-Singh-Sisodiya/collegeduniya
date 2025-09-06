import React from "react";

const institutes = [
  {
    name: "Indian Institute of Management ...",
    rating: 4.3,
    reviews: 57,
    course: "MBA/PGDM - Master of Business Administration",
    fee: "₹500000",
    feeNote: "First year Fees",
    logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1756799898Logoo.png?h=72&w=72&mode=stretch",
  },
  {
    name: "IIM Amritsar - Indian Institute of...",
    rating: 4.3,
    reviews: 94,
    course: "MBA/PGDM - Master of Business Administration",
    fee: "₹965000",
    feeNote: "First year Fees",
    logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1626151729Screenshot20210713101825.png?h=72&w=72&mode=stretch",
  },
  {
    name: "IIMI - Indian Institute of...",
    rating: 4.3,
    reviews: 82,
    course: "BBA/BMS - Bachelor of Business Administration",
    fee: "₹550679",
    feeNote: "First year Fees",
    logo: "https://image-static.collegedunia.com/public/college_data/images/logos/15040011233170612211130512732232635840n.jpg?h=72&w=72&mode=stretch",
  },
  {
    name: "IIML - Indian Institute of...",
    rating: 4.2,
    reviews: 93,
    course: "MBA/PGDM - Master of Business Administration",
    fee: "₹1095000",
    feeNote: "First year Fees",
    logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1408968357iiml.jpg?h=72&w=72&mode=stretch",
  },
  {
    name: "IIMK - Indian Institute of...",
    rating: 4.2,
    reviews: 40,
    course: "MBA/PGDM - Master of Business Administration",
    fee: "₹1175000",
    feeNote: "First year Fees",
    logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1408967753iim.jpg?h=72&w=72&mode=stretch",
  },
  {
    name: "MDI Gurgaon",
    rating: 4.2,
    reviews: 163,
    course: "Executive MBA - Master of Business Administration",
    fee: "₹1670000",
    feeNote: "Total Fees",
    logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1389950262MDI_new_logo.jpg?h=72&w=72&mode=stretch",
  },
];

const StudentAlsoVisited = () => {
  return (
    <div className="max-w-md bg-white rounded-xl  border p-4 overflow-y-scroll h-[500px] ">
      <h5 className="text-lg font-bold mb-4">Student Also Visited</h5>

      {institutes.map((item, index) => (
        <div key={index} className="flex justify-between items-start mb-4 border-b pb-1 last:border-none">
          <div className="flex-1 pr-3">
            <p className="font-medium text-gray-800">{item.name}</p>
            <div className="flex items-center text-sm text-gray-600 mt-1">
              <span className="text-yellow-500 font-semibold mr-1">{item.rating}</span>
              <span>⭐ ({item.reviews} Reviews)</span>
            </div>
            <p className="text-sm text-gray-700 mt-1">{item.course}</p>
            <p className="text-sm text-green-600 mt-1">
              {item.fee} <span className="text-gray-500">{item.feeNote}</span>
            </p>
          </div>
          <div className="w-14 h-14 flex-shrink-0">
            <img
              src={item.logo}
              alt="logo"
              className="w-full h-full object-contain rounded"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentAlsoVisited;
