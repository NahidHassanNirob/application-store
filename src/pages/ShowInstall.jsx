import { ArrowDownToLine, Star } from "lucide-react";
import React from "react";
import { getData } from "../LocalStorage/localStorage";
import useAppData from './../hooks/useAppData';
import { toast } from "react-toastify";
import downloadIcon from '../assets/icon-downloads.png'
import ratingIcon from '../assets/icon-ratings.png'

const ShowInstall = ({ data,onUninstall }) => {
  const{appData,loader}=useAppData()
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
  const handelUninstall=()=>{
    onUninstall(id)
    toast.success('succesfully uninstall')
  }


  return (
    <>
      <div className="md:flex justify-start relative items-center mb-5 bg-white rounded-md p-2 ">
        <div className="h-28 p-3">
          <img className="h-full w-28 object-contain mx-auto" src={image} alt="" />
        </div>
        <div className="flex md:w-2/3 flex-col gap-4">
          <h2 className=" font-semibold"> {title}</h2>
          <div className="flex  justify-start gap-1 md:block">
            <button className="btn btn-active ">
              
              <img className="h-5" src={downloadIcon} alt="" />
              {downloads}M
            </button>
            <button className="btn btn-active md:mx-4">
              <img className="h-5" src={ratingIcon} alt="" />
             
              {ratingAvg}M
            </button>
            <button className="btn btn-active "> {size}MB</button>
          </div>
        </div>
        <div className="text-center  md:absolute right-5 ">
            <button onClick={()=>handelUninstall()} className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold mt-3'>uninstall</button>
        </div>
      </div>
    </>
  );
};

export default ShowInstall;
