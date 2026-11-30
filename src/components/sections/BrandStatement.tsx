
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function BrandStatement() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.7 },
    },
  };

  return (
    <section
      id="next-section"
      className="relative overflow-hidden bg-[#070d1a] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px] sm:h-[500px] sm:w-[500px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-cyan-500/[0.07] blur-[110px] sm:h-[450px] sm:w-[450px]" />

      <div className="relative mx-auto max-w-[1500px]">

        {/* TOP LABEL */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 flex items-center gap-3 sm:mb-16"
        >
          <span className="h-px w-10 bg-blue-400 sm:w-16" />

          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300 sm:text-xs sm:tracking-[0.3em]">
            The NEXORA Perspective
          </span>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid items-start gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2 className="max-w-5xl text-[clamp(2.5rem,8vw,6.5rem)] font-black leading-[1.02] tracking-[-0.07em]">
              WE TURN
              <span className="block text-white">IDEAS INTO</span>
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                IMPACT.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-sm leading-8 text-slate-400 sm:mt-10 sm:text-base sm:leading-9 lg:text-lg">
              At NEXORA TECHNOLOGIES, we believe technology should
              do more than look impressive. It should solve problems,
              create opportunities and move businesses forward.
            </p>

            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-3 border-b border-blue-400/40 pb-3 text-sm font-bold text-white transition hover:border-blue-300 sm:mt-10"
            >
              Discover Our Story

              <ArrowUpRight
                size={18}
                className="text-blue-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[1.75rem] border border-blue-400/15 bg-gradient-to-br from-[#101e37] via-[#0b1426] to-[#080d19] p-6 sm:rounded-[2rem] sm:p-9 lg:p-10">

              {/* DECORATIVE GLOW */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/15 blur-[80px]" />

              <div className="relative">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300 sm:h-14 sm:w-14">
                  <Sparkles size={25} />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300">
                  Our Philosophy
                </p>

                <h3 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
                  Beyond Digital.
                  <span className="block text-slate-400">
                    Beyond Ordinary.
                  </span>
                </h3>

                <p className="mt-5 text-sm leading-8 text-slate-400">
                  We combine creative thinking, modern technology and
                  purposeful execution to build solutions that make
                  a meaningful difference.
                </p>

                <div className="mt-9 border-t border-white/10 pt-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                      <Target size={21} />
                    </div>

                    <div>
                      <p className="font-bold">Purpose-driven</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Solutions built around real needs.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300">
                      <Zap size={21} />
                    </div>

                    <div>
                      <p className="font-bold">Future-focused</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Technology designed for what's next.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SIGNATURE */}
            <div className="mt-7 flex flex-col gap-2 border-l-2 border-blue-500 pl-5 sm:mt-9">
              <p className="text-xs font-black tracking-[0.2em] text-white">
                NEXORA TECHNOLOGIES
              </p>

              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                WE CREATE. WE DESIGN. WE DELIVER.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
