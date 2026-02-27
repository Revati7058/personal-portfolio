
import React from 'react';
import AboutImg from "../../assets/7358653-removebg-preview.png";
import { IoArrowForward } from "react-icons/io5";

const About = () => {
  return (
    <div
    
    id="about"
    className="text-white md:flex overflow-hidden items-center bg-black shadow-xl
    mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12">

      <div>
        <h2 className="text-2xl md:text-4xl font-bold mb-6">About</h2>

        <div className="md:flex items-center gap-10">
          <img className="md:h-80" src={AboutImg} alt="About img" />

          <ul>
            {/* Frontend */}
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />
              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold">
                  Frontend Developer
                </h1>
                <p className="text-sm md:text-md">
                  Experience in developing interactive and user-friendly web interfaces using React.js, Tailwind CSS, and JavaScript. Focus on responsive design, accessibility, and performance optimization.
                 
                </p>
              </span>
            </div>

            {/* Database */}
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />
              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold">
                  Database Developer
                </h1>
                <p className="text-sm md:text-md">
                  Understanding of database design and management using MongoDB and SQL. Efficient data handling, query optimization, and integration with web applications.
                  
                </p>
              </span>
            </div>

            {/* Backend */}
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />
              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold">
                  Backend Developer
                </h1>
                <p className="text-sm md:text-md">
                  Knowledge of building scalable backend systems using Node.js, Express.js, and MongoDB. Experience in API development, authentication, and database management
    
                </p>
              </span>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
