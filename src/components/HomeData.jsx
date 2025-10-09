import { ArrowDownToLine, Star } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";
import downloadIcon from '../assets/icon-downloads.png'
import ratingIcon from '../assets/icon-ratings.png'

const HomeData = ({ data }) => {
  const navigate=useNavigate()
  const {
    companyName,
    description,
    downloads,
    id,
    image,
    ratingAvg,
    ratings,
    reviews,
    size,
    title,
  } = data;
  return (
    <>
      <div onClick={()=>navigate(`/app-details/${id}`)} className="card   shadow-md border border-gray-200">
        <figure className="h-52 p-10 ">
          <img
            className="h-full w-full object-contain"
            src={image}
            alt="App"
          />
        </figure>
        <div className="card-body pb-0">
          <h2 className="font-semibold" >{title} </h2>
        </div>
         <div className="card-actions justify-between px-6 py-4  ">
            <button className="btn btn-active "> <img className="h-5" src={downloadIcon} alt="" /> {downloads} M</button>
            <button className="btn btn-active"><img className="h-5" src={ratingIcon} alt="" />{ratingAvg}</button>
          </div>
      </div>
    </>
  );
};

export default HomeData;
