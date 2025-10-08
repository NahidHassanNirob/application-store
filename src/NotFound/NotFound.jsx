
import React from "react";
import { Link } from "react-router";
import { CircleAlert } from "lucide-react";

const NotFound = () => {
  return (
    <div className="text-center my-20">
      <CircleAlert className="mx-auto" size={100} color="#d91c1c" />
      <h1 className="text-4xl font-bold mb-4"> Opps! 404 - Page Not Found</h1>
      <p className="mb-5">The page you are looking for does not exist.</p>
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
