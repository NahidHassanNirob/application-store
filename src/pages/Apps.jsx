import React, { useState } from "react";
import useAppData from "../hooks/useAppData";
import AllData from "./AllData";

const Apps = () => {
  const { appData, loader } = useAppData();
  const [search, setSearch] = useState("");
  const [searchingLoader, setSearchingLoader] = useState(false);

  if (loader) {
    return (
      <div className="flex items-center justify-center fixed inset-0">
        <span className="loading loading-bars loading-xl"></span>
      </div>
    );
  }

 
  const handleSearch = (e) => {
    setSearchingLoader(true);
    const value = e.target.value;
    setSearch(value);

    setTimeout(() => {
      setSearchingLoader(false);
    }, 300);
  };

  const searchValue = search.trim().toLowerCase();
  const searching = searchValue
    ? appData.filter((data) =>
        data.title.toLowerCase().includes(searchValue)
      )
    : appData;

  return (
    <>
      <div className="text-center my-5 space-y-2 w-11/12 mx-auto">
        <h2 className="font-bold lg:text-3xl">Our All Applications</h2>
        <p className="opacity-80 text-[14px] md:text[16px]">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="md:flex w-11/12 mx-auto text-center space-y-2 md:space-y-0 items-center justify-between">
        <h2 className="lg:text-xl font-semibold">
          ({searching.length}) Products Found
        </h2>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            value={search}
            onChange={handleSearch}
            required
            placeholder="Search"
          />
        </label>
      </div>

      <div className="w-11/12 mx-auto grid lg:grid-cols-4 md:grid-cols-2 gap-3 my-5">
        {searchingLoader ? (
          <div className="col-span-full flex justify-center items-center">
            <span className="loading loading-bars loading-xl"></span>
          </div>
        ) : searching.length > 0 ? (
          searching.map((data) => <AllData key={data.id} data={data} />)
        ) : (
          <div className="col-span-full text-center text-red-500">
            <h2 className="text-4xl font-bold font-mono mb-5 md:mb-0">
              No App Found!
            </h2>
          </div>
        )}
      </div>
    </>
  );
};

export default Apps;
