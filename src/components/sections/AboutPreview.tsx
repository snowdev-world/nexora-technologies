
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Target,
  Lightbulb,
  ShieldCheck,
  Zap,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Innovation",
    description: "We embrace new ideas and technologies to create better digital experiences.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Excellence",
    description: "We pay attention to the details and strive for quality in every project.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Purpose",
    description: "We build with intention, focusing on solutions that create real value.",
    icon: Target,
  },
];

export default function AboutPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050914] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[110px] sm:h-[450px] sm:w-[450px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-500/[0.07] blur-[110px] sm:h-[450px] sm:w-[450px]" />

      <div className="relative mx-auto max-w-[1500px]">

        {/* TOP LABEL */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mb-14 flex items-center gap-3 sm:mb-20"
        >
          <span className="h-px w-10 bg-blue-400" />

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300 sm:text-xs">
            About NEXORA
          </span>
        </motion.div>

        {/* MAIN INTRO */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
          >
            <h2 className="text-[clamp(2.8rem,7vw,6.5rem)] font-black leading-[0.98] tracking-[-0.075em]">
              WE ARE
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                NEXORA.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base font-medium leading-8 text-slate-300 sm:text-lg sm:leading-9">
              Building digital experiences. Powering the future.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base sm:leading-9">
              NEXORA TECHNOLOGIES is a digital technology brand focused on
              creating modern websites, thoughtful designs and practical
              digital solutions. We bring creativity and technology together
              to help ideas become meaningful digital experiences.
            </p>

            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl border border-blue-400/30 bg-blue-500/10 px-6 py-4 text-sm font-bold text-white transition hover:border-blue-400/60 hover:bg-blue-500/20"
            >
              Discover Our Story

              <ArrowUpRight
                size={18}
                className="text-blue-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          {/* BRAND VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
            className="relative mx-auto w-full max-w-[520px]"
          >
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] border border-blue-400/15 bg-gradient-to-br from-[#101c35] via-[#080f20] to-[#050914] sm:rounded-[2.5rem]">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(96,165,250,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(96,165,250,0.06)_1px,transparent_1px)] bg-[size:30px_30px] sm:bg-[size:40px_40px]" />

              <div className="absolute h-[70%] w-[70%] rounded-full border border-blue-400/10" />
              <div className="absolute h-[52%] w-[52%] rounded-full border border-blue-400/15" />
              <div className="absolute h-[34%] w-[34%] rounded-full border border-cyan-300/20" />

              <div className="absolute h-48 w-48 rounded-full bg-blue-600/20 blur-[80px] sm:h-64 sm:w-64" />

              <div className="relative z-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-500/10 text-blue-300 sm:mb-6 sm:h-20 sm:w-20">
                  <Zap size={34} />
                </div>

                <h3 className="text-4xl font-black tracking-[-0.08em] sm:text-6xl">
                  NEXORA
                </h3>

                <p className="mt-3 text-[8px] font-bold tracking-[0.35em] text-blue-300 sm:text-[10px]">
                  TECHNOLOGIES
                </p>

                <p className="mt-6 text-[9px] uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
                  Creativity meets technology
                </p>
              </div>

              <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[8px] tracking-widest text-slate-400 backdrop-blur-md sm:left-7 sm:top-7 sm:text-[9px]">
                EST. DIGITAL FUTURE
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[8px] text-slate-400 backdrop-blur-md sm:bottom-7 sm:right-7 sm:text-[9px]">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                BUILT FOR TOMORROW
              </div>
            </div>
          </motion.div>
        </div>

        {/* MISSION STATEMENT */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mt-20 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:mt-28 sm:rounded-3xl sm:p-10 lg:p-14"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.35fr_1fr] md:gap-12">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                <Target size={23} />
              </div>

              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300">
                Our Mission
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                To transform ideas into digital solutions that inspire,
                empower and move businesses forward.
              </h3>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
                We believe technology should do more than look impressive.
                It should solve problems, create opportunities and make
                meaningful progress possible.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CORE VALUES */}
        <div className="mt-20 sm:mt-28">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="mb-10 max-w-2xl sm:mb-14"
          >
            <div className="mb-5 flex items-center gap-3">
              <Sparkles size={17} className="text-blue-400" />

              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300">
                What Drives Us
              </span>
            </div>

            <h3 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              OUR CORE VALUES.
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
              The principles behind every idea, decision and digital
              experience we create.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.number}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 25,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.6,
                    delay: reduceMotion ? 0 : index * 0.1,
                  }}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 sm:rounded-3xl sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition group-hover:scale-110 group-hover:bg-blue-500/20">
                      <Icon size={22} />
                    </div>

                    <span className="text-xs font-bold tracking-widest text-slate-600">
                      / {value.number}
                    </span>
                  </div>

                  <h4 className="mt-8 text-xl font-bold sm:text-2xl">
                    {value.title}
                  </h4>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
