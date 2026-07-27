import { useParams, Link } from "react-router-dom";
import {
  Code2,
  Palette,
  Smartphone,
  Globe,
  MonitorSmartphone,
  Wrench,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

import frontend from "./imgs/serviceDetailsImages/frontend.png";
import uiux from "./imgs/serviceDetailsImages/uiux.png";
import responsive from "./imgs/serviceDetailsImages/responsive.png";
import webapps from "./imgs/serviceDetailsImages/webapps.png";
import performance from "./imgs/serviceDetailsImages/performance.png";
import maintenance from "./imgs/serviceDetailsImages/maintenance.png";

const services = [
  {
    icon: <Code2 size={45} />,
    title: "Front-End Development",
    image: frontend,
    description:
      "I build modern and interactive websites using React, JavaScript and Tailwind CSS. I focus on clean code, reusable components and smooth user experiences.",
    features: [
      "React Applications",
      "Reusable Components",
      "Modern UI Development",
      "Clean Code Structure",
    ],
    technologies: [
      {
        name: "React",
        link: "https://react.dev/",
      },
      {
        name: "JavaScript",
        link: "https://www.w3schools.com/js/",
      },
      {
        name: "Tailwind CSS",
        link: "https://tailwindcss.com/",
      },
      {
        name: "HTML",
        link: "https://www.w3schools.com/html/",
      },
      {
        name: "CSS",
        link: "https://www.w3schools.com/css/",
      },
    ],
  },

  {
    icon: <Palette size={45} />,
    title: "UI / UX Design",
    image: uiux,
    description:
      "I create attractive and user-friendly interfaces with modern layouts, focusing on usability, visual balance and great user experience.",
    features: [
      "Modern Interface Design",
      "User Experience Improvement",
      "Creative Layouts",
      "Design Systems",
    ],
    technologies: [
      {
        name: "Figma",
        link: "https://www.figma.com/",
      },
      {
        name: "UI Design",
        link: "https://www.interaction-design.org/",
      },
      {
        name: "UX Principles",
        link: "https://www.nngroup.com/",
      },
      {
        name: "Prototyping",
        link: "https://www.figma.com/prototyping/",
      },
    ],
  },

  {
    icon: <Smartphone size={45} />,
    title: "Responsive Design",
    image: responsive,
    description:
      "I make websites work perfectly across all devices including desktop, tablet and mobile with responsive layouts.",
    features: [
      "Mobile Friendly",
      "Flexible Layouts",
      "Cross Browser Support",
      "Adaptive Design",
    ],
    technologies: [
      {
        name: "Tailwind CSS",
        link: "https://tailwindcss.com/",
      },
      {
        name: "CSS3",
        link: "https://www.w3schools.com/css/",
      },
      {
        name: "Flexbox",
        link: "https://www.w3schools.com/css/css3_flexbox.asp",
      },
      {
        name: "Grid",
        link: "https://www.w3schools.com/css/css_grid.asp",
      },
    ],
  },
  {
    icon: <Globe size={45} />,
    title: "Web Applications",
    image: webapps,
    description:
      "I develop modern web applications with powerful features and smooth performance using modern technologies.",
    features: [
      "Dynamic Applications",
      "Interactive Pages",
      "API Integration",
      "Modern Architecture",
    ],
    technologies: [
      {
        name: "React",
        link: "https://react.dev/",
      },
      {
        name: "JavaScript",
        link: "https://www.w3schools.com/js/",
      },
      {
        name: "REST API",
        link: "https://restfulapi.net/",
      },
      {
        name: "Vite",
        link: "https://vite.dev/",
      },
    ],
  },

  {
    icon: <MonitorSmartphone size={45} />,
    title: "Performance",
    image: performance,
    description:
      "I optimize websites to improve speed, loading time and overall user experience.",
    features: [
      "Speed Optimization",
      "Better Performance",
      "SEO Friendly",
      "Clean Structure",
    ],
    technologies: [
      {
        name: "Optimization",
        link: "https://web.dev/learn/performance",
      },
      {
        name: "SEO",
        link: "https://developers.google.com/search",
      },
      {
        name: "React",
        link: "https://react.dev/",
      },
      {
        name: "Lighthouse",
        link: "https://developer.chrome.com/docs/lighthouse",
      },
    ],
  },

  {
    icon: <Wrench size={45} />,
    title: "Maintenance",
    image: maintenance,
    description:
      "I provide website updates, improvements and continuous maintenance to keep websites working perfectly.",
    features: ["Bug Fixing", "Updates", "New Features", "Code Improvements"],
    technologies: [
      {
        name: "React",
        link: "https://react.dev/",
      },
      {
        name: "JavaScript",
        link: "https://www.w3schools.com/js/",
      },
      {
        name: "Git",
        link: "https://git-scm.com/",
      },
      {
        name: "GitHub",
        link: "https://github.com/",
      },
    ],
  },
];

export default function ServiceDetails({ darkMode }) {
  const { id } = useParams();

  const service = services[Number(id)];

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl text-red-500">Service Not Found</h1>
      </div>
    );
  }
  return (
    <section
      className={`min-h-screen py-60 px-6 ${
        darkMode
          ? "bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`rounded-3xl overflow-hidden backdrop-blur-lg border transition-all duration-500 ${
            darkMode
              ? "bg-white/10 border-white/20"
              : "bg-white border-gray-200 shadow-xl"
          }`}
        >
          {/* Image */}
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-[350px] object-cover"
          />

          <div className="p-10">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                {service.icon}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold">
                {service.title}
              </h1>
            </div>

            {/* Description */}
            <p
              className={`text-lg leading-8 ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {service.description}
            </p>

            {/* Features */}
            <h2 className="text-3xl font-bold mt-12 mb-6">What I Provide</h2>

            <div className="grid md:grid-cols-2 gap-5">
              {service.features.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-5 rounded-2xl transition ${
                    darkMode
                      ? "bg-black/20 hover:bg-cyan-500/10"
                      : "bg-gray-100 hover:bg-cyan-50"
                  }`}
                >
                  <CheckCircle className="text-cyan-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Technologies */}
            <h2 className="text-3xl font-bold mt-12 mb-6">Technologies</h2>

            <div className="flex flex-wrap gap-4">
              {service.technologies.map((tech, index) => (
                <a
                  key={index}
                  href={tech.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 hover:shadow-xl transition-all duration-300"
                >
                  {tech.name}
                </a>
              ))}
            </div>

            {/* Back Button */}
            <Link
              to="/#services"
              className="inline-flex items-center gap-2 mt-12 px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              <ArrowLeft size={20} />
              Back To Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
