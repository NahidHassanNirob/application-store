import React from "react";
import { Link, NavLink } from "react-router";
import logo from '../assets/logo.png'
import githubLog from '../assets/Vector.png'

const Navbar = () => {
  return (
    <>
      <div className="navbar  shadow-sm">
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
              <li>
                <NavLink to="/home">Home</NavLink>
              </li>
              <li>
                <NavLink to="/apps">Apps</NavLink>
              </li>
              <li>
                <NavLink to="/installation">Installation</NavLink>
              </li>
            </ul>
          </div>
          <NavLink to="/" className=" flex items-center gap-2 btn-ghost sm:text-2xl text-[14px]"><img className="sm:h-10 h-5" src={logo} alt="logo" /> <h2 className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-transparent bg-clip-text font-bold">App Store</h2></NavLink>
       
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
           <li>
                <NavLink to="/home" className="font-semibold">Home</NavLink>
              </li>
              <li>
                <NavLink to="/apps"  className="font-semibold">Apps</NavLink>
              </li>
              <li>
                <NavLink to="/installation"  className="font-semibold">Installation</NavLink>
              </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a href="https://github.com/NahidHassanNirob"  className="flex items-center gap-1 btn bg-gradient-to-r from-[#632EE3] text-white  to-[#9F62F2]"><img className="" src={githubLog} alt="githubLogo" /> Contribute</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
