import React, { useState } from 'react'
import { IoSparkles } from "react-icons/io5";
import toast, { Toaster } from "react-hot-toast";

import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);
    const nextPass=(student)=>{
        (student== null)? toast.error("Please select a role to continue") :
        (student == true ? toast.success("Navigating to Student Dashboard") && navigate("/student") : toast.success("Navigating to Teacher Dashboard") && navigate("/question"));
    };
  return (
    <div className='h-screen flex items-center justify-center backdrop-blur-lg bg-white/40'>
        <div className='grid grid-cols-1 gap-4 text-center'>
            <div className=' px-6 py-3 border-gray-200 border rounded-full bg-[#7765DA] flex gap-2 text-1xl font-semibold text-white mx-auto mb-4'>< IoSparkles className="mt-1 text-center" />Intervue Poll</div>
            <h1 className='text-center text-5xl text-semibold gap-3'>Welcome to the <span className='text-blue-500 font-bold'>Live Polling System</span></h1>
            <h2 className='text-center text-[20px] text-gray-400 text-semibold mb-4'>Please Select the Role that best describe you to begin using the live polling <br />system</h2>
            <div className='px-2 py-2 flex  gap-8 mb-4'>
                <button onClick={() => setStudent(true)} className={` ${(student === true)? "bg-green-100" : ""} cursor-pointer hover:bg-green-100 py-5 border-gray-200 rounded-[10px] border w-full `}>
                    <h2 className='text-2xl text-[#22d3ee] font-bold mb-4 mt-2'>👩‍🎓STUDENT</h2>
                    <h3 className='text-[15px] text-gray-500 mb-3 ml-2 mr-2'>📚 Participate in polls, share your opinion<br/> and see live results.</h3>
                </button>
                <button onClick={() => setStudent(false)} className={ `${student === false ? "bg-orange-100" : ""} cursor-pointer hover:bg-orange-100 py-5 border-gray-200 rounded-[10px] border w-full `}>
                    <h2 className='text-2xl text-[#e879f9] font-bold mb-4 mt-2'>🧑‍🏫TEACHER</h2>
                    <h3 className='text-[15px] text-gray-500 mb-3 ml-2 mr-2'> 👩‍🏫 Create polls, collect responses and analyze insights in real-time.</h3>
                </button>

            </div>
            <button onClick={() => nextPass(student)} className=' cursor-pointer hover:bg-blue-300 px-15 py-3 border-gray-200 border rounded-full bg-[#7765DA] flex gap-2 text-[20px] font-semibold text-white mx-auto mb-4 '> Continue</button>
        </div>
    </div>
  )
}

export default Hero
