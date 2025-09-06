import React from 'react';
import { PiDotsNineBold } from "react-icons/pi";
import { IoReorderThreeSharp } from "react-icons/io5";
import { PiStudent } from "react-icons/pi";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-4 py-4 border-b border-gray-200" style={{ height: '72px' }}>
      {/* Left Section: Logo, Button, and Search */}
      <div className="flex items-center gap-4">
        {/* Image: Replace with local import (e.g., import logo from './assets/cd_logo_dark_new.png') if available */}
        <img
          src="https://image-static.collegedunia.com/public/images/cd_logo_dark_new.png"
          alt="CollegeDunia Logo"
          className="h-10 w-auto"
        />
        <button
          className="bg-gray-200 rounded-full px-4 py-2 text-gray-700 font-medium text-sm flex items-center gap-1 cursor-pointer"
          style={{ color: '#ff7900', backgroundColor: 'transparent', fontWeight: 'lighter' }}
        >
          <i className="fa-solid fa-graduation-cap"></i>
          Select Goal & <i className="fa-solid fa-location-dot"></i>City
          <i className="fa-solid fa-chevron-down text-gray-500 text-xs"></i>
        </button>
        <div className="relative">
          <input
            type="text"
            placeholder="Search for Colleges, Exams, Courses and More."
            className="bg-white border border-gray-300 rounded-full pl-10 pr-1 py-2 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-orange-500"
            style={{ width: '630px' }}
          />
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
        </div>
      </div>

      {/* Right Section: Write a Review, Explore, and Icons */}
      <div className="flex items-center">
        <div className="flex flex-col items-start mr-10">
          <a href="#" className="text-black text-sm leading-none cursor-pointer">
            Write a Review
          </a>
          <span
            className="text-orange-600 text-xs mt-0.5"
            style={{
              backgroundColor: '#ff7900',
              color: 'white',
              width: '76px',
              fontSize: '10px',
              padding: '1.5px 3px',
            }}
          >
            Get Upto ₹500*
          </span>
        </div>
        <div className="flex items-center">
          <span className="flex items-center gap-1">
            <PiDotsNineBold />
          </span>
          <a
            href="#"
            className="text-gray-700 font-medium text-sm flex items-center gap-1 cursor-pointer ml-1 mr-3 translate-y-[-1px]"
          >
            Explore
          </a>
        </div>
        <div
          className="relative flex"
          style={{
            border: 'solid 1px black',
            borderRadius: '20px',
            padding: '3px 7px',
          }}
        >
          <IoReorderThreeSharp className="text-gray-500 text-xl cursor-pointer" />
          <PiStudent className="text-orange-500 text-xl cursor-pointer ml-2" />
          <span className="bg-red-500 rounded-full w-2 h-2 absolute top-0 right-0"></span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;