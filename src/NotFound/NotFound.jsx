
import React from "react";
import { Link } from "react-router";
import { CircleAlert } from "lucide-react";
import pageNotFound from "../assets/error-404.png"

const NotFound = () => {
  return (
    <div className="text-center my-5 space-y-2">
     
       <img className="h-[200px] mx-auto " src={pageNotFound} alt="" />
      <h1 className="md:text-2xl font-bold text-[#001931]"> OPPS! 404 - PAGE NOT FOUND!</h1>
      <p className="opacity-80">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
