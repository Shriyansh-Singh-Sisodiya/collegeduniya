import React from 'react';
import TableComponent from './TableComponent';
import TopCourses from './TopCourses';
import NewsFeed from './NewsFeed';
import FacultiesCard from './FacultiesCard';
import StudentAlsoVisited from './StudentAlsoVisited';
import CourseTable from './CourseTable';
import MostLikedReview from './MostLikedReview';
import LikesDislikes from './LikesDislikes';
import TopRecruiters from './recruiterLogos ';
import ImportantDatesCard from './ImportantDatesCard';
import RankingsBlock from './RankingBlock';
const IIMAhmedabadPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Section */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg border p-6">
            {/* Author Info */}
            <div className="flex items-center mb-6">
              <img
                src="https://image-static.collegedunia.com/public/image/04-Jul_17:01_1745381056090.jpeg?h=35&w=35&mode=stretch"
                alt="Profile"
                className="w-10 h-10 rounded-full mr-3"
              />
              <div>
                <p className="text-sm font-medium">
                  Lakshya Mahar <span className="text-green-600">✓</span>
                </p>
                <p className="text-xs text-gray-600 opacity-70">
                  Content Strategist | Updated on - Aug 21, 2025
                </p>
              </div>
            </div>

            {/* News Section */}
            <div className="bg-gray-50 p-4 mb-6 rounded-lg">
              <h5 className="text-lg font-semibold mb-3">IIM Ahmedabad Latest Updates and News</h5>
              <ul className="list-none p-0">
                <li className="mb-2">
                  <span className="text-red-600">05 Sep, 2025</span> NIRF Management Ranking 2025 released. IIM Ahmedabad ranked 1 out of 100 colleges in India.
                </li>
                <li className="mb-2">
                  <span className="text-red-600">27 Aug, 2025</span> CAT 2025 Registration started for MBA/PGDM. Last date September 13, 2025. CAT Exam on November 30, 2025.
                </li>
                <li>
                  <span className="text-red-600">21 Jul, 2025</span> Final Placement Report 2025 released for MBA-PGPX. Max Domestic Package INR 76.5 LPA. <a href="#" className="text-blue-600 hover:underline">Check Details</a>
                </li>
              </ul>
            </div>

            {/* Overview */}
            <div className="mb-6">
              <p className="text-gray-800">
                <strong>Indian Institute of Management Ahmedabad</strong> (IIM Ahmedabad), established in <b>1961</b>, is one of India’s top business schools. It was the first B-School to get EQUIS accreditation.
              </p>
              <p className="text-gray-800">
                Ranked <b>1 in India</b> by NIRF, IIRF, Collegedunia, and The Week Rankings 2025. Globally ranked <b>31</b> (Financial Times 2025) and <b>61</b> (QS 2025).
              </p>
              <p className="text-gray-800">
                The flagship program is the <b>MBA (PGP)</b>. Fees: <b>INR 27.5 Lakhs</b>. Admission via <b>CAT + AWT + PI</b>.
              </p>
              <p className="text-gray-800">
                2025 Placements: <b>100% placement</b>. Top recruiters: BCG (35), Accenture Strategy (30), Goldman Sachs (9), Avendus Capital (7). Consumer Tech hiring grew by 800%.
              </p>
            </div>

            {/* MBA Fees Section */}
            <div className="mb-6">
              <h4 className="text-xl font-semibold mb-3">IIM Ahmedabad MBA Fees</h4>
              <p className="text-gray-800">
                IIM Ahmedabad MBA Admission is based on the CAT scores, followed by AWT and a Personal Interview. For MBA admission, candidate must have completed graduation with 50% marks from a recognized university. IIM Ahmedabad MBA Fee 2025 is INR 27.5 lakhs for the entire course duration.
              </p>
              <h5 className="text-lg font-semibold mt-4">Expenses</h5>
              <p className="text-gray-800">
                The programme fee is INR 27,50,000/- for the PGP 2025-27 batch (inclusive of tuition fees of INR 20,10,000/-). The programme fee does not cover personal expenses on boarding, laptop computer, travel, clothes, stationery, laundry, etc. All students are required to have a personal computer. The institute can also arrange to buy this locally.
              </p>
              <p className="text-gray-800">The programme fee for future batches will be announced later.</p>
            </div>

            {/* MBA-FABM Fees Section */}
            <div className="mb-6">
              <h4 className="text-xl font-semibold mb-3">IIM Ahmedabad MBA-FABM Fees</h4>
              <p className="text-gray-800">
                IIM Ahmedabad MBA-FABM Admission is based on the CAT scores, followed by AWT and a Personal Interview. For MBA-FABM admission, candidate must have completed graduation with 50% marks from a recognized university. IIM Ahmedabad MBA-FABM fee 2025 is INR 27.5 lakhs for the entire course duration.
              </p>
              <h5 className="text-lg font-semibold mt-4">Expenses</h5>
              <p className="text-gray-800">
                The programme fee is INR 27,50,000/- for the PGP-FABM 2025-27 batch (inclusive of tuition fees of INR 20,10,000/-). The programme fee does not cover personal expenses on boarding, laptop computer, travel, clothes, stationery, laundry, etc. All students are required to have a personal computer. The institute can also arrange to buy this locally.
              </p>
              <p className="text-gray-800">The programme fee for future batches will be announced later.</p>
            </div>

            {/* Courses & Fees Table */}
            <div className="mb-6">
              <h4 className="text-xl font-semibold mb-3">IIM Ahmedabad Top Courses & Fees</h4>
              <table className="iim-table w-full border-collapse">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Eligibility</th>
                    <th>Total Fees</th>
                    <th>Hostel Fees</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><a href="#" className="course-link">MBA</a></td>
                    <td>Graduation with 50% marks + CAT</td>
                    <td>INR 27.5 lakhs</td>
                    <td>INR 1.71 lakhs</td>
                  </tr>
                  <tr>
                    <td><a href="#" className="course-link">MBA-FABM</a></td>
                    <td>Graduation with 50% marks + CAT</td>
                    <td>INR 27.5 lakhs</td>
                    <td>INR 1.71 lakhs</td>
                  </tr>
                  <tr>
                    <td><a href="#" className="course-link">MBA-PGPX</a></td>
                    <td>Graduation with 50% marks + GMAT/GRE</td>
                    <td>INR 34.15 lakhs – INR 36.20 lakhs</td>
                    <td>INR 1.71 lakhs</td>
                  </tr>
                  <tr>
                    <td><a href="#" className="course-link">FDP</a></td>
                    <td>Post Graduation</td>
                    <td>INR 1.38 lakhs</td>
                    <td>INR 1.71 lakhs</td>
                  </tr>
                  <tr>
                    <td><a href="#" className="course-link">ePGD</a></td>
                    <td>Graduation + CAT</td>
                    <td>INR 12 lakhs</td>
                    <td>INR 1.71 lakhs</td>
                  </tr>
                  <tr>
                    <td><a href="#" className="course-link">MBA-BPGP</a></td>
                    <td>Graduation with 50% marks + CAT/GMAT/GRE or IIMA Test</td>
                    <td>INR 20 lakhs</td>
                    <td>INR 1.71 lakhs</td>
                  </tr>
                  <tr>
                    <td><a href="#" className="course-link">EPGP</a></td>
                    <td>Graduation</td>
                    <td>INR 20 lakhs</td>
                    <td>INR 1.71 lakhs</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Table of Content */}
            <div className="mb-6">
              <h4 className="text-xl font-semibold mb-3">Table of Content</h4>
              <ol className="list-decimal pl-5">
                <li><a href="#mba-fees" className="text-blue-600 hover:underline">IIM Ahmedabad MBA Fees</a></li>
                <li><a href="#mba-fabm-fees" className="text-blue-600 hover:underline">IIM Ahmedabad MBA-FABM Fees</a></li>
                <li><a href="#mba-pgpx-fees" className="text-blue-600 hover:underline">IIM Ahmedabad MBA-PGPX Fees</a></li>
                <li><a href="#mba-bpgp-fees" className="text-blue-600 hover:underline">IIM Ahmedabad MBA-BPGP Fees</a></li>
                <li><a href="#fdp-fees" className="text-blue-600 hover:underline">IIM Ahmedabad FDP Fees</a></li>
                <li><a href="#scholarship" className="text-blue-600 hover:underline">IIM Ahmedabad Scholarship</a></li>
                <li><a href="#faqs" className="text-blue-600 hover:underline">IIM Ahmedabad FAQs</a></li>
              </ol>
            </div>

            <TableComponent />
            <div className="mt-6">
              <img
                src="https://image-static.collegedunia.com/public/image/iim_1__bba0da17fd3be5747d4f8f81af43b6b0.jpg"
                alt="IIM Ahmedabad Campus"
                className="w-full rounded-lg"
              />
            </div>
            <CourseTable/>
            <MostLikedReview/>
            <LikesDislikes/>
            <TopRecruiters/>
            <ImportantDatesCard/>
            <RankingsBlock/>
          </div>
        </div>

        {/* Right Section */}
        <div className="lg:w-1/3 space-y-6">
          {/* Buttons */}
          <div className="text-center">
            <h4 className="text-lg font-semibold mb-4">Are You Interested In This College</h4>
            <button className="w-full bg-orange-500 text-white font-semibold py-3 rounded-5 mb-3 hover:bg-orange-600">
              Apply Now →
            </button>
            <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-5 hover:bg-blue-700">
              Download Brochure ↓
            </button>
          </div>

          {/* Predictor Images */}
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://image-static.collegedunia.com/public/image/write-review-1-156.svg"
              alt="review"
              className="w-full rounded-lg"
            />
            <img
              src="https://image-static.collegedunia.com/public/image/college-predictor-3-156.svg"
              alt="predictor"
              className="w-full rounded-lg"
            />
          </div>

          {/* Videos */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h5 className="text-lg font-semibold mb-4">Videos</h5>
            <div
              className="w-full h-48 bg-cover rounded-lg mb-3"
              style={{ backgroundImage: `url("https://i.ytimg.com/vi/n2mqjzy7nSY/hqdefault.jpg")` }}
            ></div>
            <div
              className="w-full h-48 bg-cover rounded-lg"
              style={{ backgroundImage: `url("https://i.ytimg.com/vi_webp/gXF-IKJFxAs/hqdefault.webp")` }}
            ></div>
            <button className="w-full mt-3 border border-gray-300 rounded-full py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
              View All Videos
            </button>
          </div>

          {/* Suggested Communities */}
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-lg font-semibold mb-4">Suggested Communities</h2>
            <ul className="space-y-3">
              {[
                {
                  name: "Indian Institute of Management - [IIMA], Ahmedabad",
                  logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1701684988Screenshot20231204at3.46.10PM.png?h=72&w=72&mode=stretch",
                },
                {
                  name: "Narsee Monjee Institute of Management Studies - [NMIMS]...",
                  logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1506323004Logo.jpg?h=72&w=72&mode=stretch",
                },
                {
                  name: "IIM Bangalore - Indian Institute of Management, Bangalore",
                  logo: "https://image-static.collegedunia.com/public/college_data/images/logos/col30730.png?h=72&w=72&mode=stretch",
                },
                {
                  name: "Faculty of Management Studies - [FMS], New Delhi",
                  logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1389689790logo.gif?h=72&w=72&mode=stretch",
                },
                {
                  name: "Indian Institute of Management - [IIMA], Ahmedabad",
                  logo: "https://image-static.collegedunia.com/public/college_data/images/logos/1450952592Untitled.jpg?h=72&w=72&mode=stretch",
                },
              ].map((item, index) => (
                <li key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                  <span className="text-gray-800 text-sm flex-1 pr-4">{item.name}</span>
                  <img src={item.logo} alt="Logo" className="w-12 h-12" />
                </li>
              ))}
            </ul>
          </div>

          {/* Write a Review */}
          <div className="rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 to-blue-900 text-white p-6">
            <h4 className="text-xl font-semibold mb-3">Write a Review & Win Monthly Prizes</h4>
            <span className="text-orange-400 text-lg">
              up to <span className="font-bold">₹1000000*</span>
            </span>
            <p className="text-sm text-gray-300 mt-1">"Extra Cash for Selected Colleges"</p>
            <div className="mt-4 text-center">
              <p className="text-sm">Winners Will Get</p>
              <img
                src="https://image-static.collegedunia.com/public/asset/img/write-review/two.png"
                alt="Winner Icon"
                className="mx-auto mt-2"
              />
            </div>
            <button className="w-full bg-orange-500 text-white font-semibold py-2 rounded-full mt-4 hover:bg-orange-600">
              Start Writing
            </button>
          </div>

          {/* Photos */}
          <div className="bg-white rounded-lg border p-6">
            <h4 className="text-lg font-semibold mb-4">Photos</h4>
            <div className="grid grid-cols-2 gap-4">
              {[
                "https://image-static.collegedunia.com/public/reviewPhotos/1019674/1000022073.jpg?h=90.56&w=161&mode=stretch",
                "https://image-static.collegedunia.com/public/reviewPhotos/1019674/1000022074.jpg?h=90.56&w=161&mode=stretch",
                "https://image-static.collegedunia.com/public/reviewPhotos/1019674/1000022078.png?h=90.56&w=161&mode=stretch",
                "https://image-static.collegedunia.com/public/reviewPhotos/1019674/1000022067.jpg?h=90.56&w=161&mode=stretch",
                "https://image-static.collegedunia.com/public/reviewPhotos/1019674/1000022075.jpg?h=90.56&w=161&mode=stretch",
                "https://image-static.collegedunia.com/public/reviewPhotos/1019674/1000022068.jpg?h=90.56&w=161&mode=stretch",
              ].map((src, index) => (
                <img key={index} src={src} alt={`Photo ${index + 1}`} className="rounded-lg w-full" />
              ))}
            </div>
            <button className="w-full mt-4 border border-gray-300 rounded-full py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
              View All Photos
            </button>
          </div>

          <TopCourses />
          <NewsFeed />
          <FacultiesCard />
          <StudentAlsoVisited />
        </div>
      </div>
    </div>
  );
};

export default IIMAhmedabadPage;