import { useState } from "react";
import {
  Check,
  Copy,
  FileDown,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import HeroImage from "../assets/Images/salmansk.png";

const EMAIL = "salmankhan737400@gmail.com";
const PHONE_DISPLAY = "0311 829 8343";
const PHONE_HREF = "tel:+923118298343";

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:flex lg:min-h-[calc(100vh-1rem)] lg:items-center lg:py-28"
    >
      <div className="hero-grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 h-80 w-80 rounded-full bg-primary-purple/15 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-secondary-blue/12 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:px-10">
        {/* Left Content Column */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-purple/30 bg-primary-purple/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Available for Full-Stack &amp; Frontend Roles</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            I am a{" "}
            <span className="bg-gradient-to-r from-[#9d96ff] via-[#7c74ff] to-secondary-blue bg-clip-text text-transparent">
              Full Stack (MERN)
            </span>{" "}
            Developer
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-base sm:leading-7 lg:mx-0">
            Forward-thinking Software Engineer with a Strong Background in
            Computer Science from Khushal Khan Khattak University. Fluent in
            Full Stack MERN (MongoDB, Express.js, React, Node.js), Next, Nest,
            HTML, CSS, JavaScript, TypeScript, JQuery, Tailwind CSS, Bootstrap,
            Context-APIs, Redux-Toolkit, React-Native. Adept at using
            JavaScript, Java and other programming languages to produce clean
            code. Dedicated to improving skills through hands-on learning and
            development work. Proficient in mobile and desktop development.
          </p>

          {/* Key Highlights Strip */}
          <div className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400 lg:mx-0 lg:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={14} className="text-primary-purple" />
              2+ Years Experience
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-secondary-blue" />
              Islamabad, Pakistan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-purple" />
              13+ Live Web Projects
            </span>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
            <a
              href="/salmanwebdev.pdf"
              download="Salman_Khan_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(124,116,255,0.55)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              <FileDown size={17} />
              Download CV
            </a>

            <div className="inline-flex items-stretch overflow-hidden rounded-xl border border-white/12 bg-white/[0.04]">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex flex-1 items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium text-slate-100 transition hover:bg-white/[0.06]"
              >
                <Mail size={16} className="text-primary-purple shrink-0" />
                <span className="truncate">{EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                aria-label="Copy email address"
                className="inline-flex items-center justify-center border-l border-white/10 px-3 text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
              >
                {copied ? (
                  <Check size={15} className="text-emerald-400" />
                ) : (
                  <Copy size={15} />
                )}
              </button>
            </div>

            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-secondary-blue/50 hover:bg-white/[0.08]"
            >
              <Phone size={16} className="text-secondary-blue" />
              {PHONE_DISPLAY}
            </a>
          </div>

          {copied && (
            <p
              role="status"
              className="mt-2.5 text-xs font-medium text-emerald-400 animate-fade-in"
            >
              Email copied to clipboard!
            </p>
          )}

          {/* Social Links */}
          <div className="mt-7 flex items-center justify-center gap-3 lg:justify-start">
            <span className="text-xs font-medium tracking-wider text-slate-500 uppercase">
              Connect
            </span>
            <span className="h-px w-8 bg-white/10" aria-hidden="true" />
            <a
              href="https://github.com/salmankhanfulldev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-primary-purple/60 hover:bg-slate-800 hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.263.82-.582 0-.287-.01-1.047-.016-2.055-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.42-1.305.762-1.605-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.523.116-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.403c1.02.005 2.045.138 3.003.403 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.241 2.873.118 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.803 5.625-5.475 5.92.431.372.815 1.102.815 2.222 0 1.606-.015 2.902-.015 3.297 0 .322.216.699.825.58C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/salman-khan-2a1849268"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-secondary-blue/60 hover:bg-slate-800 hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.22 8.5h4.56v13H.22v-13zm6.56 0h4.37v1.77h.06c.61-1.16 2.09-2.38 4.3-2.38 4.6 0 5.45 3.02 5.45 6.94v7.67H16.5v-6.8c0-1.62-.03-3.71-2.26-3.71-2.26 0-2.6 1.76-2.6 3.58v6.93H6.78v-13z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative flex w-full max-w-[330px] items-center justify-center sm:max-w-[390px] lg:max-w-[430px]">
            {/* Ambient studio glow */}
            <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-primary-purple/25 via-indigo-500/10 to-secondary-blue/25 blur-3xl" />

            {/* Subtle orbital frame */}
            <div className="relative w-full overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-slate-900/90 via-[#0b1020] to-[#060913] p-4 pb-0 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-purple/60 to-transparent" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full border border-primary-purple/15" />

              <img
                src={HeroImage}
                alt="Salman Khan - Full Stack MERN Developer"
                className="relative z-10 mx-auto h-auto max-h-[370px] w-full object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)] sm:max-h-[430px]"
              />

              {/* Subtle bottom role badge */}
              <div className="relative z-20 -mx-4 flex items-center justify-between border-t border-white/10 bg-[#070a14]/90 px-5 py-3.5 backdrop-blur-md">
                <div>
                  <p className="text-xs font-bold tracking-wider text-white uppercase">
                    Salman Khan
                  </p>
                  <p className="text-[11px] text-slate-400">
                    MERN · Next.js · TypeScript
                  </p>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-emerald-300 uppercase">
                  Open to Work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
