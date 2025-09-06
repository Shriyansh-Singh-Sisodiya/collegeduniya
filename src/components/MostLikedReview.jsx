import React, { useState } from "react";
import { FaStar, FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa";

export default function MostLikedReview() {
  const [isExpanded, setIsExpanded] = useState(false);

  // Dummy user/profile info
  const reviewer = {
    name: "Bali Sharma",
    profileUrl: "#",
    inst: "IIMA - Indian Institute of Management, MBA, General",
    date: "Reviewed on Jan 27, 2025 (Enrolled 2019)",
    rating: 4.9
  };

  const badges = [
    { label: "Master of Business Administration [MBA]", color: "bg-orange-500 text-white" },
    { label: "Post Graduate Programme in Food and Agri-Business Management [PGP-FABM]", color: "bg-gray-200 text-gray-700" },
  ];

  // Summary/likes/dislikes/curriculum from user
  const summary = "A wonderful journey to catch the goals";
  const likes = [
    "Very talented and multi tasking batchmates are a key factor to study here and they can put forward to each other in the direction of goals.",
    "All the faculties are excellent and not to be comparisons in any aspects. They use a unique methodology to teach any difficult topics very easily.",
    "The placement system are very essential for any students and here they can avail jobs in top companies.",
  ];
  const dislikes = [
    "Some time few topics needs more interaction and discussion so that is required.",
    "The development in some areas are needed for better views."
  ];
  const curriculum = (
    <>
      <span className="font-bold mt-3 block mb-1">Student view on course curriculum</span>
      <span>
        The MBA course offers here is unique so this is a reason to choose this college to complete my MBA degree. the learning which is occurs here is very helpful for future aspect and multi directional approaches are includes for any future academic purpose .this is a best opportunity in this course many subjects such as public policy includes the policies for public, finance (all knowledge related to finance system) marketing (all information about the marketing) and many more about it makes unique in nature for learning in details .the teachers are provided all information they uses a step by step process which is very helpful to learn. this course also make the students very aware about the things happens around the real word and how to adjust herself or himself in different situation to get better results. the improvement in finance subjects because it contains many topics which are not able to understand theoretically so some practical knowledge and visual basis to learn the subject. the frequency and timing of the exams are conducts in few weeks after the completion of each topics. if we prepare well for the exams then we can pass them easily.
      </span>
      <span className="font-bold mt-3 block mb-1">Internship opportunity provided by the college</span>
      <span>
        Many companies from different areas visit the college for recruit the students for different jobs and post.Firstly they select the students for 2 month internship.The short term internship program is very helpful for companies to check the quality of students to perform the work well.They provide some task to the students such as new product launching in markets or presentation of any new products etc.After the completion of these task then members of placement team check the students which are includes in the short term internship program.Companies which are visited for internship are follows consulting companies such as Master Card,BCG. marketing companies such as Nestle,Wipro and many other companies are also visited the campus
      </span>
      <span className="font-bold mt-3 block mb-1">Top company recruiting from the campus , average and maximum package</span>
      <span>
        The placement system in the IIMA starts from December.This includes a three to four days of placement date, includes more than 160 companies are visiting the campus. these companies includes MNCs such as American express,BlackRock, consulting group such as master Card, Indian company such as Aditya Birla group ,Tata group ,Mahindra group technology companies such as Amazon Zomato .In the last almost 460 offers are provided to the students in the placement process.Many years ago someone claim that in campus 100% placement occurs.The average package is around 20LPA and the maximum was 75LPA.
      </span>
      <span className="font-bold mt-3 block mb-1">Yearly fees structure and scholarship</span>
      <span>
        The tuition fees for the MBA at IIMA is 11 lakh per year and 22 lakh for total course.The caution fees 5000 as a refundable if any students damage in the hostel and damage in the college so recovers from them, it is refundable after the completion of course.The hostel fees is almost 120000 for the two years and it is compulsory to avail the hostel facilities as the MBA programs have rules for every students .mess fess is optional and not mandatory and this depending upon the type of meal adopts by the students.there is a central government scholarship that is provided on the basis of the merit and they can avail discount on the tuition fees
      </span>
      <span className="font-bold mt-3 block mb-1">College fest and various activities</span>
      <span>
        In our college many festivals are celebrated but some are unique such as the The Red Bricks Summit which is organised in September and yearly technical festivals which connect the many companies to students to know better in many aspects to view in depth.The cultural festivals also organised in January.In the festival many cultural activities are organise which bring many joy and enjoyed every student to catch the memories.The library is very unique and smart which can be used by many students to gain information in depth.Outside the campus also have libraries but they charge in high amounts.Many finance club,Heritage club and Economics club are running.
      </span>
      <span className="font-bold mt-3 block mb-1">Hostel facilities provided by the college</span>
      <span>
        The hostel must be taken by the students who studied in IIMA because its rules.The hostel facilities at IIMA campus are mostly single rooms and some are have bedroom,hall and kitchens and group of students can live with in them.The single rooms have a bed,almirah,table and chair.The room is includes with bulb,fan,tube light and attached balcony.If students needs more cold air according to temperature conditions they can set coolers in summer season to avoid the warmth.The washroom are having water geyser.The meal charges are includes in the mess and students can pay one time or daily.The quality and taste is maintained in all meals if any students complaint about the food quality then they avoid the mistakes in future.
      </span>
      <span className="font-bold mt-3 block mb-1">Student views on the faculty</span>
      <span>
        IIMA has a very advanced classroom. Teacher and student ratio is appropriate for study well.the curriculum for every subject is made very interesting can make study easily.the courses including economics,marketing finance,public policy etc.this course build up our inner capability and skills required in the upcoming professional journey .Prof.Neharika vohra who taught courses related to entrepreneurship in a very interesting and exciting ways. the courses at IIMA definitely challenging for student to student as every one have there own strength and weakness.Many surprise test are conducted and few students are fails.
      </span>
      <span className="font-bold mt-3 block mb-1">Eligibility Criteria of the college</span>
      <span>
        I had applied to all business colleges in India including IIM Ahmedabad.The others include Bengaluru Kolkata Indore and Lucknow etc These colleges admit the students on the basis of the CAT entrance exam and by a personal interview.The cut off may vari depending on the number of candidates in that year.The single day written essay and personal interview that candidates are called in groups to write an essay on the basis of some keywords,past experience etc . I did not get admitted or shortlisted to IIM Bangalore due to various reason such as lake of work experience. I choose to do MBA from IIM Ahmedabad is it was my dream.
      </span>
      <span className="font-bold mt-3 block mb-1">Nightlife and nearby places</span>
      <span>
        Ahmedabad is a good city for living and study.In Ahmedabad many students from all over the India pursue various courses and make their future.The hostel timing at IIMA a are variable and there is no restriction on entry on exit.The city is also safe for female students .The famous places include the Hun maska corner within the campus and coffee and South Indian foods are available.The city has many Cafe and restaurants for vegetarian.
      </span>
    </>
  );

  return (
    <div className="bg-orange-50 rounded-xl p-0 sm:p-0 mt-8 w-full max-w-[850px] mx-auto border border-orange-200 shadow-sm">
      {/* Badges/Header */}
      <div className="flex flex-col gap-1 px-6 pt-5 pb-1">
        <span className="font-semibold text-base text-[#d56a1a]">Most Liked Reviews</span>
        <div className="flex flex-wrap gap-2 mt-2">
          {badges.map((b, i) => (
            <span key={i} className={`${b.color} px-3 py-1 rounded-full text-xs font-semibold`} style={i === 0 ? { fontSize: "12px" } : {}}>{b.label}</span>
          ))}
        </div>
        <div className="bg-orange-100 rounded-full h-1 mt-4 mb-2 max-w-[170px]">
          <div className="bg-orange-500 h-1 rounded-full w-1/4"></div>
        </div>
      </div>
      {/* Reviewer profile & rating */}
      <div className="flex items-center justify-between gap-4 px-6 pt-2">
        <div className="flex items-center gap-3">
          <span className="bg-green-100 text-green-800 rounded-full w-10 h-10 flex items-center justify-center font-bold text-xl border">
            <FaUserGraduate />
          </span>
          <div className="leading-tight">
            <span className="font-medium text-black-700">{reviewer.name}</span>
            <div>
              <a href={reviewer.profileUrl} className="text-xs text-blue-700 text-decoration-none font-medium mr-1">
                {reviewer.inst}
              </a>
            </div>
            <span className="block text-xs text-gray-500">{reviewer.date}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 min-w-[50px]">
          <span className="font-semibold text-lg text-gray-800">{reviewer.rating}</span>
          <FaStar className="text-yellow-400 w-5 h-5" />
        </div>
      </div>
      {/* Summary */}
      <div className="text-base font-semibold text-gray-700 mt-3 px-6">{summary}</div>
      {/* Expand / Collapse */}
      {isExpanded && (
        <>
          <div className="flex gap-6 mt-2 mb-2 px-6">
            {/* Left likes */}
            <div className="w-1/2">
              <div className="flex items-center gap-2 mb-1">
                <FaThumbsUp className="text-green-600" />
                <span className="font-semibold text-green-700">Likes</span>
              </div>
              <ul className="text-[15px] text-gray-700 space-y-2 list-disc pl-5">
                {likes.map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            </div>
            {/* Right dislikes */}
            <div className="w-1/2">
              <div className="flex items-center gap-2 mb-1">
                <FaThumbsDown className="text-red-500" />
                <span className="font-semibold text-red-600">Dislikes</span>
              </div>
              <ul className="text-[15px] text-gray-700 space-y-2 list-disc pl-5">
                {dislikes.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-4 text-[15px] text-gray-700 border-t border-orange-200 pt-3 font-normal px-6 pb-6">
            {curriculum}
          </div>
          <div className="flex align-items-center bg-orange-200 py-2 px-4 ">
            <img src="https://image-static.collegedunia.com/images/profile/2025-01-06/1736169697_img-1736169696676.png?h=42&w=42&mode=stretch" className="rounded-full"  alt="" />
            <p className="text-sm ms-2 mt-2">See what Aditya Govil from MBA, General (2017) has to say about IIMA - Indian Institute of Management</p>
          </div>
        </>
      )}
      {/* Button - below all */}
      <div className="px-6 pb-5">
        <button
          className="mt-3 text-blue-500 text-xs font-semibold hover:underline"
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? "Show Less" : "...Read More"}
        </button>
      </div>
    </div>
  );
}
