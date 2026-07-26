import profilePicture from "./assets/profile-photo.jpeg";
import { Download } from "lucide-react";

export default function About({ darkMode }) {
    return (
        <section
            id="about"
            className={`py-28 transition-all duration-500 ${darkMode
                ? "bg-slate-900 text-white"
                : "bg-gray-100 text-gray-900"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* Title */}
                <div className="text-center mb-20">

                    <p className="text-cyan-500 font-semibold tracking-widest uppercase">
                        About Me
                    </p>

                    <h2 className="text-5xl font-bold mt-3">
                        Get To Know <span className="text-cyan-500">Me</span>
                    </h2>

                    <p
                        className={`max-w-2xl mx-auto mt-6 leading-8 ${darkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                    >
                        I'm a passionate Front-End Developer who enjoys building
                        modern, responsive and high-performance websites using
                        React, JavaScript and Tailwind CSS.
                    </p>

                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left */}
                    <div className="flex justify-center">

                        <div className="relative">

                            <div className="absolute -inset-4 rounded-3xl bg-cyan-500/20 blur-3xl"></div>

                            <img
                                src={profilePicture}
                                alt="Profile"
                                className="relative w-[360px] rounded-3xl border-4 border-cyan-500 shadow-2xl hover:scale-105 duration-500"
                            />

                        </div>

                    </div>

                    {/* Right */}
                    <div>

                        <h3 className="text-4xl font-bold mb-6">
                            Front-End Developer
                        </h3>

                        <p
                            className={`leading-8 text-lg ${darkMode ? "text-gray-400" : "text-gray-600"
                                }`}
                        >
                            My name is Mohamed Mohaned. I love creating beautiful,
                            responsive, and user-friendly web applications.
                            I always focus on clean code, smooth animations,
                            and modern UI/UX to deliver the best experience.
                        </p>

                        <div className="grid grid-cols-2 gap-5 mt-10">
                            <div
                                className={`rounded-2xl p-6 transition duration-300 hover:-translate-y-2 ${darkMode
                                        ? "bg-slate-800 border border-slate-700"
                                        : "bg-white shadow-lg"
                                    }`}
                            >
                                <h4 className="text-4xl font-bold text-cyan-500">20+</h4>
                                <p className="mt-2">Projects Completed</p>
                            </div>

                            <div
                                className={`rounded-2xl p-6 transition duration-300 hover:-translate-y-2 ${darkMode
                                        ? "bg-slate-800 border border-slate-700"
                                        : "bg-white shadow-lg"
                                    }`}
                            >
                                <h4 className="text-4xl font-bold text-cyan-500">2+</h4>
                                <p className="mt-2">Years Learning</p>
                            </div>

                            <div
                                className={`rounded-2xl p-6 transition duration-300 hover:-translate-y-2 ${darkMode
                                        ? "bg-slate-800 border border-slate-700"
                                        : "bg-white shadow-lg"
                                    }`}
                            >
                                <h4 className="text-4xl font-bold text-cyan-500">100%</h4>
                                <p className="mt-2">Passion</p>
                            </div>

                            <div
                                className={`rounded-2xl p-6 transition duration-300 hover:-translate-y-2 ${darkMode
                                        ? "bg-slate-800 border border-slate-700"
                                        : "bg-white shadow-lg"
                                    }`}
                            >
                                <h4 className="text-4xl font-bold text-cyan-500">24/7</h4>
                                <p className="mt-2">Support</p>
                            </div>

                        </div>

                        <button className="mt-10 flex items-center gap-3 px-8 h-12 rounded-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold transition duration-300 hover:scale-105 cursor-pointer ">
                            <Download size={20} />
                            Download CV
                        </button>

                    </div>
                </div>
            </div>
        </section>
    );
}
