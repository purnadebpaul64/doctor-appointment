import React from "react";
import logo from "../../assets/logo.png";
import { Link, NavLink } from "react-router";
import Navlinks from "../Navlinks/Navlinks";
import { FaFacebook } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#ffffff]">
      <div className="flex flex-col items-center py-8 max-w-screen-lg mx-auto">
        <Link to={"/"}>
          <div className="flex gap-2 items-center">
            <img className="w-11 h-11" src={logo} alt="" />
            <span className="text-3xl font-bold">Phudu</span>
          </div>
        </Link>
        <div className="flex list-none gap-5 pt-5">
          <Navlinks></Navlinks>
        </div>
        <div className="divider"></div>
        <div className="flex gap-4">
          <a
            href="https://www.facebook.com/sanju.paul.58118774"
            target="_black"
          >
            <FaFacebook size={25} />
          </a>
          <a href="https://github.com/purnadebpaul64" target="_black">
            <FaGithub size={25} />
          </a>
          <a
            href="www.linkedin.com/in/purna-deb-paul-65735935b"
            target="_black"
          >
            <FaLinkedin size={25} />
          </a>
          <a href="http://instagram.com/pl_san_ju/" target="_black">
            <FaInstagramSquare size={25} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
