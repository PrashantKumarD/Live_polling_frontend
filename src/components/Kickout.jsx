import React from 'react'
import { IoSparkles } from "react-icons/io5";
const Kickout = () => {
  return (
    <div className="h-screen flex justify-center backdrop-blur-lg bg-white/40 w-full h-full pt-20">
      <div className="flex flex-col items-center  text-center gap-5">
        <div className="px-6 py-3 border-gray-200 border rounded-full bg-[#7765DA] flex gap-2 text-1xl font-semibold text-white mt-[100px] ">
          <IoSparkles className="mt-1 text-center" />
          Intervue Poll
        </div>
        <div className="text-center text-5xl text-bold mt-4 text-Black">
          You Have Been Kicked Out !
        </div>
        <h1 className="text-center text-4xl text-gray-500 text-bold mt-4">
          Looks like the teacher had removed you from the poll system.<br/>Please Try again sometime.
        </h1>
      </div>
    </div>
  );
}

export default Kickout
