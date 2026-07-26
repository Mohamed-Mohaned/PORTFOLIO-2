import profilePicture from "./assets/profile-photo.jpeg";

export default function Hero({ darkMode }) {
  return (
    <section
      id="home"
      className={`min-h-screen flex items-center pt-24 overflow-hidden transition-all duration-500 ${
        darkMode
          ? "bg-gradient-to-b from-slate-950 via-slate-900 to-black"
          : "bg-gradient-to-b from-white via-slate-100 to-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <p
            className={`font-semibold mb-3 ${
              darkMode ? "text-cyan-400" : "text-blue-600"
            }`}
          >
            👋 Hello, I'm
          </p>

          <h1
            className={`text-6xl font-extrabold leading-tight ${
              darkMode ? "text-white" : "text-slate-900"
            }`}
          >
            Mohamed Mohaned
          </h1>

          <h2
            className={`text-4xl font-bold mt-4 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Front-End Developer
          </h2>

          <p
            className={`mt-6 leading-8 max-w-xl ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            I build modern, responsive, and high-performance web applications
            using React, JavaScript, Tailwind CSS, and the latest web
            technologies.
          </p>

          <div className="flex gap-5 mt-10">
            <a
              href="https://wa.me/201030671991"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 h-12 rounded-full bg-cyan-500 hover:bg-cyan-600 transition font-semibold text-white cursor-pointer inline-flex items-center justify-center"
            >
              Hire Me
            </a>

            <button className="px-8 h-12 rounded-full border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition cursor-pointer ">
              Download CV
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="relative flex justify-center items-center w-[500px] h-[500px] overflow-hidden">
          {/* Image */}
          <div
            className={`photo-3d relative w-[360px] h-[360px] rounded-full overflow-hidden border-[5px]
                         ${
                           darkMode
                             ? "border-cyan-400 shadow-[0_0_70px_rgba(34,211,238,.45)]"
                             : "border-blue-500 shadow-[0_15px_45px_rgba(59,130,246,.25)]"
                         }`}
          >
            <img
              src={profilePicture}
              alt="Profile"
              className="w-full h-full object-cover cursor-pointer "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
