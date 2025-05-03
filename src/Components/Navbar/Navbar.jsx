import React from "react";
import logo from "../../assets/logo.png";
import { Link, NavLink } from "react-router";
import "./Navbar.css";
import Navlinks from "../Navlinks/Navlinks";

const Navbar = () => {
  return (
    <nav className="navbar lg:max-w-screen-2xl lg:px-14 lg:mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <Navlinks></Navlinks>
          </ul>
        </div>
        <Link to={"/"}>
          <div className="flex gap-2 items-center">
            <img className="w-6 h-6 lg:w-11 lg:h-11" src={logo} alt="" />
            <span className="text-lg lg:text-3xl font-bold">Phudu</span>
          </div>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <Navlinks></Navlinks>
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn bg-[#176AE5] rounded-[99px] text-white">Emergency</a>
      </div>
    </nav>
  );
};

export default Navbar;
