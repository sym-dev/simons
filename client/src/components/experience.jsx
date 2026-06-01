import React from "react";

const Experience = () => {
  return (
    <div id="experience" className="border-b">
    <div className="flex border-y border-gray-300 ">
      <div className="flex-1 border-r border-gray-300 py-5 text-center">
        <h2 className="text-2xl font-bold">4+</h2>
        <p className=" mt-2">Years experience</p>
      </div>

      <div className="flex-1 border-r border-gray-300 py-5 text-center">
        <h2 className="text-2xl font-bold">10</h2>
        <p className=" mt-2">Projects shipped</p>
      </div>

      <div className="flex-1 py-5 text-center">
        <h2 className="text-2xl font-bold">7</h2>
        <p className=" mt-2">Open source repos</p>
      </div>
    </div>
    {/*==================================SKILL====================================*/}
    <div className="p-8 ml-6">
        <h2 className="text-xl font-semibold ">Skills & tools</h2>
        <h3 className="font-medium mt-4">Languages</h3>
        <ul className="flex flex-wrap gap-4 mt-2 ">
          <li className="outline-1 px-5 py-1 rounded-xl bg-gray-200">JavaScript</li>
          <li className="outline-1 px-4 py-1.5 rounded-xl bg-gray-200">Python</li>
          <li className="outline-1 px-4 py-1.5 rounded-xl">Java</li>
        </ul>
        {/*==================================SKILL====================================*/}
            <h3 className="font-medium mt-4">Frameworks & Platforms</h3>
            <ul className="flex flex-wrap gap-4 mt-2 ">
          <li className="outline-1 px-5 py-1 rounded-xl bg-gray-200">React</li>
          <li className="outline-1 px-4 py-1 rounded-xl">NodeJS</li>
          <li className="outline-1 px-4 py-1 rounded-xl">Git</li>
          <li className="outline-1 px-4 py-1 rounded-xl">ExpressJS</li>
            </ul>
    </div>
    </div>
  );
};

export default Experience;
