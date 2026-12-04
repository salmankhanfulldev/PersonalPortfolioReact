import { useEffect, useState } from "react";
import { ArrowUpRight, FileDown, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Technologies", href: "#technologies", id: "technologies" },
  { label: "Projects", href: "#domains", id: "domains" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Reviews", href: "#reviews", id: "reviews" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#05070e]/90 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          : "border-b border-white/5 bg-[#05070e]/70 backdrop-blur-md"
      }`}
    >
      <nav
        className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="group inline-flex items-center gap-3 text-white no-underline"
        >
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-xl border border-primary-purple/40 bg-gradient-to-br from-primary-purple/25 to-secondary-blue/15 text-xs font-extrabold tracking-wider text-indigo-200 shadow-inner transition duration-300 group-hover:border-primary-purple/75 group-hover:scale-105"
          >
            SK
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-white sm:text-[15px]">
              SALMAN KHAN
            </span>
            <span className="mt-1 hidden text-[10px] font-medium tracking-[0.18em] text-slate-400 uppercase sm:block">
              MERN Stack Developer
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-white/[0.07] text-white"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-primary-purple to-secondary-blue" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="/salmanwebdev.pdf"
            download="Salman_Khan_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            <FileDown size={14} className="text-secondary-blue" />
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary-purple to-secondary-blue px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-[0_8px_25px_-6px_rgba(124,116,255,0.55)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
          >
            Let&apos;s Talk
            <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08] lg:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#070a14]/98 px-4 pb-6 pt-4 shadow-2xl backdrop-blur-2xl lg:hidden animate-fade-in"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-primary-purple/15 text-white border border-primary-purple/30"
                      : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-secondary-blue" />
                  )}
                </a>
              );
            })}

            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
              <a
                href="/salmanwebdev.pdf"
                download="Salman_Khan_Resume.pdf"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-slate-100 transition hover:bg-white/[0.08]"
              >
                <FileDown size={15} className="text-secondary-blue" />
                Download CV
              </a>
              <a
                href="#contact"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-primary-purple/25"
              >
                Let&apos;s Talk
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
