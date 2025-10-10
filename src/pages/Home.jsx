import React from "react";
import useAppData from "../hooks/useAppData";
import Banner from "../components/Banner";
import HomeData from "../components/HomeData";
import { Link } from "react-router";

const Home = () => {
  const { appData, loader, error } = useAppData();
  if (loader) {
    return <div className="flex items-center justify-center fixed inset-0">
      <span className="loading loading-bars loading-xl"></span>
    </div>
  }

  const sliceData = appData.slice(0, 8);

  return (
    <>
      <Banner></Banner>
      <div className="text-center w-11/12 mx-auto ">
        <h2 className="lg:text-3xl text-[18px] font-bold">Tranding App</h2>
        <p className="opacity-80 text-[14px] md:text[16px]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="grid w-11/12 mx-auto lg:grid-cols-4 md:grid-cols-2 gap-3 my-5">
        {sliceData.map((data) => (
          <HomeData key={data.id} data={data}></HomeData>
        ))}
      </div>
      <div className="text-center w-11/12 mx-auto mb-5">
        <Link
          to="/apps"
          className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold"
        >
          Show All
        </Link>
      </div>
    </>
  );
};

export default Home;
