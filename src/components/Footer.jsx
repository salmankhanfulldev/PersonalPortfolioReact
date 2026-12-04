import { useState } from "react";
import { ArrowUp, Check, Copy, Mail, Phone, Send } from "lucide-react";

const EMAIL = "salmankhan737400@gmail.com";
const PHONE_HREF = "tel:+923118298343";
const PHONE_LABEL = "+92 311 8298343";

const Footer = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formNotice, setFormNotice] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleInquirySubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) {
      setFormNotice("Please enter your name and project details.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${senderEmail.trim() || "Not provided"}\n\nMessage:\n${trimmedMessage}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setFormNotice("Opening your email app with the drafted message.");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#04060c] text-slate-200"
    >
      <div className="pointer-events-none absolute right-0 top-0 -z-10 h-80 w-80 rounded-full bg-primary-purple/12 blur-[110px]" />
      <div className="pointer-events-none absolute left-0 top-24 -z-10 h-64 w-64 rounded-full bg-secondary-blue/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          {/* Left CTA & Direct Contacts */}
          <div className="space-y-5">
            <span className="inline-flex rounded-full border border-primary-purple/25 bg-primary-purple/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.28em] text-indigo-300 uppercase">
              Let&apos;s build together
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
              Transforming ideas into reality.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Smooth motion, polished layouts, and vibrant interactions designed
              to keep your audience engaged. Reach out directly by email, phone,
              or the quick inquiry form.
            </p>

            {/* Direct Contact Cards */}
            <div className="grid max-w-xl grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0b0f1b] p-4">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex min-w-0 items-center gap-3 text-slate-200 no-underline hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-purple/15 text-primary-purple">
                    <Mail size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      Email Us
                    </span>
                    <span className="block truncate text-xs font-semibold text-white">
                      {EMAIL}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
                >
                  {copiedEmail ? (
                    <Check size={14} className="text-emerald-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b0f1b] p-4 text-slate-200 no-underline transition hover:border-secondary-blue/40 hover:bg-[#0f1526] hover:text-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary-blue/15 text-secondary-blue">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Contact Us
                  </span>
                  <span className="block text-xs font-semibold text-white">
                    {PHONE_LABEL}
                  </span>
                </span>
              </a>
            </div>

            {copiedEmail && (
              <p role="status" className="text-xs font-medium text-emerald-400">
                Copied {EMAIL} to clipboard!
              </p>
            )}
          </div>

          {/* Right Quick Inquiry Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.25em] text-indigo-300 uppercase">
                  Reach out
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  Send a Quick Message
                </h3>
              </div>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary-purple to-secondary-blue px-4 py-2 text-xs font-semibold text-white shadow-md shadow-primary-purple/25 transition hover:brightness-110"
              >
                Email Us
              </a>
            </div>

            <form onSubmit={handleInquirySubmit} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-primary-purple/60 focus:bg-white/[0.06]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-primary-purple/60 focus:bg-white/[0.06]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, timeline, or role..."
                  required
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-primary-purple/60 focus:bg-white/[0.06]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-purple/25 transition duration-200 hover:brightness-110"
              >
                <Send size={15} />
                Compose Email
              </button>

              {formNotice && (
                <p role="status" className="text-xs text-slate-300">
                  {formNotice}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Navigation Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>©2026 Copyright Designed &amp; Developed By SALMAN KHAN</p>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#home" className="transition hover:text-white">
              Home
            </a>
            <a href="#services" className="transition hover:text-white">
              Services
            </a>
            <a href="#technologies" className="transition hover:text-white">
              Technologies
            </a>
            <a href="#domains" className="transition hover:text-white">
              Domains
            </a>
            <a href="#process" className="transition hover:text-white">
              Process
            </a>
            <a href="#reviews" className="transition hover:text-white">
              Reviews
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              Top <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
