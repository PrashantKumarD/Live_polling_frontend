import React from 'react'
import './index.css';
import Hero from './components/Hero';
import Question from './components/Question';
import Student from './components/Student';
import Options from './components/Options';
import AfterSubmit from './components/AfterSubmit';
import Kickout from './components/Kickout';
import {Routes , Route} from 'react-router-dom';
import QuestionTeacher from './components/OptionsTeacher';

const App = () => {
  return (
    <div className="bg-image h-full">
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/question" element={<Question />} />
        <Route path="/question-teacher" element={<QuestionTeacher />} />
        <Route path="/student" element={<Student />} />
        <Route path="/options" element={<Options />} />
        <Route path="/after-submit" element={<AfterSubmit />} />
        <Route path="/kickout" element={<Kickout />} />
      </Routes>
    </div>
  );
}
export default App
