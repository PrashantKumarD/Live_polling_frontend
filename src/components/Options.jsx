import React, { useState } from "react";
import { BsStopwatchFill } from "react-icons/bs";
import { SiGooglemessages } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


const Options = () => {
  const [optionselected,setOptionSelected] = useState(false);
  const [optionnumber,setOptionNumber] = useState(0);
  const navigate = useNavigate();
  const checkoptionsubmitted = () => {
    if(optionselected === true){
      toast.success("Options submitted successfully!") ; navigate("/after-submit");
      return;
    }
    toast.error("Please select an option before submitting.");
  }
  return (
    // Main container to center everything

    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4 backdrop-blur-lg bg-white/40">
      {/* Wrapper for all content to control max-width */}
      <div className="w-full max-w-2xl">
        {/* NEW: Header for Question Title and Timer */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Question 1</h1>
          <div className="flex items-center text-red-500 font-bold text-xl">
            <BsStopwatchFill className="m-2" />
            <span>00:15</span>
          </div>
        </div>

        {/* Main question card - I've cleaned up the classes here for flexibility */}
        <div className="flex flex-col items-center gap-4 border border-gray-300 rounded-2xl p-6 bg-white shadow-md">
          {/* Question Text */}
          <h2 className="w-full p-4 font-semibold text-white text-xl text-left bg-[#373737] rounded-lg">
            Which Planet is Known as Red Planet?
          </h2>

          {/* Options - I've changed these from h2 to div for correct semantics */}
          <button
            onClick={() => {
              setOptionSelected(true);
              setOptionNumber(1);
            }}
            className={`${
              optionnumber === 1 ? "bg-orange-200" : ""
            } cursor-pointer w-full flex items-center gap-3 px-4 py-3 font-semibold text-black text-lg text-left border border-gray-300 bg-gray-100 rounded-lg`}
          >
            <div className="flex-shrink-0 h-7 w-7 bg-indigo-500 text-white text-sm rounded-full flex items-center justify-center font-bold">
              1
            </div>
            Mars
          </button>

          <button
            onClick={() => {
              setOptionSelected(true);
              setOptionNumber(2);
            }}
            className={`${
              optionnumber === 2 ? "bg-orange-200" : ""
            } cursor-pointer w-full flex items-center gap-3 px-4 py-3 font-semibold text-black text-lg text-left border border-gray-300 bg-gray-100 rounded-lg`}
          >
            <div className="flex-shrink-0 h-7 w-7 bg-indigo-400 text-white text-sm rounded-full flex items-center justify-center font-bold">
              2
            </div>
            Saturn
          </button>

          <button
            onClick={() => {
              setOptionSelected(true);
              setOptionNumber(3);
            }}
            className={`${
              optionnumber === 3 ? "bg-orange-200" : ""
            } cursor-pointer w-full flex items-center gap-3 px-4 py-3 font-semibold text-black text-lg text-left border border-gray-300 bg-gray-100 rounded-lg`}
          >
            <div className="flex-shrink-0 h-7 w-7 bg-indigo-400 text-white text-sm rounded-full flex items-center justify-center font-bold">
              3
            </div>
            Venus
          </button>

          <button
            onClick={() => {
              setOptionSelected(true);
              setOptionNumber(4);
            }}
            className={`${
              optionnumber === 4 ? "bg-orange-200" : ""
            } cursor-pointer w-full flex items-center gap-3 px-4 py-3 font-semibold text-black text-lg text-left border border-gray-300 bg-gray-100 rounded-lg`}
          >
            <div className="flex-shrink-0 h-7 w-7 bg-indigo-400 text-white text-sm rounded-full flex items-center justify-center font-bold">
              4
            </div>
            Earth
          </button>
        </div>

        <button
          onClick={checkoptionsubmitted}
          className=" mt-5 cursor-pointer hover:bg-blue-300 px-15 py-3 border-gray-200 border rounded-full bg-[#7765DA] flex gap-2 text-[20px] font-semibold text-white mx-auto mb-4 "
        >
          {" "}
          Submit
        </button>
        <div className="cursor-pointer absolute right-5 bottom-5 flex-shrink-0 size-20 bg-cyan-400 text-white text-sm rounded-full flex items-center justify-center font-bold">
          <SiGooglemessages className="size-18" />
        </div>
      </div>
    </div>
  );
};

export default Options;
