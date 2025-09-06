import React from 'react';
import './TableComponent.css';

const TableComponent = () => {
  return (
    <table className="iim-table w-full border-collapse my-6">
      <tbody>
        <tr>
          <th>Particulars</th>
          <th>Details</th>
        </tr>
        <tr>
          <td>Name of the College</td>
          <td>Indian Institute of Management Ahmedabad (IIM Ahmedabad)</td>
        </tr>
        <tr>
          <td>Establishment Year | Ownership</td>
          <td>1961 | Public</td>
        </tr>
        <tr>
          <td>Accreditation</td>
          <td>EQUIS</td>
        </tr>
        <tr>
          <td>Location</td>
          <td>Manekbag, Ahmedabad</td>
        </tr>
        <tr>
          <td>Scholarship Available</td>
          <td>Yes</td>
        </tr>
        <tr>
          <td>Outlook Ranking<br />(MBA Category 2025)</td>
          <td>1</td>
        </tr>
        <tr>
          <td>Financial Times Ranking<br />(MBA Category 2025)</td>
          <td>31</td>
        </tr>
        <tr>
          <td>Flagship Course</td>
          <td>MBA</td>
        </tr>
        <tr>
          <td>Total Fee (PGDM)</td>
          <td>INR 26.5 lakhs</td>
        </tr>
        <tr>
          <td>Highest Domestic Package<br />(MBA-PGPX)</td>
          <td>INR 76.50 LPA (2025)</td>
        </tr>
        <tr>
          <td>Median Package<br />(MBA-PGPX)</td>
          <td>INR 34.41 LPA (2025)</td>
        </tr>
        <tr>
          <td>Average Package<br />(MBA-PGPX)</td>
          <td>INR 37.25 LPA (2025)</td>
        </tr>
        <tr>
          <td>Top Recruiter</td>
          <td>BCG, Accenture Strategy, McKinsey & Company, Goldman Sachs, Avendus Capital, Adani Group, Aditya Birla Group, and more</td>
        </tr>
        <tr>
          <td>Application mode</td>
          <td>Online</td>
        </tr>
        <tr>
          <td>Examination Criteria</td>
          <td>CAT</td>
        </tr>
        <tr>
          <td>Address</td>
          <td>2GMM+54C, Sargam Marg, I I M, Vastrapur, Ahmedabad, Gujarat 380015</td>
        </tr>
        <tr>
          <td>Contact Info</td>
          <td>
            Email: <a href="mailto:admission@iima.ac.in">admission@iima.ac.in</a><br />
            Helpline: +91-79-7152 4632/33
          </td>
        </tr>
        <tr>
          <td>Official Website</td>
          <td>
            <a href="https://www.iima.ac.in" target="_blank" rel="noopener noreferrer">
              iima.ac.in
            </a>
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default TableComponent;