import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import useAppData from "../hooks/useAppData";
import { CircleAlert } from "lucide-react";
import downloade from "../assets/Vector (2).png";
import ratingImg from "../assets/fi_17817684.png";
import review from "../assets/fi_1828884.png";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getData, setData } from "../LocalStorage/localStorage";
import { toast } from "react-toastify";

const AppDetails = () => {
  const { id } = useParams();
  const { appData, loader } = useAppData();
  const [install, setInstall] = useState(false);

  const toNum = Number(id);

  useEffect(() => {
    const existValue = getData();
    if (existValue.includes(toNum)) {
      setInstall(true);
    } else {
      setInstall(false);
    }
  }, [toNum]);

  if (loader) {
    return (
      <div className="flex items-center justify-center fixed inset-0 bg-white/50 backdrop-blur-sm z-50">
        <span className="loading loading-bars loading-xl"></span>
      </div>
    );
  }

  const details = appData.find((d) => d.id === Number(id));


  if (!details) {
    return (
      <div className="text-center my-10">
        <CircleAlert className="mx-auto" size={100} color="#d91c1c" />
        <h2 className="font-bold text-3xl ">App is not found</h2>
        <Link
          to="/home"
          className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold mt-2"
        >
          Go Back
        </Link>
      </div>
    );
  }

  const {
    companyName,
    description,
    downloads,
    image,
    ratingAvg,
    ratings,
    reviews,
    size,
    title,
  } = details;

  const handleInstall = (id) => {
    setData(id);
    setInstall(true);
    toast.success(`Successfully installed`);
  };

  return (
    <>
      <div className="card flex-col lg:flex-row card-side my-5 bg-base-100 shadow-sm border-b border-gray-300 rounded-b-none">
        <figure className="lg:h-96 h-40">
          <img className="h-full object-contain" src={image} alt={title} />
        </figure>

        <div className="card-body">
          <h2 className="md:text-2xl font-bold">{title}</h2>
          <p className="font-semibold md:text-[16px]">
            Developed by: <span className="text-blue-500">{companyName}</span>
          </p>

          <div className="flex justify-center sm:justify-start my-3">
            <div className="stats stats-vertical sm:stats-horizontal shadow">
              <div className="stat place-items-center">
                <img src={downloade} alt="downloads" className="mb-2" />
                <div className="stat-title">Downloads</div>
                <div className="stat-value">{downloads}M</div>
              </div>

              <div className="stat place-items-center">
                <img src={review} alt="reviews" className="mb-2" />
                <div className="stat-title">Total Reviews</div>
                <div className="stat-value">{reviews}M</div>
              </div>

              <div className="stat place-items-center">
                <img src={ratingImg} alt="rating" className="mb-2" />
                <div className="stat-title">Average Rating</div>
                <div className="stat-value text-secondary">{ratingAvg}K</div>
              </div>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <button
              disabled={install}
              onClick={() => handleInstall(toNum)}
              className={`btn ${
                install
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#00D390] hover:bg-[#00b97e]"
              } text-white`}
            >
              {install ? "Installed" : `Install Now (${size} MB)`}
            </button>
          </div>
        </div>
      </div>

      <div className="my-10 w-full">
        <h2 className="font-bold text-2xl">Rating</h2>

        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ratings} layout="vertical">
              <XAxis type="number" stroke="#8884d8" />
              <YAxis type="category" dataKey="name" stroke="#8884d8" />
              <Tooltip />
              <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
              <Bar dataKey="count" fill="#FF8811" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* <div className="h-[300px] w-full md:hidden">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ratings}>
              <XAxis dataKey="name" stroke="#8884d8" />
              <YAxis />
              <Tooltip />
              <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
              <Bar dataKey="count" fill="#FF8811" barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div> */}
      </div>

      <div className="my-5">
        <h2 className="font-bold text-2xl mb-3">Description:</h2>
        <p className="opacity-80 text-justify tracking-wide leading-8">
          {description}
        </p>
      </div>
    </>
  );
};

export default AppDetails;
