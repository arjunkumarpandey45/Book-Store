import React, { useEffect, useState } from "react";
import Login from "./Login";
import useAuth from "./Context/useAuth";
import Logout from "./Logout";
import { Link } from "react-router-dom";
import Search from "./Search";

function Navbar() {
  const [Authuser] = useAuth();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [sticky, setSticky] = useState(false);
  const [search, setSearch] = useState("");

  // Theme handler
  useEffect(() => {
    const element = document.documentElement;
    element.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Sticky navbar
  useEffect(() => {
    const handleStick = () => setSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleStick);
    return () => window.removeEventListener("scroll", handleStick);
  }, []);

  const ThemeToggle = (
    <label className="swap swap-rotate cursor-pointer">
      <input type="checkbox" />
      <svg
        className="swap-off h-8 w-8 fill-current"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        onClick={() => setTheme("dark")}
      >
        <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71Z" />
      </svg>
      <svg
        className="swap-on h-8 w-8 fill-current"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        onClick={() => setTheme("light")}
      >
        <path d="M21.64,13a1,1,0,0,0-1.05-.14Z" />
      </svg>
    </label>
  );

  return (
    <div
      className={`navbar fixed top-0 left-0 right-0 z-50 transition-all
        ${
          sticky
            ? theme === "dark"
              ? "bg-gray-700 text-white"
              : "bg-gray-200 text-black"
            : theme === "dark"
            ? "bg-black text-white"
            : "bg-base-100 text-black"
        }`}
    >
      {/* LEFT */}
      <div className="navbar-start">
        {/* Mobile menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            ☰
          </div>
          <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/course">Course</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li>
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-2 rounded w-full"
              />
              <Search search={search} />
            </li>
          </ul>
        </div>

        <Link to="/" className="text-xl font-bold">
          Book Store
        </Link>
      </div>

      {/* CENTER (Desktop menu) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/course">Course</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li className="relative">
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-2 rounded w-64"
            />
            <Search search={search} />
          </li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="navbar-end gap-2">
        {ThemeToggle}
        {Authuser ? (
          <Logout />
        ) : (
          <div onClick={() => document.getElementById("my_modal_5").showModal()}>
            <button className="btn">Login</button>
            <Login />
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
