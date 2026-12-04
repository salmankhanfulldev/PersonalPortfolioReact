import { useState } from "react";

const steps = [
  {
    number: "01",
    title: "Discover & Planning",
    orbitLabel: "Planning",
    summary:
      "Defining project scope, user flows, technical architecture, and clear milestones before writing code.",
    ringSize: "w-[38%] h-[38%]",
    duration: "16s",
    direction: "spinClockwise",
    counterDirection: "spinCounterClockwise",
    badgeClass:
      "from-indigo-900 to-violet-800 border-indigo-400/40 shadow-[0_0_18px_rgba(124,116,255,0.45)]",
    activeRingClass: "border-indigo-400/60",
    accentText: "text-primary-purple",
  },
  {
    number: "02",
    title: "UI / UX Design",
    orbitLabel: "UI / UX",
    summary:
      "Crafting responsive layouts, clean component hierarchies, and accessible interactions across all viewports.",
    ringSize: "w-[58%] h-[58%]",
    duration: "22s",
    direction: "spinCounterClockwise",
    counterDirection: "spinClockwise",
    badgeClass:
      "from-sky-900 to-cyan-800 border-sky-400/40 shadow-[0_0_18px_rgba(56,189,248,0.4)]",
    activeRingClass: "border-sky-400/60",
    accentText: "text-secondary-blue",
  },
  {
    number: "03",
    title: "Development",
    orbitLabel: "Develop",
    summary:
      "Engineering scalable frontend and MERN backend features with clean, maintainable, type-safe code.",
    ringSize: "w-[78%] h-[78%]",
    duration: "28s",
    direction: "spinClockwise",
    counterDirection: "spinCounterClockwise",
    badgeClass:
      "from-emerald-900 to-teal-800 border-emerald-400/40 shadow-[0_0_18px_rgba(16,185,129,0.35)]",
    activeRingClass: "border-emerald-400/60",
    accentText: "text-emerald-400",
  },
  {
    number: "04",
    title: "Launch & Support",
    orbitLabel: "Launch",
    summary:
      "Deploying to production, optimizing Core Web Vitals, and providing ongoing maintenance and upgrades.",
    ringSize: "w-[98%] h-[98%]",
    duration: "34s",
    direction: "spinCounterClockwise",
    counterDirection: "spinClockwise",
    badgeClass:
      "from-amber-600 to-orange-600 border-amber-300/45 shadow-[0_0_20px_rgba(245,158,11,0.4)]",
    activeRingClass: "border-amber-400/60",
    accentText: "text-amber-400",
  },
];

const Process = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = steps[activeIndex];

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-white/[0.06] bg-white/[0.015] py-20 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-secondary-blue/25 bg-secondary-blue/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.28em] text-sky-300 uppercase">
            Workflow
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Development Process
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            We transform ideas into powerful digital products through a
            structured process.
          </p>
        </div>

        {/* Responsive Orbit System Viewport */}
        <div className="mx-auto my-12 flex aspect-square w-full max-w-[310px] items-center justify-center sm:my-16 sm:max-w-[460px] md:max-w-[540px] relative">
          {/* Core Center Orb */}
          <div className="relative z-20 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary-purple to-secondary-blue font-display text-[11px] font-bold tracking-wider text-white shadow-[0_0_45px_rgba(124,116,255,0.55)] sm:h-20 sm:w-20 sm:text-sm">
            Core
          </div>

          {steps.map((step, idx) => {
            const isHighlighted = activeIndex === idx;
            return (
              <div
                key={step.number}
                className={`absolute ${step.ringSize} rounded-full border border-dashed transition-colors duration-300 ${
                  isHighlighted ? step.activeRingClass : "border-white/12"
                }`}
                style={{
                  animation: `${step.direction} ${step.duration} linear infinite`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${step.number} ${step.title}`}
                  className={`absolute -top-4 left-1/2 flex h-8 w-16 -translate-x-1/2 items-center justify-center rounded-full border bg-gradient-to-r px-2 text-center text-[9px] font-extrabold tracking-widest text-white uppercase transition-transform duration-300 sm:-top-5 sm:h-10 sm:w-24 sm:text-[11px] ${
                    step.badgeClass
                  } ${isHighlighted ? "scale-110 ring-2 ring-white/30" : ""}`}
                  style={{
                    animation: `${step.counterDirection} ${step.duration} linear infinite`,
                  }}
                >
                  {step.orbitLabel}
                </button>
              </div>
            );
          })}
        </div>

        {/* Active Step Summary Pill */}
        <div className="mx-auto mb-8 max-w-2xl rounded-2xl border border-white/10 bg-[#0c101c]/90 px-5 py-4 text-center backdrop-blur-md">
          <p className="text-xs font-bold tracking-wider text-indigo-300 uppercase">
            Stage {currentStep.number} — {currentStep.title}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {currentStep.summary}
          </p>
        </div>

        {/* Interactive Step Cards */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`glass-card flex flex-col rounded-2xl p-5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-primary-purple/60 bg-primary-purple/[0.08] -translate-y-1"
                    : "hover:-translate-y-0.5"
                }`}
              >
                <span className={`font-display text-xs font-bold tracking-widest ${step.accentText}`}>
                  {step.number}
                </span>
                <span className="mt-2 font-display text-base font-bold text-white">
                  {step.title}
                </span>
                <span className="mt-2 text-xs leading-relaxed text-slate-400">
                  {step.summary}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
