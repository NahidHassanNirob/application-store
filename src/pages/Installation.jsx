import React, { useEffect, useState } from "react";
import useAppData from "../hooks/useAppData";
import { getData } from "../LocalStorage/localStorage";
import ShowInstall from "./ShowInstall";
import { ArrowDown, ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";

const Installation = () => {
  const { appData, loader } = useAppData();
  const [install, setInstall] = useState([]);
  const [sort,setSort]=useState('')
  

  useEffect(() => {
    const storedData =getData();
    
    const fullData = appData.filter((data) => storedData.includes(data.id));
    setInstall(fullData);
  }, [appData]);
  if (loader) {
    return <div className="flex items-center justify-center fixed inset-0">
      <span className="loading loading-bars loading-xl"></span>
    </div>
  }
  const handelUninstall=(id)=>{
    const update = install.filter(data=>data.id!==id)
    setInstall(update)
    localStorage.setItem('Installed',JSON.stringify(update.map(item=>item.id)))
      
  }

  const handelSort=(type)=>{
    setSort(type)
    if(type==='High'){
       const high=[...install].sort((a,b)=>a.downloads-b.downloads)
       setInstall(high)
    }
    if(type==='Low'){
       const high=[...install].sort((a,b)=>b.downloads-a.downloads)
       setInstall(high)
    }
  }

  return (
    <>
      <div className="text-center my-5 space-y-2 w-11/12 mx-auto">
        <h2 className="font-bold lg:text-3xl text-xl">Your Installed Apps</h2>
        <p className="opacity-80 text-[14px] md:text[16px]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="w-11/12 mx-auto md:flex text-center space-y-2 md:space-y-0 items-center justify-between">
        <h2 className="lg:text-xl text-[16px] font-semibold">
          ({install.length}) Products Found
        </h2>
        <label className=" dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn m-1">
            Sort By downloads : <ChevronDown  />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li onClick={()=>handelSort("High")}>
              <a>Low {">"} High</a>
            </li>
            <li onClick={()=>handelSort("Low")}>
              <a>High {">"} Low</a>
            </li>
          </ul>
        </label>
      </div>

      <div className="my-5 w-11/12 mx-auto">
        {
        install.map(data=><ShowInstall key={data.id} data={data} onUninstall={handelUninstall}></ShowInstall>)
      }
      </div>
    </>
  );
};

export default Installation;
