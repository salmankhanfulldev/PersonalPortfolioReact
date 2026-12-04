import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink, Eye, X } from "lucide-react";
import IslamabadElectronicStore from "../assets/Images/islamabad_electrionis_cover.jfif";
import worldAtls from "../assets/Images/World-Atlas.png";
import weddingpicture from "../assets/Images/wedding picture.png";
import todoapp from "../assets/Images/Todo List App.jfif";
import weatherapp from "../assets/Images/weather app.webp";
import agecalculator from "../assets/Images/agecalcuator.webp";
import coraImage from "../assets/Images/cora.jpg";
import medease from "../assets/Images/medease.webp";
import sayaecommerce from "../assets/Images/saya.webp";
import expensetracker from "../assets/Images/expensetracker.webp";
import dashboard from "../assets/Images/dashboard.webp";
import mediamarson from "../assets/Images/mediamarson.png";

const DomainsData = [
  {
    title: "Planoujam Wedding Commerce",
    category: "Web Platforms",
    description:
      "Planuojam.lt is a comprehensive event planning platform in Lithuania designed to streamline the process of organizing weddings, corporate events, and celebrations. The platform features an interactive map layout that seamlessly connects users with top-tier event venues, professional vendors, and exclusive hot deals.",
    liveLink: "https://planuojam.lt/lt",
    githubLink: "https://github.com/salmankhanfulldev/SaglinksPlanoujam",
    image: weddingpicture,
  },
  {
    title: "Saya E-Commerce Website",
    category: "E-Commerce",
    description:
      "Saya e-commerce platform that provides a seamless online shopping experience. Users can browse products, manage their cart, and complete secure purchases with ease.",
    liveLink: "https://sayaecommercewebsite.netlify.app",
    githubLink: "https://github.com/salmankhanfulldev/SayaEcommerceVue",
    image: sayaecommerce,
  },
  {
    title: "Cora E-Commerce Website",
    category: "E-Commerce",
    description:
      "Cora is a premium e-commerce platform dedicated to providing customers with an exceptional selection of curated goods and top-tier service. Elevate your lifestyle today by exploring our diverse marketplace, designed for secure shopping and effortless browsing.",
    liveLink: "https://salmankhanfulldev.github.io/Cora-E-Commerce-Website/",
    githubLink: "https://github.com/salmankhanfulldev/Cora-E-Commerce-Website",
    image: coraImage,
  },
  {
    title: "World-Atlas Website",
    category: "Web Platforms",
    description:
      "WorldAtlas is a modern React.js web application that provides real-time information about countries around the world through API integration. Users can explore country details including flags, population, capital cities, and other key facts with an interactive and visually appealing interface.",
    liveLink: "https://worldatlas0011.netlify.app/",
    githubLink: "https://github.com/salmankhanfulldev/WorldAtlas",
    image: worldAtls,
  },
  {
    title: "Saglinks Company Website",
    category: "Web Platforms",
    description:
      "A modern and responsive company website developed for SAGLINKS Islamabad to showcase its services, expertise, and business information. The website features a professional design, intuitive navigation, and a user-friendly experience across all devices.",
    liveLink: "https://saglinkscompywebsite.vercel.app/",
    githubLink: "https://github.com/salmankhanfulldev/Saglinks",
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Electronic Store",
    category: "E-Commerce",
    description:
      "This Electronic store website is built with React.js and provides a seamless shopping experience. Users can filter products, add items to the cart, and place orders easily through a user-friendly interface.",
    liveLink: "https://electronice-commercestore.netlify.app/",
    githubLink: "https://github.com/salmankhanfulldev/Electronic-Store",
    image: IslamabadElectronicStore,
  },
  {
    title: "MedEase Website",
    category: "Web Platforms",
    description:
      "A responsive medical website that provides easy access to healthcare information, appointment booking, and telemedicine services. It features a clean design and intuitive navigation for a seamless user experience.",
    liveLink: "https://med-ease-omega.vercel.app/",
    githubLink: "https://github.com/salmankhanfulldev/MedEase",
    image: medease,
  },
  {
    title: "Weather App",
    category: "Apps & Tools",
    description:
      "A responsive Weather App that detects the user's live location and provides real-time weather updates. It displays the current temperature, weather conditions (such as sunny, rainy, or snowy), and location details for accurate forecasts.",
    liveLink: "https://weatherapp44.netlify.app/",
    githubLink: "https://github.com/salmankhanfulldev/ReactWeatherApp",
    image: weatherapp,
  },
  {
    title: "MediaMarson Website",
    category: "Web Platforms",
    description:
      "MediaMarson is a modern and user-friendly educational platform designed to provide a seamless digital learning experience. It offers an intuitive interface that helps users explore learning resources, organize educational content, and manage their learning activities efficiently. Built with a focus on simplicity, accessibility, and performance.",
    liveLink: "https://assestask-media-marsons-u9rq.vercel.app/",
    githubLink: "https://github.com/salmankhanfulldev/assestaskMediaMarsons",
    image: mediamarson,
  },
  {
    title: "Todo App",
    category: "Apps & Tools",
    description:
      "A responsive Todo App that allows users to add, edit, and delete tasks with ease. Users can also mark completed tasks using a strike-through effect, making it simple to organize and track daily activities.",
    liveLink: "https://todomateapp3.netlify.app/",
    githubLink: "https://github.com/salmankhanfulldev/Todo-Mate-React-App",
    image: todoapp,
  },
  {
    title: "Age Calculator App",
    category: "Apps & Tools",
    description:
      "A responsive Age Calculator precisely determines your age in years, months, and days based on your birthdate. It delivers an accurate, real-time breakdown of the exact time that has passed since you were born.",
    liveLink: "https://salmankhanfulldev.github.io/AgeCalculatorUsingJS/",
    githubLink: "https://github.com/salmankhanfulldev/AgeCalculatorUsingJS",
    image: agecalculator,
  },
  {
    title: "Expense Tracker App",
    category: "Apps & Tools",
    description:
      "Built an intuitive expense tracking system that helps users manage their income and expenses efficiently. It provides real-time financial insights through categorized transactions and detailed expense reports.",
    liveLink: "https://expensivetrackingsystem.netlify.app/",
    githubLink: "https://github.com/salmankhanfulldev/Expense-Tracking-System",
    image: expensetracker,
  },
  {
    title: "Admin Dashboard Panel",
    category: "Apps & Tools",
    description:
      "Built a modern admin panel with comprehensive tools for monitoring and managing application resources. The dashboard offers data visualization, user administration, and a responsive design for seamless management across devices.",
    liveLink: "https://miniadminpanel.netlify.app/",
    githubLink: "https://github.com/salmankhanfulldev/MiniAdminPanelReact",
    image: dashboard,
  },
];

