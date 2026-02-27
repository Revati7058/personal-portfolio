
import React from "react";
import bannerImg from "../../assets/photo-C8q0KQHG.webp";

const ProjectCard = ({ title, main, imgSrc, demoLink, sourceLink }) => {
  return (
    <div className="p-4 md:p-6 flex flex-col w-80 bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl">

      {/* IMAGE */}
      <img
        src={imgSrc || bannerImg}
        alt={title}
        className="w-full h-40 object-cover rounded-xl mb-4"
      />

      <h3 className="px-2 text-xl md:text-2xl font-bold leading-normal">
        {title}
      </h3>

      <p className="px-2 text-sm md:text-md leading-tight py-2">
        {main}
      </p>

      <div className="mt-auto pt-4 flex gap-3">

        {/* DEMO BUTTON */}
        {demoLink && (
          <a href={demoLink} target="_blank" rel="noopener noreferrer">
            <button className="text-white py-2 px-4 text-sm md:text-lg hover:opacity-85
              duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
              Demo
            </button>
          </a>
        )}

        {/* SOURCE BUTTON */}
        {sourceLink && (
          <a href={sourceLink} target="_blank" rel="noopener noreferrer">
            <button className="text-white py-2 px-4 text-sm md:text-lg hover:opacity-85
              duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
              Source Code
            </button>
          </a>
        )}

      </div>
    </div>
  );
};

export default ProjectCard;