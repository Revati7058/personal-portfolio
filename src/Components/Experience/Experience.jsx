

import React from "react";
import { FaReact, FaNodeJs, FaJava } from "react-icons/fa";
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

const Internships = () => {
  return (
    <div id="internships" className="p-10 md:p-24 text-white">
      <h1 className="text-2xl md:text-4xl font-bold mb-12">Internships</h1>

      {/* MAIN CONTAINER */}
      <div className="flex flex-col md:flex-row gap-14">

        {/* LEFT SIDE – ICONS */}
        <div className="md:w-1/3 flex flex-wrap gap-8 justify-center">
          {[
            <SiJavascript size={42} color="#F7DF1E" />,
            <SiHtml5 size={42} color="#E34F26" />,
            <SiCss3 size={42} color="#1572B6" />,
            <FaReact size={42} color="#61DAFB" />,
            <SiTailwindcss size={42} color="#38BDF8" />,
            <SiMongodb size={42} color="#47A248" />,
            <FaNodeJs size={42} color="#68A063" />,
            <SiExpress size={42} color="white" />,
            <FaJava size={42} color="#E11D48" />,
          ].map((icon, index) => (
            <div
              key={index}
              className="w-24 h-24 bg-black rounded-3xl 
                         flex items-center justify-center
                         hover:scale-110 transition duration-300"
            >
              {icon}
            </div>
          ))}
        </div>

        {/* RIGHT SIDE – EXPERIENCE CARDS */}
        <div className="md:w-2/3 flex flex-col gap-8">

          <div className="bg-slate-950 bg-opacity-60 p-6 rounded-xl">
            <h2 className="font-semibold text-lg">Microcare Computer System | Intern</h2>
            <p className="text-sm opacity-70">   january 2024 </p>
            <ul className="list-disc ml-5 mt-2 text-sm">
              <li> Developed web-based applications using JavaScript and React.js.</li>
                 <li> Enhanced user experience.</li>
              <li>Collaborated with cross-functional teams for innovative client solutions</li>
            </ul>
          </div>

          <div className="bg-slate-950 bg-opacity-60 p-6 rounded-xl">
            <h2 className="font-semibold text-lg">Elite Softwares | Intern</h2>
            <p className="text-sm opacity-70">december 2023 - february2024 </p>
            <ul className="list-disc ml-5 mt-2 text-sm">
              <li>Developed dynamic web applications using Python and Django framework.</li>
              <li>Assisted in database handling and form processing.</li>
              <li>Worked with the team to understand client requirements.</li>
            </ul>
          </div>

          <div className="bg-slate-950 bg-opacity-60 p-6 rounded-xl">
            <h2 className="font-semibold text-lg">Codsoft | Intern</h2>
            <p className="text-sm opacity-70">February 2024- March 2024 </p>
            <ul className="list-disc ml-5 mt-2 text-sm">
              <li>Built responsive and user-friendly websites using HTML, CSS, JavaScript.</li>
              <li>Worked on real-time projects to improve frontend and backend skills.</li>
              <li>Gained hands-on experience in project development and deployment.</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );  
};

export default Internships;
