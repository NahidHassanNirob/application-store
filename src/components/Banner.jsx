import React from "react";
import playStore from "../assets/playstore.svg";
import appStore from "../assets/fi_5977575.png";
import { Link } from "react-router";
import hero from "../assets/hero.png";
const Banner = () => {
  return (
    <>
      <div className="my-5 space-y-7 w-11/12 mx-auto">
        <div className="md:px-20 space-y-3">
          <h2 className="font-bold lg:text-4xl text-xl text-center">
            We Build{" "} <br />
            <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-transparent bg-clip-text">
              Productive
            </span>{" "}
            App
          </h2>

          <p className="opacity-80 text-center text-[14px] md:text[16px]">
            At HERO.IO , we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
          <div className="text-center">
            <a
              href="https://play.google.com/store"
              className="btn btn-outline border-gray-400 mr-2"
            >
              <img src={playStore} alt="playstore" />
              Google Play
            </a>
            <a
              href="https://apps.apple.com"
              className="btn btn-outline  border-gray-400"
            >
              <img src={appStore} alt="appStore" />
              App Store
            </a>
          </div>
        </div>
        <div>
          <img className="mx-auto" src={hero} alt="" />
          
        </div>
        
      </div>
      <div className="px-5 relative -top-5 w-full left-0 B right-0   mx-auto py-10  text-white space-y-3 bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
            <h2 className="lg:text-3xl md:text-xl text-[18px] font-semibold text-center ">
              Trusted by Millions, Built for You
            </h2>
          
             <div className="grid sm:grid-cols-3 justify-between grid-cols-1  gap-10 sm:gap-5 ">
              <div className="py-5 text-center rounded-md   bg-gradient-to-r from-[#a1b8b9] to-[#4788b4] ">
                <p className="opacity-80">Tottal Downloads</p>
                <h2 className="md:text-4xl text-xl font-semibold">29.6 M</h2>
                <p className="opacity-80">21% more than last month</p>
              </div>
              <div className="py-5 text-center bg-gradient-to-r from-[#b3dbc7] to-[#3cb66f] rounded-md">
                <p className="opacity-80">Total Reviews</p>
                <h2 className="md:text-4xl text-xl font-semibold">906K</h2>
                <p className="opacity-80">46% more than last month</p>
              </div>
              <div className="py-5 text-center bg-gradient-to-r from-[#b38e90] to-[#f8639f]  rounded-md">
                <p className="opacity-80">Active Apps</p>
                <h2 className="md:text-4xl text-xl font-semibold">132+</h2>
                <p className="opacity-80">31 more will Launch</p>
              </div>
          
           </div>
          </div>
      
    </>
  );
};

export default Banner;
