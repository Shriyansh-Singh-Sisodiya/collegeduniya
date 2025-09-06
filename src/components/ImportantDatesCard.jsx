import React from "react";

const filters = [
  "MBA/PGDM",
  "Executive MBA",
  "M.Phil/Ph.D In Management",
  "All"
];

const importantEvents = [
  {
    event: "CAT 2025 Application Dates for Admission [MBA]",
    status: "Ongoing",
    date: "Aug 01, 2025 - Sep 13, 2025"
  },
  {
    event: "CAT Registration",
    status: "Ongoing",
    date: "Aug 01, 2025 - Sep 13, 2025"
  },
  {
    event: "CAT Admit Card",
    status: "",
    date: "Nov 05, 2025"
  },
  {
    event: "CAT Exam Date",
    status: "",
    date: "Nov 30, 2025"
  }
];

const expiredEvents = [
  {
    event: "Date of Final Selection for Admission 2025 [MBA] (BPGP)",
    date: "May 13, 2025"
  },
  {
    event: "Last Submission Date of Application for Admission 2025 [MBA] (BPGP)",
    date: "	Mar 25, 2025"
  },
];

export default function ImportantDatesCard() {
  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 p-0 max-w-[850px] mx-auto mt-8">
      {/* Title */}
      <div className="px-6 pt-5 pb-2">
        <span className="font-semibold text-lg text-gray-800">
          IIM Ahmedabad Upcoming Important Dates 2025
        </span>
      </div>
      {/* Filters */}
      <div className="px-6 flex flex-wrap gap-2 mb-3">
        {filters.map((filter, i) => (
          <button
            key={i}
            type="button"
            className={`px-3 py-1 rounded-full text-xs font-medium 
              ${filter === "All"
                ? "bg-gray-100 text-black-700 border border-gray-300"
                : "bg-blue-100 text-black-600 border border-blue-100"
              }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Important Events Table */}
      <div className="px-6 pb-1">
        <div className="font-medium text-base mb-1">Important Events</div>
        <div className="overflow-x-auto">
          <table className="w-full bg-white border rounded text-[15px]">
            <thead>
              <tr className="bg-blue-50">
                <th className="py-2 px-3 font-semibold text-gray-700 text-left border border-gray-200">
                  Events
                </th>
                <th className="py-2 px-3 font-semibold text-gray-700 text-left border border-gray-200">
                  Dates
                </th>
              </tr>
            </thead>
            <tbody>
              {importantEvents.map((row, i) => (
                <tr key={i}>
                  <td className="py-2 px-3 border border-gray-200 font-normal">
                    {row.event}
                  </td>
                  <td className="py-2 px-3 border border-gray-200 flex items-center gap-2 font-normal">
                    {row.status === "Ongoing" && (
                      <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-md mr-2">
                        Ongoing
                      </span>
                    )}
                    {row.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="px-6 pb-5 mt-4">
        <div className="font-medium text-base mb-1 text-gray-700">Expired Events</div>
        <div className="overflow-x-auto">
          <table className="w-full bg-white border rounded text-[15px]">
            <thead>
              <tr className="bg-blue-50">
                <th className="py-2 px-3 font-semibold text-gray-700 text-left border border-gray-200">
                  Events
                </th>
                <th className="py-2 px-3 font-semibold text-gray-700 text-left border border-gray-200">
                  Dates
                </th>
              </tr>
            </thead>
            <tbody>
              {expiredEvents.map((row, i) => (
                <tr key={i}>
                  <td className="py-2 px-3 border border-gray-200 font-normal">
                    {row.event}
                  </td>
                  <td className="py-2 px-3 border border-gray-200 font-normal">
                    {row.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}