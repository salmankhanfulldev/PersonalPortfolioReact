import { useState } from "react";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiStrapi,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const technologies = [
  { name: "HTML5", category: "Frontend Development", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", category: "Frontend Development", icon: SiCss, color: "#264DE4" },
  { name: "Tailwind CSS", category: "Frontend Development", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "JQuery", category: "Frontend Development", icon: SiJquery, color: "#0769AD" },
  { name: "JavaScript", category: "Frontend Development", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", category: "Full Stack Solutions", icon: SiTypescript, color: "#3178C6" },
  { name: "React", category: "Frontend Development", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", category: "Backend Development", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express.js", category: "Backend Development", icon: SiExpress, color: "#E2E8F0" },
  { name: "MongoDB", category: "Backend Development", icon: SiMongodb, color: "#47A248" },
  { name: "Next.js", category: "Full Stack Solutions", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "NestJS", category: "Backend Development", icon: SiNestjs, color: "#E0234E" },
  { name: "Supabase", category: "Next-Gen Technologies", icon: SiSupabase, color: "#3ECF8E" },
  { name: "Strapi", category: "Next-Gen Technologies", icon: SiStrapi, color: "#8E75FF" },
  { name: "Docker", category: "Next-Gen Technologies", icon: SiDocker, color: "#2496ED" },
  { name: "Git", category: "Full Stack Solutions", icon: SiGit, color: "#F05032" },
  { name: "Github", category: "Full Stack Solutions", icon: SiGithub, color: "#E2E8F0" },
];

const categories = [
  "All",
  "Frontend Development",
  "Backend Development",
  "Full Stack Solutions",
  "Next-Gen Technologies",
];

const pillars = [
  {
    title: "Frontend Development",
    subtitle: "Responsive UI, SPA & modern styling",
  },
  {
    title: "Backend Development",
    subtitle: "APIs, databases & server architecture",
  },
  {
    title: "Full Stack Solutions",
    subtitle: "End-to-end production web apps",
  },
  {
    title: "Next-Gen Technologies",
    subtitle: "Headless CMS, BaaS & containers",
  },
];

const Ecosystem = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleTech =
    selectedCategory === "All"
      ? technologies
      : technologies.filter((tech) => tech.category === selectedCategory);

  return (
    <section
      id="technologies"
      className="relative border-y border-white/[0.06] bg-white/[0.015] py-20 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl text-center">
        <span className="inline-flex items-center rounded-full border border-secondary-blue/25 bg-secondary-blue/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.28em] text-sky-300 uppercase">
          Tech Stack
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Our Technology Ecosystem
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          We combine powerful technologies to build scalable digital products.
        </p>

        {/* Interactive Category Filter */}
        <div
          className="mt-9 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter technologies by category"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-r from-primary-purple to-secondary-blue text-white shadow-[0_8px_24px_-6px_rgba(124,116,255,0.5)]"
                    : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Technology Pills */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 sm:gap-3.5">
          {visibleTech.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0d111d] px-4 py-2.5 text-sm font-medium text-slate-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary-blue/45 hover:bg-slate-900 hover:text-white"
              >
                <Icon
                  size={16}
                  style={{ color: tech.color }}
                  className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>{tech.name}</span>
              </div>
            );
          })}
        </div>

        {/* Four Core Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => {
            const isSelected = selectedCategory === pillar.title;
            return (
              <button
                key={pillar.title}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) =>
                    prev === pillar.title ? "All" : pillar.title
                  )
                }
                className={`rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-primary-purple/55 bg-primary-purple/10 shadow-[0_12px_30px_-14px_rgba(124,116,255,0.5)]"
                    : "border-white/[0.08] bg-[#0b0f1a]/80 hover:border-white/20 hover:bg-[#0f1423]"
                }`}
              >
                <p className="text-xs font-bold tracking-wider text-white uppercase">
                  {pillar.title}
                </p>
                <p className="mt-1.5 text-xs text-slate-400">
                  {pillar.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