const filterTabs = ["All", "E-Commerce", "Web Platforms", "Apps & Tools"];

const GitHubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Domains = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProjects =
    activeFilter === "All"
      ? DomainsData
      : DomainsData.filter((project) => project.category === activeFilter);

  return (
    <section
      id="domains"
      className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,rgba(124,116,255,0.16),transparent_60%)] blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex rounded-full border border-primary-purple/25 bg-primary-purple/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.28em] text-indigo-300 uppercase">
            Our Work
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            We build bold digital experiences for fast-growing businesses using
            modern product design, intelligent architecture, and polished
            motion.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filterTabs.map((tab) => {
            const count =
              tab === "All"
                ? DomainsData.length
                : DomainsData.filter((p) => p.category === tab).length;
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-primary-purple to-secondary-blue text-white shadow-[0_8px_24px_-6px_rgba(124,116,255,0.5)]"
                    : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white/[0.06] text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <article
              key={project.title}
              className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl text-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:border-secondary-blue/45 animate-fade-up"
              style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
            >
              {/* Top Image */}
              <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = dashboard;
                  }}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0d18] via-[#0a0d18]/20 to-transparent opacity-90" />

                <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-[#070a14]/80 px-3 py-1 text-[10px] font-semibold tracking-wider text-slate-200 uppercase backdrop-blur-md">
                  {project.category}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#070a14]/85 px-2.5 py-1 text-[11px] font-semibold text-slate-200 opacity-100 backdrop-blur-md transition sm:opacity-0 sm:group-hover:opacity-100 hover:border-primary-purple/60 hover:text-white"
                >
                  <Eye size={12} />
                  Details
                </button>
              </div>

              {/* Card Body */}
              <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-indigo-200">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {project.description}
                  </p>
                </div>

                {/* Footer Actions */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-secondary-blue uppercase transition-colors hover:text-white"
                  >
                    Live Demo <ExternalLink size={13} />
                  </a>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-medium text-slate-400 transition-colors hover:text-indigo-300"
                    >
                      Overview
                    </button>
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-slate-300 transition-colors hover:text-white"
                      >
                        <GitHubIcon />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Quick-View Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/12 bg-[#0b101d] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-slate-200 backdrop-blur-md transition hover:bg-white/15 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="relative aspect-16/9 w-full overflow-hidden bg-slate-950">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = dashboard;
                }}
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b101d] via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <span className="inline-flex rounded-full border border-primary-purple/30 bg-primary-purple/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-indigo-300 uppercase">
                {selectedProject.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-lg shadow-primary-purple/25 transition hover:brightness-110"
                >
                  Open Live Demo
                  <ArrowUpRight size={15} />
                </a>
                {selectedProject.githubLink && (
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  >
                    <GitHubIcon />
                    View Source Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Domains;
