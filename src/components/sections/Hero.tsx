
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Code2,
  Palette,
} from "lucide-react";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
      },
    },
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#050914] px-5 pb-20 pt-32 text-white sm:px-8 lg:px-12">

      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-12">

        {/* LEFT CONTENT */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={reveal}
          className="relative z-20"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2">
            <Sparkles size={15} className="text-cyan-300" />

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
              Building the digital future
            </span>
          </div>

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
            NEXORA TECHNOLOGIES
          </p>

          <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl md:text-7xl xl:text-[82px]">
            WE BUILD

            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              DIGITAL
            </span>

            <span className="block">EXPERIENCES.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            We transform bold ideas into powerful digital experiences through
            modern websites, creative design and innovative technology.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white transition duration-300 hover:bg-blue-500 hover:shadow-[0_0_35px_rgba(37,99,235,0.4)]"
            >
              Start a Project

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-8 py-4 text-sm font-semibold text-white transition hover:border-blue-400/60 hover:bg-white/5"
            >
              Explore Our Work
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* BRAND HIGHLIGHTS */}
          <div className="mt-14 flex flex-wrap gap-7 border-t border-white/10 pt-7">
            <div>
              <p className="text-2xl font-black text-white">Creative</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">
                Thinking
              </p>
            </div>

            <div>
              <p className="text-2xl font-black text-white">Modern</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">
                Technology
              </p>
            </div>

            <div>
              <p className="text-2xl font-black text-white">Powerful</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">
                Experiences
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{
            opacity: 0,
            scale: shouldReduceMotion ? 1 : 0.94,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1,
            delay: 0.15,
          }}
          className="relative mx-auto w-full max-w-[650px]"
        >
          {/* Blue ambient glow */}
          <div className="absolute -inset-6 rounded-[35px] bg-blue-600/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[28px] border border-blue-300/20 bg-[#0a1428] p-2 shadow-2xl shadow-blue-950/40">

            {/* IMAGE CONTAINER */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-[21px] bg-[#081225]">

              <Image
                src="/images/nexora-hero-clean.png"
                alt="Futuristic digital workspace representing NEXORA TECHNOLOGIES"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-1000 hover:scale-105"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-[#050914]/10 to-[#050914]/10" />

              <div className="absolute inset-0 bg-gradient-to-r from-blue-950/15 to-transparent" />

              {/* Top indicator */}
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                  Innovation in motion
                </span>
              </div>

              {/* Image caption */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                  WE CREATE. WE DESIGN. WE DELIVER.
                </p>

                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl">
                  BUILDING WHAT'S NEXT.
                </h2>
              </div>
            </div>
          </div>

          {/* FLOATING DEVELOPMENT CARD */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, -10, 0] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-5 top-1/4 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1425]/95 p-4 shadow-xl backdrop-blur-xl sm:flex"
          >
            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-300">
              <Code2 size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Development
              </p>

              <p className="text-xs text-slate-500">
                Modern websites
              </p>
            </div>
          </motion.div>

          {/* FLOATING DESIGN CARD */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, 10, 0] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute -right-4 bottom-1/4 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1425]/95 p-4 shadow-xl backdrop-blur-xl sm:flex"
          >
            <div className="rounded-xl bg-cyan-500/15 p-3 text-cyan-300">
              <Palette size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Creative Design
              </p>

              <p className="text-xs text-slate-500">
                Digital identity
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <a
        href="#next-section"
        aria-label="Scroll to next section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition hover:text-cyan-300 md:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
          Discover
        </span>

        <ArrowDown size={17} />
      </a>
    </section>
  );
}
