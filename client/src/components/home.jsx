import React from "react";
import { RiImageCircleLine } from "react-icons/ri";

const Home = () => {
  return (
    <div id="home" className="min-h-[75vh] flex items-center justify-center px-4 py-8 md:py-0">
      {/*==================================LEFT====================================*/}
      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <button className="text-blue-800 px-4 py-1 font-semibold rounded-xl bg-blue-100 items-center flex justify-between cursor-pointer text-xs md:text-sm w-fit mb-4">
          Available for work
        </button>
        
        <h1 className="text-2xl md:text-4xl font-bold mb-2">Simon Kubwa</h1>
        
        <h2 className="text-sm md:text-base mb-3 text-gray-600">
          Software Engineer - Front-end & Design
        </h2>
        
        <p className="text-xs md:text-sm text-gray-700 leading-relaxed mb-5">
          Building reliable, scalable software solutions with focus on developer
          experience and clean user interfaces. 4+ years of experience in
          software development, specializing in front-end development and
          design. Detail-oriented Software Engineering graduate with experience 
          in AI training, technical writing, and customer support. Skilled in 
          evaluating and improving AI-generated content with a focus on clarity,
          logic, and accuracy. Strong communicator with analytical problem-solving abilities.
        </p>
        
        {/*==================================BUTTONS====================================*/}
        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 mt-5 pt-5">
          <button className="w-full md:w-auto text-white px-4 py-2 font-semibold rounded-xl bg-black items-center flex justify-center cursor-pointer text-sm hover:bg-gray-800 transition">
            <a href="https://github.com/sym-dev" className="flex items-center gap-2">
            View projects
            </a>
          </button>
          
          <button className="w-full md:w-auto outline px-4 py-2 font-semibold rounded-xl items-center flex justify-center cursor-pointer text-sm hover:bg-gray-100 transition">
            <a href="https://wa.me/254791798554" className="flex items-center gap-2">
              Get in touch
            </a>
          </button>
        </div>
      </div>

      {/*==================================RIGHT====================================*/}
      <div className="hidden md:flex w-1/2 text-[120px] md:text-[200px] lg:text-[280px] items-center justify-center p-4">
        <RiImageCircleLine />
      </div>
    </div>
  );
};

export default Home;
