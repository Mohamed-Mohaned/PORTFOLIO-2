import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from "react-icons/fa";

import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function Footer({ darkMode }) {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className={` pt-20 pb-8 transition-all duration-500
            ${
              darkMode ? "bg-slate-950 text-white" : "bg-gray-100 text-gray-900"
            }
`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                M
              </div>
              <h2 className="text-2xl font-bold">Mohamed</h2>
            </div>
            <p
              className={`leading-7 
                                   ${
                                     darkMode
                                       ? "text-gray-400"
                                       : "text-gray-600"
                                   }
`}
            >
              Front-End Developer creating modern, responsive and beautiful web
              experiences.
            </p>
          </div>
          {/* Links */}
          <div>
            <h3 className="text-xl font-bold mb-5">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="hover:text-cyan-500 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-cyan-500 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="hover:text-cyan-500 transition">
                  Skills
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-cyan-500 transition">
                  Projects
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-cyan-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-5">Contact</h3>

            <div className="space-y-4">
              <a
                href="mailto:m20242028@gmail.com"
                className="flex items-center gap-3 hover:text-cyan-500 transition"
              >
                <Mail size={20} />
                m20242028@gmail.com
              </a>

              <a
                href="tel:+201030671991"
                className="flex items-center gap-3 hover:text-cyan-500 transition"
              >
                <Phone size={20} />
                +201030671991
              </a>

              <div className="flex items-center gap-3">
                <MapPin size={20} />
                Egypt
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-bold mb-5">Follow Me</h3>

            <div className="flex gap-4">
              <a
                href="https://github.com/Mohamed-Mohaned"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-cyan-500 hover:bg-cyan-600 flex items-center justify-center text-white transition"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://linkedin.com/in/YourUsername "
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-blue-600 text-white  flex items-center justify-center hover:scale-110 transition"
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href="https://facebook.com/YourUsername"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-blue-500 text-white flex items-center justify-center hover:scale-110 transition"
              >
                <FaFacebook size={22} />
              </a>

              <a href="https://wa.me/201030671991" target="_blank" rel="noopener noreferrer" 
                className=" w-11 h-11 rounded-full bg-green-500 text-white flex items-center justify-center hover:scale-110  transition"
              >
                <FaWhatsapp size={22} />
              </a>
            </div>
          </div>
        </div>

        <hr className={`my-10
            ${darkMode ? "border-slate-800" : "border-gray-300"}
`}
        />
        <div className="flex flex-col md:flex-row justify-between items-center gap-5">
          <p
            className={`text-sm 
             ${darkMode ? "text-gray-400" : "text-gray-600"}
`}
          >
            © 2026 Mohamed. All Rights Reserved.
          </p>
          {showButton && (
            <button onClick={scrollTop} className="fixed right-8 bottom-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 
             text-white flex items-center justify-center shadow-xl shadow-cyan-500/40  border border-white/20 hover:scale-110 transition-all duration-300z-50 
              cursor-pointer "
            >
              <ArrowUp size={25} className="group-hover:-translate-y-1 transition duration-300 "
              />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
