import React from "react";
import { Link, NavLink } from "react-router";
import "../Navbar/Navbar.css";

const Navlinks = () => {
  return (
    <>
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink to={"/bookings"}>My-Bookings</NavLink>
      </li>
      <li>
        <NavLink to={"/blogs"}>Blogs</NavLink>
      </li>
      <li>
        <NavLink to={"/contact"}>Contact Us</NavLink>
      </li>
    </>
  );
};

export default Navlinks;
