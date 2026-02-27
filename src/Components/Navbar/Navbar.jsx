
import React, { useState } from "react";
import { RiCloseLine, RiMenu2Line } from "@remixicon/react";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenu(false);
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full flex justify-between items-center text-white px-10 pt-6 md:px-20 bg-transparent backdrop-blur-md">
      {/* Logo */}
      <span className="text-2xl md:text-3xl font-bold tracking-wide">
        Portfolio
      </span>

      <ul
        className={`${
          menu ? "block" : "hidden"
        } mx-24 py-3 mt-4 font-semibold bg-black bg-opacity-40 backdrop-blur-md px-6 rounded-xl
        md:bg-transparent md:backdrop-blur-0 md:static md:mx-0 md:flex gap-8 md:mt-0`}
      >
        <li
          className="cursor-pointer text-lg md:text-xl"
          onClick={() => scrollToSection("about")}
        >
          About
        </li>

        <li
          className="cursor-pointer text-lg md:text-xl"
          onClick={() => scrollToSection("internships")}
        >
          Internships
        </li>

        <li
          className="cursor-pointer text-lg md:text-xl"
          onClick={() => scrollToSection("projects")}
        >
          Projects
        </li>

        <li
          className="cursor-pointer text-lg md:text-xl"
          onClick={() => scrollToSection("contact")}
        >
          Contact
        </li>
      </ul>

      {menu ? (
        <RiCloseLine
          size={34}
          className="md:hidden absolute right-10 top-6 cursor-pointer"
          onClick={() => setMenu(false)}
        />
      ) : (
        <RiMenu2Line
          size={34}
          className="md:hidden absolute right-10 top-6 cursor-pointer"
          onClick={() => setMenu(true)}
        />
      )}
    </nav>
  );
};

export default Navbar;
