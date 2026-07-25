import { useState } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  Search,
  Bell,
  Download,
  User,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-300 ${darkMode
        ? "bg-slate-950/80 border-slate-800 text-white"
        : "bg-white/90 border-gray-200 text-gray-900"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <span className="text-white font-bold text-xl">M</span>
          </div>

          <div>
            <h1 className="font-bold text-xl tracking-wide">
              Mohamed
            </h1>

            <p className="text-xs text-cyan-400">
              Front-End Developer
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="hidden lg:flex items-center relative">

          <Search
            size={18}
            className="absolute left-4 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className={`w-72 h-11 rounded-full pl-12 pr-4 outline-none transition-all duration-300 ${darkMode
              ? "bg-slate-900 border border-slate-700 focus:border-cyan-400"
              : "bg-gray-100 border border-gray-300 focus:border-cyan-500"
              }`}
          />

        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 font-medium">

          <li>
            <a
              href="#home"
              className="hover:text-cyan-400 transition"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="hover:text-cyan-400 transition"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#services"
              className="hover:text-cyan-400 transition"
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-cyan-400 transition"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-cyan-400 transition"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-cyan-400 transition"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          <button className="hidden lg:flex w-10 h-10 rounded-full items-center justify-center hover:bg-cyan-500 transition">
            <Bell size={20} />
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-cyan-500 transition"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <a
            href="#"
            className="hidden lg:flex w-10 h-10 rounded-full items-center justify-center hover:bg-cyan-500 transition"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="#"
            className="hidden lg:flex w-10 h-10 rounded-full items-center justify-center hover:bg-cyan-500 transition"
          >
            <FaLinkedin size={20} />
          </a>

          <button className="hidden lg:flex items-center gap-2 px-5 h-11 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition">
            <Download size={18} />
            CV
          </button>

          <div className="hidden lg:flex w-11 h-11 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 items-center justify-center">
            <User size={20} />
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-cyan-500 transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className={`md:hidden border-t transition-all duration-300 ${darkMode
            ? "bg-slate-950 border-slate-800"
            : "bg-white border-gray-200"
            }`}
        >
          {/* Search */}
          <div className="px-6 pt-6">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search..."
                className={`w-full h-11 rounded-full pl-12 pr-4 outline-none ${darkMode
                  ? "bg-slate-900 border border-slate-700"
                  : "bg-gray-100 border border-gray-300"
                  }`}
              />
            </div>
          </div>

          {/* Links */}
          <ul className="flex flex-col gap-5 px-6 py-6 text-lg font-medium">

            <li>
              <a
                href="#home"
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 transition"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 transition"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#services"
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 transition"
              >
                Services
              </a>
            </li>

            <li>
              <a
                href="#skills"
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 transition"
              >
                Skills
              </a>
            </li>

            <li>
              <a
                href="#projects"
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 transition"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 transition"
              >
                Contact
              </a>
            </li>

          </ul>

          {/* Bottom */}
          <div className="px-6 pb-6">

            <button className="w-full h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center gap-2 font-semibold hover:scale-105 transition">
              <Download size={18} />
              Download CV
            </button>

            <div className="flex justify-center gap-5 mt-6">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-cyan-500 transition flex items-center justify-center"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-cyan-500 transition flex items-center justify-center"
              >
                <FaLinkedin size={20} />
              </a>

              <button className="w-11 h-11 rounded-full bg-slate-800 hover:bg-cyan-500 transition flex items-center justify-center">
                <Bell size={20} />
              </button>

            </div>

          </div>
        </div>
      )}
    </nav>
  );
}