import React, { useState } from 'react'
import { IoSparkles } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Student = () => {
  const navigate = useNavigate();
  const [name,setName] = useState("")
  const nextfnc =() =>{
    if(name.trim() === ""){
      toast.error("Please enter your name")
      return
    }
    toast.success(`Welcome ${name}`) & navigate("/options");
  }

  return (
    <div className="h-screen flex justify-center backdrop-blur-lg bg-white/40 w-full h-full">
      <div className="flex flex-col items-center  text-center gap-5">
        <div className="px-6 py-3 border-gray-200 border rounded-full bg-[#7765DA] flex gap-2 text-1xl font-semibold text-white mt-[100px]">
          <IoSparkles className="mt-1 text-center" />
          Intervue Poll
        </div>
        <h1 className="text-center text-5xl text-semibold mt-4">
          Welcome to the{" "}
          <span className="text-[#22d3ee] font-bold">Live Polling System</span>
        </h1>
        <h2 className="text-center text-[25px] text-gray-400 text-semibold mt-4">
          If you're a student, you'll be able to submit your answers,
          participate in live polls
          <br />
          and see how your responses compare with your classmates
        </h2>
        <div className="flex flex-col w-[70%] gap-5 text-center justify-center items-center mt-15">
          <h3 className="text-[25px]">Enter Your Name</h3>
          <input onChange={(e)=>{
            setName(e.target.value);
          }}
            className="pl-4 text-left bg-gray-100 border border-gray-300 rounded-md w-[70%] h-[60px]"
            type="text"
            placeholder="Your Name"
          />
          <button onClick={nextfnc} className=" mt-5 cursor-pointer hover:bg-blue-300 px-15 py-3 border-gray-200 border rounded-full bg-[#7765DA] flex gap-2 text-[20px] font-semibold text-white mx-auto mb-4 ">
            {" "}
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default Student
