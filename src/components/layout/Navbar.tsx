
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#050914]/90 py-3 shadow-2xl shadow-black/20 backdrop-blur-2xl"
            : "border-b border-transparent bg-[#050914]/35 py-5 backdrop-blur-md"
        }`}
      >
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">

          {/* LOGO */}
          <Link
            href="/"
            aria-label="NEXORA Technologies Home"
            className="group relative z-50 flex items-center gap-3"
          >
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-blue-400/20 bg-blue-500/10 transition duration-300 group-hover:border-blue-400/60 group-hover:shadow-lg group-hover:shadow-blue-500/20">
              <Image
                src="/images/nexora-logo.png"
                alt="NEXORA logo"
                width={44}
                height={44}
                priority
                className="h-full w-full object-contain p-1"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-lg font-black tracking-[0.16em] text-white sm:text-xl">
                NEXORA
              </span>

              <span className="text-[8px] font-semibold tracking-[0.28em] text-blue-400 sm:text-[9px]">
                TECHNOLOGIES
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative rounded-full px-5 py-3 text-[13px] font-medium transition-colors duration-300 ${
                    active
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.name}

                  {active ? (
                    <motion.span
                      layoutId="nexora-active-link"
                      className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-cyan-300"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  ) : (
                    <span className="absolute inset-x-4 bottom-1 h-[2px] origin-left scale-x-0 rounded-full bg-blue-400 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* DESKTOP CTA */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="group relative flex items-center gap-3 overflow-hidden rounded-full border border-blue-400/30 bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-blue-500 hover:shadow-blue-500/30"
            >
              <span className="relative z-10">Start a Project</span>

              <ArrowUpRight
                size={17}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />

              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white transition hover:border-blue-400/40 hover:bg-blue-500/10 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.15 }}
              >
                {menuOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#050914] px-6 pb-10 pt-28 lg:hidden"
          >
            {/* BACKGROUND EFFECTS */}
            <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-blue-600/15 blur-[110px]" />
            <div className="pointer-events-none absolute bottom-10 left-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

            <div className="relative flex items-center gap-2 border-b border-white/10 pb-6">
              <Sparkles size={16} className="text-blue-400" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
                Explore NEXORA
              </span>
            </div>

            {/* MOBILE LINKS */}
            <div className="relative mt-8 flex flex-col">
              {navigation.map((item, index) => {
                const active = isActive(item.href);

                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.07,
                      duration: 0.3,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex items-center justify-between border-b border-white/[0.07] py-5 text-2xl font-bold transition-colors ${
                        active
                          ? "text-blue-400"
                          : "text-white hover:text-blue-400"
                      }`}
                    >
                      <span>{item.name}</span>

                      <ArrowUpRight
                        size={21}
                        className="text-slate-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* MOBILE CTA */}
            <div className="relative mt-auto pt-10">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Start a Project
                <ArrowUpRight size={19} />
              </Link>

              <p className="mt-6 text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-600">
                Building Digital Experiences. Powering the Future.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
