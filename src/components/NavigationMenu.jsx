import React from "react";
import { TbTriangleSquareCircle } from "react-icons/tb";
export default function NavigationMenu() {
  return (
    <nav
      className="flex items-center px-4 py-3 border-b border-gray-200 gap-5"
      style={{ height: "33px" }}
    >
      <div className="flex gap-1">
        <TbTriangleSquareCircle />
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
         All Courses
      </a></div>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        B.Tech
      </a>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        MBA
      </a>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        M.Tech
      </a>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        MBBS
      </a>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        B.Com
      </a>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        B.Sc
      </a>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        B.Sc (Nursing)
      </a>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        BA
      </a>
      <a
        href="#"
        className="text-gray-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        BBA
      </a>
      <a
        href="#"
        className="text-black-700 text-decoration-none font-medium text-sm hover:text-blue-600 cursor-pointer"
        style={{ fontSize: "12px", color: "black" }}
      >
        BCA
      </a>
      <div className="ml-auto flex items-center gap-1">
        <span
          className="text-white  text-xs rounded-md px-1"
          style={{ fontSize: "8px", color: "black",backgroundColor:"#236bde" }}
        >
          New+
        </span>
        <a
          href="#"
          className="text-gray-700 text-decoration-none font-medium text-sm flex items-center gap-1 hover:text-blue-600 cursor-pointer"
          style={{ fontSize: "12px", color: "black" }}
        >
          Course Finder
        </a>
      </div>
    </nav>
  );
}