import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ehsan Ullah",
    initials: "EU",
    role: "Full-Stack Developer (Former Colleague at Saglinks)",
    text: "I had the pleasure of being Salman's senior on the development team at Saglinks. He is a fantastic Associative MERN Stack Developer with a deep understanding of how to build scalable applications from the ground up. Because of his background as a frontend specialist, he brings a great level of polish to the user interfaces he builds with React, while perfectly handling the backend logic with Node and Express. Salman is hardworking, collaborative, and would be a valuable addition to any tech team.",
  },
  {
    name: "Muhammad Haris",
    initials: "MH",
    role: "Frontend Developer React-Native (Codify Pvt Ltd)",
    text: "Very hard working and quick learner. Salman consistently delivered quality work during his internship and showed great potential",
  },
  {
    name: "Muhammad Shahzaib",
    initials: "MS",
    role: "Frontend Developer (Aman Integrated Solutions Pvt Ltd)",
    text: "Salman is an absolute asset to any development team. His exceptional frontend skills and dedication were key factors in helping us scale our e-commerce platform smoothly and efficiently.",
  },
];

const Reviews = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setActive((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goNext = () => {
    setActive((prev) => (prev + 1) % reviews.length);
  };

  const current = reviews[active];

  return (
    <section
      id="reviews"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex rounded-full border border-primary-purple/25 bg-primary-purple/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.28em] text-indigo-300 uppercase">
          Testimonials
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Customer Voices
        </h2>

        <div
          className="glass-card relative mt-12 rounded-3xl p-6 sm:p-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary-purple/25 bg-primary-purple/10 text-primary-purple">
            <Quote size={20} aria-hidden="true" />
          </div>

          <blockquote
            key={current.name}
            className="mt-6 text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-8 animate-fade-in"
          >
            &ldquo;{current.text}&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-col items-center justify-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-purple/35 bg-gradient-to-br from-primary-purple/25 to-secondary-blue/20 font-display text-xs font-bold text-indigo-200">
              {current.initials}
            </div>
            <h3 className="mt-1 font-display text-base font-bold text-white">
              {current.name}
            </h3>
            <p className="text-xs text-slate-400 sm:text-sm">{current.role}</p>
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center gap-2">
              {reviews.map((review, index) => {
                const isSelected = active === index;
                return (
                  <button
                    key={review.name}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show testimonial from ${review.name}`}
                    aria-pressed={isSelected}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isSelected
                        ? "w-7 bg-gradient-to-r from-primary-purple to-secondary-blue"
                        : "w-2.5 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
