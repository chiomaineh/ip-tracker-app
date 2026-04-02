// import React from 'react'

import { useEffect, useState } from "react";
import { getlocationIp } from "./api/location";
import type { IPLocation } from "./types/locationTypes";
import SearchBar from "./components/SearchBar";
import bgMobile from "./assets/images/pattern-bg-mobile.png";
import bgDesktop from "./assets/images/pattern-bg-desktop.png";


import Map from "./components/Map"; 

const Home = () => {
  const [data, setData] = useState<IPLocation | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

 useEffect(() => {
    const getData = async () => {
      try {
        const result = await getlocationIp();
        console.log(result);
        setData(result);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []); 

  const handleSearch = async (value: string) => {
    try {
      setLoading(true);
      const result = await getlocationIp(value);
      setData(result)
      setError(null);
    } catch (error) {
      console.error("Something went wrong", error);
      setError("Invalid IP address or domain");
    } finally {
      setLoading(false);
    }
  };

  if (loading || !data) return <p>Loading...</p>;
  return (
    <main className="relative">
      <div className="relative w-full">
        <img
          src={bgMobile}
          alt="Background"
          className="relative w-full object-cover lg:hidden"
        />
        <img
          src={bgDesktop}
          alt="Background"
          className="relative hidden w-full object-cover lg:block"
        />

        <div className="absolute inset-0  flex flex-col gap-5 justify-center items-center">
          <h1 className="font-bold text-white text-3xl ">IP Address Tracker</h1>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div>
        {loading && <p>Loading...</p>}

        {data && !loading && !error && (
          <section className="bg-white flex flex-col  lg:flex-row gap-3 lg:gap-10 p-5 rounded-md absolute top-60 lg:top-55 left-1/2 -translate-x-1/2 z-1000 shadow-lg max-w-5xl w-[70%] lg:w-[90%] lg: py-10">
            <div className="flex flex-col items-center gap-3">
              <p className="text-gray-500 text-xs lg:text-sm">IP ADDRESS </p>
              <strong className="text-sm">{data.ip} </strong>
            </div>

            <div className="hidden lg:block h-15 border-l border-gray-400 mx-6"></div>
           

            <div className="flex flex-col items-center gap-3">
              <p className="text-gray-500 text-xs lg:text-sm">LOCATION </p>
              <strong className="text-sm">
                {data.location.city},
                <span>
                  {data.location.region}, {data.location.postalCode}
                </span>
              </strong>
            </div>

            <div className="hidden lg:block h-15 border-l border-gray-400 mx-6"></div>
         

            <div className="flex flex-col items-center gap-3">
              <p className="text-gray-500 text-xs lg:text-sm">TIMEZONE </p>
              <strong className="text-sm">UTC {data.location.timezone}</strong>
            </div>

            <div className="hidden lg:block h-15 border-l border-gray-400 mx-6"></div>
    

            <div className="flex flex-col items-center gap-3">
              <p className="text-gray-500 text-xs lg:text-sm">ISP</p>
              <strong className="text-sm">{data.isp}</strong>
            </div>
          </section>
        )}

        {error && (
          <p className="text-red-500 font-bold text-lg flex items-center justify-center p-10">
            Invalid IP address or domain.
          </p>
        )}

        <div className="">
          {data && <Map lat={data.location.lat} lng={data.location.lng} />}
        </div>
      </div>
    </main>
  );
};

export default Home;

 