import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaGitAlt,
} from "react-icons/fa";

import {
    SiTailwindcss,
    SiVite,
} from "react-icons/si";

export default function Skills({ darkMode }) {
    const skills = [
        {
            name: "HTML5",
            icon: <FaHtml5 size={45} />,
            color: "text-orange-500",
            level: "95%",
        },
        {
            name: "CSS3",
            icon: <FaCss3Alt size={45} />,
            color: "text-blue-500",
            level: "92%",
        },
        {
            name: "JavaScript",
            icon: <FaJs size={45} />,
            color: "text-yellow-400",
            level: "90%",
        },
        {
            name: "React",
            icon: <FaReact size={45} />,
            color: "text-cyan-400",
            level: "88%",
        },
        {
            name: "Tailwind CSS",
            icon: <SiTailwindcss size={45} />,
            color: "text-sky-400",
            level: "94%",
        },
        {
            name: "Git",
            icon: <FaGitAlt size={45} />,
            color: "text-red-500",
            level: "80%",
        },
        {
            name: "Vite",
            icon: <SiVite size={45} />,
            color: "text-purple-500",
            level: "90%",
        },
    ];

    return (
        <section
            id="skills"
            className={`py-28 transition-all duration-500 ${darkMode
                ? "bg-black text-white"
                : "bg-white text-gray-900"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-20">

                    <p className="uppercase tracking-[5px] text-cyan-500 font-semibold">
                        My Skills
                    </p>

                    <h2 className="text-5xl font-bold mt-3">
                        Technical <span className="text-cyan-500">Skills</span>
                    </h2>

                    <p
                        className={`mt-6 max-w-2xl mx-auto leading-8 ${darkMode
                            ? "text-gray-400"
                            : "text-gray-600"
                            }`}
                    >
                        These are the technologies I use to build modern,
                        responsive and high-performance web applications.
                    </p>

                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 cursor-pointer ">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className={`group rounded-3xl p-8 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${darkMode
                                    ? "bg-slate-900 border border-slate-800 hover:border-cyan-500"
                                    : "bg-gray-50 border border-gray-200 hover:border-cyan-500"
                                }`}
                        >
                            <div
                                className={`${skill.color} flex justify-center mb-6 group-hover:scale-125 transition duration-500`}
                            >
                                {skill.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-center mb-5">
                                {skill.name}
                            </h3>

                            <div
                                className={`w-full h-3 rounded-full overflow-hidden ${darkMode
                                        ? "bg-slate-700"
                                        : "bg-gray-300"
                                    }`}
                            >
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                                    style={{ width: skill.level }}
                                ></div>
                            </div>

                            <div className="flex justify-between mt-4 text-sm font-semibold">
                                <span>Experience</span>
                                <span className="text-cyan-500">
                                    {skill.level}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}