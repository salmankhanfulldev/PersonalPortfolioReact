import {
  Code2,
  Globe,
  Layers,
  Server,
  ShoppingBag,
  Wrench,
} from "lucide-react";

const services = [
  {
    title: "Frontend Development",
    desc: "We create modern, responsive, and visually engaging user interfaces using React.js, Next.js, and Tailwind CSS. Our focus is on delivering seamless user experiences, fast performance, and pixel-perfect designs that work flawlessly across all devices and screen sizes.",
    icon: Code2,
    tag: "React · Next.js · Tailwind",
  },
  {
    title: "MERN Stack Development",
    desc: "We build scalable full-stack web applications using MongoDB, Express.js, React.js, and Node.js. From frontend interfaces to backend architecture and database management, we deliver secure, high-performance solutions tailored to business requirements.",
    icon: Layers,
    tag: "MongoDB · Express · Node",
  },
  {
    title: "WordPress Development",
    desc: "We develop professional WordPress websites with custom themes, plugin integrations, and advanced functionality. Our solutions are optimized for performance, security, SEO, and easy content management to support long-term business growth.",
    icon: Globe,
    tag: "Custom Themes · SEO",
  },
  {
    title: "E-Commerce Development",
    desc: "We design and develop powerful e-commerce platforms that provide secure shopping experiences and streamlined business operations. Our solutions include product management, payment gateway integration, user authentication, and mobile-friendly designs.",
    icon: ShoppingBag,
    tag: "Cart · Checkout · Payments",
  },
  {
    title: "REST API Development",
    desc: "We create secure, scalable, and well-documented REST APIs that enable seamless communication between applications and services. Our APIs are designed for reliability, performance, and easy integration with web, mobile, and third-party platforms.",
    icon: Server,
    tag: "JWT Auth · Scalable APIs",
  },
  {
    title: "Website Maintenance & Support",
    desc: "We provide ongoing website maintenance, performance optimization, security updates, and technical support. Our proactive approach ensures your website remains secure, up-to-date, and fully operational while minimizing downtime and technical issues.",
    icon: Wrench,
    tag: "Performance · Security",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-purple/25 bg-primary-purple/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.28em] text-indigo-300 uppercase">
            Capabilities
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Built with cutting-edge technologies to deliver exceptional
            performance, security, and scalability.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-7 text-left transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary-purple/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary-purple/25 bg-primary-purple/10 text-primary-purple transition-all duration-300 group-hover:border-primary-purple/50 group-hover:bg-primary-purple group-hover:text-white group-hover:shadow-[0_8px_24px_-6px_rgba(124,116,255,0.65)]">
                    <Icon size={22} />
                  </div>
                  <span className="font-display text-xs font-bold tracking-widest text-slate-500 transition-colors group-hover:text-indigo-300">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-indigo-200 sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <span className="text-[11px] font-semibold tracking-wider text-secondary-blue/90 uppercase">
                    {item.tag}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
