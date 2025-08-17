import React from 'react'
import { IoSparkles } from 'react-icons/io5';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { SiGooglemessages } from "react-icons/si";
const AfterSubmit = () => {
  return (
    <div className="h-screen flex justify-center backdrop-blur-lg bg-white/40 w-full h-full">
      <div className="flex flex-col items-center  text-center gap-5">
        <div className="px-6 py-3 border-gray-200 border rounded-full bg-[#7765DA] flex gap-2 text-1xl font-semibold text-white mt-[100px] ">
          <IoSparkles className="mt-1 text-center" />
          Intervue Poll
        </div>
        <div className="text-center text-6xl text-semibold mt-4 text-[#22d3ee]">
          <AiOutlineLoading3Quarters className="animate-spin" />
        </div>
        <h1 className="text-center text-4xl text-gray-400 text-bold mt-4">
          Wait For Teacher To Ask More Questions ....
        </h1>
        <div className="cursor-pointer absolute right-5 bottom-5 flex-shrink-0 size-20 bg-cyan-400 text-white text-sm rounded-full flex items-center justify-center font-bold">
          <SiGooglemessages className="size-18" />
        </div>
      </div>
    </div>
  );
}

export default AfterSubmit
