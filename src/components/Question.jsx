import React, { useState } from 'react'
import { IoSparkles } from "react-icons/io5";
import { MdTaskAlt } from "react-icons/md";
import toast from "react-hot-toast";
import { useNavigate } from 'react-router-dom';

const Question = () => {
  const navigate = useNavigate();
  const [text,setText] = useState("");
  const textenter = ()=>{
    if(text.trim()===""){
      toast.error("Please enter a question");
      return;
    }
    toast.success(`Question added: ${text}`) & navigate("/question-teacher");
  }
  const handlechange = (e)=>{
    e.preventDefault();
    setText(e.target.value);
  }
  return (
    <div className="h-screen flex justify-center backdrop-blur-lg bg-white/40">
      <div className="flex flex-col items-center  text-center gap-5">
        <div className="px-6 py-3 border-gray-200 border rounded-full bg-[#7765DA] flex gap-2 text-1xl font-semibold text-white mt-[40px]">
          <IoSparkles className="mt-1 text-center" />
          Intervue Poll
        </div>
        <h1 className="text-center text-5xl text-semibold m-0">
          Lets <span className="text-[#22d3ee] font-bold">Get Started</span>
        </h1>

        <h2 className="text-center text-[20px] text-gray-400 text-semibold mb-4">
          It's time to create a new question. Set up the poll details, add your
          options, and get ready to engage with your students in real-time.
        </h2>
        <div className="flex w-[70%] items-center justify-between gap-10">
          <h3 className="text-[20px] font-semibold">Enter Your Question</h3>
          <select className="border border-gray-300 bg-gray-200 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700 font-semibold">
            <option value="60 Seconds" disabled selected>
              60 Seconds
            </option>
            <option value="option1">15 Seconds</option>
            <option value="option2">30 Seconds</option>
            <option value="option3">45 Seconds</option>
            <option value="option4">60 Seconds</option>
          </select>
        </div>
        <div className="w-[70%] h-[30%]">
          <textarea
            onChange={handlechange}
            className="border border-gray-300 bg-white-200 rounded-md p-2 resize-none w-full h-[90%]"
            placeholder="Type your question here..."
          ></textarea>
          <span className="text-gray-500 text-sm">0/100</span>
        </div>
        <div>
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 h-8 w-8 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <input
              type="text"
              defaultValue="Rahul Bajaj"
              className="flex-grow p-4 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <div className="flex-shrink-0 font-semibold text-gray-700">
              Is it Correct?
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="correct-option-1"
                  value="yes"
                  className="form-radio h-5 w-5 text-indigo-600"
                />
                <span className="ml-2">Yes</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="correct-option-1"
                  value="no"
                  defaultChecked
                  className="form-radio h-5 w-5 text-indigo-600"
                />
                <span className="ml-2">No</span>
              </label>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 h-8 w-8 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <input
                type="text"
                defaultValue="Rahul Bajaj"
                className="flex-grow p-4 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <div className="flex-shrink-0 font-semibold text-gray-700">
                Is it Correct?
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="correct-option-2"
                    value="yes"
                    defaultChecked
                    className="form-radio h-5 w-5 text-indigo-600"
                  />
                  <span className="ml-2">Yes</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="correct-option-2"
                    value="no"
                    className="form-radio h-5 w-5 text-indigo-600"
                  />
                  <span className="ml-2">No</span>
                </label>
              </div>
            </div>
          </div>
        </div>
        <button className=" cursor-pointer hover:bg-gray-300 px-10 py-3 border-[#7765DA]-400 border rounded-[10px] bg-white flex gap-2 text-[20px] font-semibold text-[#7765DA] mx-auto mb-4">
          ➕Add More Options
        </button>

        <button
          onClick={textenter}
          className=" cursor-pointer hover:bg-green-300 px-10 py-3 border-green-400 border rounded-[10px] bg-green-200 flex gap-2 text-[20px] font-semibold text-gray-500 mx-auto mb-4 mr-0"
        >
          <MdTaskAlt className="text-gray-500 text-2xl text-center mt-[4px]" />
          Post Question
        </button>
      </div>
    </div>
  );
}

export default Question
