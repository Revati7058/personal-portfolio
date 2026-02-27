
import React from "react";
import { MdOutlineEmail, MdPhone } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div
      id="contact"
      className="bg-[#465697] text-white px-6 py-12 md:px-20 md:py-16"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-10">

        {/* LEFT */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold">Contact</h1>
          <h3 className="text-base md:text-xl font-normal mt-3 opacity-90">
            Feel free to reach out
          </h3>
        </div>

        {/* RIGHT */}
        <ul className="text-base md:text-lg space-y-4">
          
          {/* EMAIL */}
          <li className="flex items-center gap-3 hover:opacity-80 transition">
            <MdOutlineEmail size={24} />
            <a
              href="mailto:revatishinde2002@gmail.com"
              className="hover:underline"
            >
              revatishinde2002@gmail.com
            </a>
          </li>

          {/* LINKEDIN */}
          <li className="flex items-center gap-3 hover:opacity-80 transition">
            <CiLinkedin size={24} />
            <a
              href="https://www.linkedin.com/in/revati02"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
            linkedin.com/in/revati02
            </a>
          </li>

          {/* GITHUB */}
          <li className="flex items-center gap-3 hover:opacity-80 transition">
            <FaGithub size={22} />
            <a
              href="https://github.com/revati7058"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              github.com/revati7058
            </a>
          </li>

          {/* PHONE */}
          <li className="flex items-center gap-3 hover:opacity-80 transition">
            <MdPhone size={22} />
            <a href="tel:+917058583410" className="hover:underline">
              +91 7058583410
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
