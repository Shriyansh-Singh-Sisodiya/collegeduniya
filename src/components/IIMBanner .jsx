import React from 'react'
import { FaGreaterThan } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { IoMdHome } from "react-icons/io";
import { FaStarHalfAlt } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { LuWeight } from "react-icons/lu";
const IIMBanner = () => {
  return (
    <>
    <section
  className=" px-40 py-24 text-white"
  style={{ height: "280px",backgroundColor:"#3f4859" }}
>
  <nav
    className="text-sm font-medium flex items-center gap-1"
    style={{ marginTop: "-60px", fontSize: "14px" }}
  >
    <a href="#" className="hover:underline cursor-pointer">
      <i className="fa-solid fa-house" style={{ color: "#53b1fd" }}></i>
    </a>
    <IoMdHome style={{scale:"1.3" ,color:"#53b1fd"}}/>
    <FaGreaterThan style={{scale:"0.7",color:"#53b1fd"}}/>
    <span href="#" className="hover:underline cursor-pointer" style={{ color: "#53b1fd" }}>
      Ahmedabad
    </span><FaGreaterThan style={{scale:"0.7"}}/>
   
    <span >IIM Ahmedabad</span>
    
  </nav>
  <div className="flex items-start mt-2 gap-4">
    <img
      src="https://image-static.collegedunia.com/public/college_data/images/logos/1701684988Screenshot20231204at3.46.10PM.png?h=71.7&w=71.7&mode=stretch"
      alt="IIM Ahmedabad Logo"
      className="w-24 h-24 bg-white rounded-md p-2 " style={{border:"#363d4c 9px solid"}}
    />
    <div className="flex-1">
      <div className="flex justify-between items-center">
        <h4 className="text-2xl font-bold">
          IIM Ahmedabad: Fees, Admission 2026, Courses, Cutoff, Ranking, Placement
        </h4>
      </div>
      <div
        className="text-base font-xs flex items-center gap-2 mt-2"
        style={{ fontSize: "14px" }}
      >
        <span>Manekbag, Ahmedabad</span>
        <span>|</span>
        <span>
          <i className="fa-solid fa-building mr-1"></i>Autonomous University
        </span>
        <span>|</span>
        <span>
          <i className="fa-solid fa-calendar-days mr-1"></i>Est. 1961
        </span>
      </div>
    </div>
    <div className="ml-auto flex flex-col gap-2">
      <div className="flex items-center gap-1">
        <span className="text-2xl font-bold">4.5</span>
        <div className='flex' style={{listStyle:"none",justifyContent:"center",alignItems:"center"}}>
        <li><FaStar className=" text-orange-400"/></li> 
        <li><FaStar className=" text-orange-400"/></li> 
        <li><FaStar className=" text-orange-400"/></li> 
        <li><FaStar className=" text-orange-400"/></li> 
        <li><FaStarHalfAlt className=" text-orange-400"/></li>
        <h6 className="text-sm ml-2">(58 Reviews)</h6>
        </div>
      </div>
      <button
        className="text-white-400 rounded-5 px-2 py-1 border border-white font-medium text-sm hover:bg-white hover:text-black cursor-pointer"
      >
        Will You Get In
      </button>
      <button
        className="text-white-400 rounded-5 px-2 py-1 border border-white font-medium text-sm hover:bg-white hover:text-black cursor-pointer"
      >
        Get Contact Details
      </button>
    </div>
  </div>
  <div className="mt-6 flex gap-5 justify-between items-center w-full">
    <div className="flex items-baseline gap-4 text-sm" style={{marginTop:"-50px"}}>
      <div >
        <span className="bg-orange-500  font-bold">#31</span>
        <span className='bg-orange-300'>For MBA By Financial. . .</span>
        <a href="#" className="text-white cursor-pointer "style={{textDecoration:"none"}}>&nbsp; &nbsp;+11 More</a>
      </div>
      <span className="text-white-400" style={{ opacity: 0.3, fontWeight: 200 }}>|</span>
      <a href="#" className="text-sm text-white font-small flex items-center gap-1 cursor-pointer">
        Course Finder <CiSearch />
        <i className="fa-solid fa-magnifying-glass text-white font-small text-sm"></i>
      </a>
      <a href="#" className="text-sm text-white font-medium flex items-center gap-1 cursor-pointer">
        Compare <LuWeight />
      </a>
    </div>
    <div className="flex items-center justify-end">
      <span className="bg-orange-500 rounded-full w-2 h-2 inline-block mr-1"></span>
      <a href="#" className="text-orange-400 text-sm font-medium cursor-pointer">
        Claim this college
      </a>
    </div>
  </div>
</section>

    </>
  )
}

export default IIMBanner