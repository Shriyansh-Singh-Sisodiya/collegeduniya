import React from "react";

const faculties = [
  {
    name: "Saravanan A",
    position: "Assistant Professor of Strategy",
  },
  {
    name: "Promila Agarwal",
    position: "Associate Professor of Human Resources Management",
  },
  {
    name: "Sobhesk Agarwalla",
    position: "Professor of Finance and Accounting",
  },
];

const FacultiesCard = () => {
  return (
    <div className="max-w-md bg-white rounded-lg border p-6">
      <h5 className="text-lg font-semibold mb-4">Faculties</h5>
      {faculties.map((faculty, index) => (
        <div key={index} className="mb-4 last:mb-0">
          <p className="font-medium text-gray-900">{faculty.name}</p>
          <p className="text-sm text-gray-600">{faculty.position}</p>
          {index !== faculties.length - 1 && <hr className="my-3 border-gray-200" />}
        </div>
      ))}
      <button className="w-full mt-4 border border-gray-300 rounded-full py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
        View All Faculties
      </button>
    </div>
  );
};

export default FacultiesCard;