import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects({ darkMode }) {
    const projects = [
        {
            title: "Coffee Shop",
            category: "React",
            image: "https://picsum.photos/600/400?random=1",
            description:
                "Modern coffee shop website built using React and Tailwind CSS.",
        },

        {
            title: "E-Commerce",
            category: "JavaScript",
            image: "https://picsum.photos/600/400?random=2",
            description:
                "Responsive online shopping website with cart functionality.",
        },

        {
            title: "Portfolio",
            category: "React",
            image: "https://picsum.photos/600/400?random=3",
            description:
                "Personal portfolio with animations and responsive design.",
        },

        {
            title: "Dashboard",
            category: "Tailwind",
            image: "https://picsum.photos/600/400?random=4",
            description:
                "Modern admin dashboard with clean UI components.",
        },

        {
            title: "Restaurant",
            category: "HTML/CSS",
            image: "https://picsum.photos/600/400?random=5",
            description:
                "Landing page for restaurant with responsive layout.",
        },

        {
            title: "Travel Website",
            category: "React",
            image: "https://picsum.photos/600/400?random=6",
            description:
                "Travel booking landing page with beautiful UI.",
        },
    ];

    return (
        <section
            id="projects"
            className={`py-28 transition-all duration-500 ${darkMode
                ? "bg-slate-950 text-white"
                : "bg-gray-100 text-gray-900"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-20">

                    <p className="uppercase tracking-[5px] text-cyan-500 font-semibold">
                        Portfolio
                    </p>

                    <h2 className="text-5xl font-bold mt-3">
                        My Latest
                        <span className="text-cyan-500">
                            {" "}Projects
                        </span>
                    </h2>

                    <p
                        className={`mt-6 max-w-2xl mx-auto leading-8 ${darkMode
                            ? "text-gray-400"
                            : "text-gray-600"
                            }`}
                    >
                        Some of the projects that I have built using
                        React, JavaScript and Tailwind CSS.
                    </p>

                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`group rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${darkMode
                                ? "bg-slate-900 border border-slate-800 hover:border-cyan-500"
                                : "bg-white border border-gray-200 hover:border-cyan-500"
                                }`}
                        >
                            {/* Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-60 object-cover group-hover:scale-110 transition duration-700"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">

                                <span className="text-cyan-500 text-sm font-semibold uppercase">
                                    {project.category}
                                </span>

                                <h3 className="text-2xl font-bold mt-3">
                                    {project.title}
                                </h3>

                                <p
                                    className={`mt-4 leading-7 ${darkMode
                                        ? "text-gray-400"
                                        : "text-gray-600"
                                        }`}
                                >
                                    {project.description}
                                </p>

                                {/* Buttons */}
                                <div className="flex gap-4 mt-8">

                                    <a
                                        href="#"
                                        className="flex-1 h-11 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center gap-2 hover:scale-105 transition"
                                    >
                                        <ExternalLink size={18} />
                                        Live Demo
                                    </a>

                                    <a
                                        href="https://github.com/Mohamed-Mohaned"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-full bg-cyan-500 hover:bg-cyan-600 flex items-center justify-center text-white transition"
                                    >
                                        <FaGithub size={22} />
                                    </a>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}