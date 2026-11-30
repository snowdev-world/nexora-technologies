
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  MessageCircle,
  Phone,
  Globe,
  Sparkles,
  MapPin,
  MoveUpRight,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Website Development",
  "UI/UX Design",
  "Brand Identity",
  "Graphic Design",
  "Digital Solutions",
  "Documentation",
];

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030711] text-white">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />

      {/* TOP CTA */}
      <div className="relative border-b border-white/[0.08] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">

          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-300">
              <Sparkles size={13} />
              Have an idea?
            </div>

            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
              LET'S BUILD
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                WHAT'S NEXT.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Have a project in mind? Let's turn your ideas into
              meaningful digital experiences.
            </p>
          </div>

          <Link
            href="/contact"
            className="group flex shrink-0 items-center gap-4 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30"
          >
            Start a Project

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="relative px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="NEXORA Technologies Home"
            >
              <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-blue-400/20 bg-blue-500/10 transition duration-300 group-hover:border-blue-400/60 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                <Image
                  src="/images/nexora-logo.png"
                  alt="NEXORA Technologies logo"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain p-1"
                />
              </div>

              <div>
                <span className="block text-xl font-black tracking-[0.15em]">
                  NEXORA
                </span>

                <span className="text-[9px] font-semibold tracking-[0.3em] text-blue-400">
                  TECHNOLOGIES
                </span>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-slate-400">
              We create, design and deliver digital experiences
              that help ideas grow into impactful solutions.
            </p>

            <p className="mt-5 text-sm font-semibold leading-7 text-blue-300">
              Building Digital Experiences.
              <br />
              Powering the Future.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-300"
              >
                <Globe size={18} />
              </a>

              <a
                href="https://wa.me/2349027216023"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-green-400/40 hover:bg-green-500/10 hover:text-green-400"
              >
                <MessageCircle size={18} />
              </a>

              <a
                href="mailto:nexora.build26@gmail.com"
                aria-label="Email NEXORA"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-cyan-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Explore
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-blue-400"
                  >
                    <span>{item.label}</span>

                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-white">
              What We Do
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-blue-400"
                  >
                    <span>{service}</span>

                    <MoveUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-7 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <a
                href="mailto:nexora.build26@gmail.com"
                className="group flex items-start gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                  <Mail size={17} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500">
                    Email
                  </p>

                  <p className="mt-1 break-all text-sm text-slate-300 transition group-hover:text-blue-400">
                    nexora.build26@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/2349027216023"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-400 transition group-hover:bg-green-500/20">
                  <MessageCircle size={17} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500">
                    WhatsApp
                  </p>

                  <p className="mt-1 text-sm text-slate-300 transition group-hover:text-green-400">
                    +234 902 721 6023
                  </p>
                </div>
              </a>

              <a
                href="tel:+2348057587342"
                className="group flex items-start gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500/20">
                  <Phone size={17} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500">
                    Call Us
                  </p>

                  <p className="mt-1 text-sm text-slate-300 transition group-hover:text-cyan-400">
                    +234 805 758 7342
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <MapPin size={17} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500">
                    Location
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    Lagos, Nigeria
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* LARGE BRAND TEXT */}
      <div className="relative overflow-hidden px-4">
        <div className="pointer-events-none select-none text-center text-[16vw] font-black leading-[0.8] tracking-[-0.09em] text-white/[0.025] sm:text-[17vw]">
          NEXORA
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative border-t border-white/[0.08] px-5 py-7 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-slate-500">
            © {currentYear} NEXORA TECHNOLOGIES. All rights reserved.
          </p>

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            WE CREATE. WE DESIGN. WE DELIVER.
          </p>

          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="group flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-blue-400"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition group-hover:-translate-y-1 group-hover:border-blue-400/40 group-hover:bg-blue-500/10">
              <ArrowUp size={15} />
            </span>
          </a>
        </div>
      </div>

    </footer>
  );
}
