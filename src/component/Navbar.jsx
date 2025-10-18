import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex flex-row  bg-gradient-to-r from-black via-[#3d1a46]   to-[#4a1e46]  text-amber-50 gap-4 p-4  font-bold text-lg justify-evenly">
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "underline" : "")}
      >
        Home
      </NavLink>
      <NavLink
        to="/pastes"
        className={({ isActive }) => (isActive ? "underline" : "")}
      >
        All pastes
      </NavLink>
    </div>
  );
};

export default Navbar;
