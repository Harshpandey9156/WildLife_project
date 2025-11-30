import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="w-full shadow-md bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-green-700">WildGuardians</div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link to="/" className={isActive("/") ? "text-green-700" : "hover:text-green-700"}>
            Home
          </Link>
          <Link to="/wildlife" className={isActive("/wildlife") ? "text-green-700" : "hover:text-green-700"}>
            Wildlife
          </Link>
          <Link to="/savewild" className={isActive("/savewild") ? "text-green-700" : "hover:text-green-700"}>
            Save Wildlife
          </Link>
          <Link to="/program" className={isActive("/program") ? "text-green-700" : "hover:text-green-700"}>
            Program
          </Link>
          <Link to="/vlog" className={isActive("/vlog") ? "text-green-700" : "hover:text-green-700"}>
            Blog
          </Link>
          <Link to="/contact" className={isActive("/contact") ? "text-green-700" : "hover:text-green-700"}>
            Contact
          </Link>
        </nav>

        {/* Join Team button */}
        <div className="hidden md:block">
          <Link to="/join" className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition">
            Join Team
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 flex flex-col gap-4 text-gray-700 font-medium">
          <Link to="/" className={isActive("/") ? "text-green-700" : "hover:text-green-700"}>
            Home
          </Link>
          <Link to="/wildlife" className={isActive("/wildlife") ? "text-green-700" : "hover:text-green-700"}>
            Wildlife
          </Link>
          <Link to="/savewild" className={isActive("/savewild") ? "text-green-700" : "hover:text-green-700"}>
            Save Wildlife
          </Link>
          <Link to="/program" className={isActive("/program") ? "text-green-700" : "hover:text-green-700"}>
            Program
          </Link>
          <Link to="/vlog" className={isActive("/vlog") ? "text-green-700" : "hover:text-green-700"}>
            Blog
          </Link>
          <Link to="/contact" className={isActive("/contact") ? "text-green-700" : "hover:text-green-700"}>
            Contact
          </Link>

          <Link
            to="/join"
            className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition w-max"
          >
            Join Team
          </Link>
        </div>
      )}
    </header>
  );
}

export default Header;
