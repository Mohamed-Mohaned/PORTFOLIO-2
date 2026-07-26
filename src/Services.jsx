import {
    Code2,
    Palette,
    Smartphone,
    Globe,
    MonitorSmartphone,
    Wrench,
} from "lucide-react";

export default function Services({ darkMode }) {
    const services = [
        {
            icon: <Code2 size={40} />,
            title: "Front-End Development",
            description:
                "Building fast, modern and responsive websites using React and Tailwind CSS.",
        },
        {
            icon: <Palette size={40} />,
            title: "UI / UX Design",
            description:
                "Creating clean, attractive and user-friendly interfaces with modern design principles.",
        },
        {
            icon: <Smartphone size={40} />,
            title: "Responsive Design",
            description:
                "Making websites look perfect on desktops, tablets and mobile devices.",
        },
        {
            icon: <Globe size={40} />,
            title: "Web Applications",
            description:
                "Developing dynamic web applications with modern JavaScript frameworks.",
        },
        {
            icon: <MonitorSmartphone size={40} />,
            title: "Performance",
            description:
                "Optimizing websites for speed, SEO and smooth user experience.",
        },
        {
            icon: <Wrench size={40} />,
            title: "Maintenance",
            description:
                "Updating, improving and maintaining websites after deployment.",
        },
    ];

    return (
        <section
            id="services"
            className={`py-28 transition-all duration-500 ${darkMode
                ? "bg-slate-900 text-white"
                : "bg-gray-50 text-gray-900"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-20">

                    <p className="uppercase tracking-[5px] text-cyan-500 font-semibold">
                        My Services
                    </p>

                    <h2 className="text-5xl font-bold mt-3">
                        What Can I
                        <span className="text-cyan-500"> Do</span>
                    </h2>

                    <p
                        className={`mt-6 max-w-2xl mx-auto leading-8 ${darkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                    >
                        I provide professional front-end development services
                        using the latest web technologies.
                    </p>

                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`group rounded-3xl p-8 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${darkMode
                                    ? "bg-slate-800 border border-slate-700 hover:border-cyan-500"
                                    : "bg-white border border-gray-200 hover:border-cyan-500 shadow-lg"
                                }`}
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white mb-6 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                                {service.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold mb-4">
                                {service.title}
                            </h3>

                            {/* Description */}
                            <p
                                className={`leading-7 ${darkMode
                                        ? "text-gray-400"
                                        : "text-gray-600"
                                    }`}
                            >
                                {service.description}
                            </p>

                            {/* Button */}
                            <button className="mt-8 px-6 h-11 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition-all duration-300 cursor-pointer ">
                                Learn More
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}