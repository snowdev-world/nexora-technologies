
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MessageSquareText,
  Lightbulb,
  Code2,
  Rocket,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understanding your vision",
    description:
      "We start by understanding your goals, audience, challenges and the results you want to achieve.",
    icon: MessageSquareText,
    color: "from-blue-500 to-cyan-400",
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Creating the direction",
    description:
      "We develop the creative direction, structure and visual experience that bring your idea into focus.",
    icon: Lightbulb,
    color: "from-cyan-400 to-blue-400",
  },
  {
    number: "03",
    title: "Develop",
    subtitle: "Building the solution",
    description:
      "We turn the approved direction into a functional, responsive and carefully crafted digital product.",
    icon: Code2,
    color: "from-blue-400 to-indigo-400",
  },
  {
    number: "04",
    title: "Deliver",
    subtitle: "Launching with confidence",
    description:
      "We review, refine and prepare your project for launch, helping you take the next step forward.",
    icon: Rocket,
    color: "from-indigo-400 to-cyan-300",
  },
];

export default function ProcessPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#080e1b] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px] sm:h-[500px] sm:w-[500px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/[0.06] blur-[120px] sm:h-[450px] sm:w-[450px]" />

      <div className="relative mx-auto max-w-[1500px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mb-14 max-w-3xl sm:mb-20"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-blue-400" />

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300 sm:text-xs">
              How We Work
            </span>
          </div>

          <h2 className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-[0.98] tracking-[-0.07em]">
            FROM IDEA
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              TO IMPACT.
            </span>
          </h2>

          <p className="mt-7 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base sm:leading-9">
            Great results come from a thoughtful process. We keep every
            project structured, collaborative and focused on your goals.
          </p>
        </motion.div>

        {/* PROCESS GRID */}
        <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">

          {/* DESKTOP CONNECTOR */}
          <div className="pointer-events-none absolute left-[10%] right-[10%] top-[35px] hidden h-px bg-gradient-to-r from-blue-500/10 via-blue-400/50 to-cyan-400/10 xl:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 30,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 sm:rounded-3xl sm:p-8"
              >
                {/* STEP ICON */}
                <div className="relative z-10 flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-gradient-to-br ${step.color} bg-clip-padding text-blue-200 shadow-[0_0_30px_rgba(59,130,246,0.08)] transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.2)] sm:h-16 sm:w-16`}
                  >
                    <Icon size={25} />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-slate-600">
                    STEP / {step.number}
                  </span>
                </div>

                <div className="mt-9">
                  <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs font-semibold text-blue-300 sm:text-sm">
                    {step.subtitle}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-slate-600">
                    NEXORA PROCESS
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-500 transition group-hover:border-blue-400/40 group-hover:text-blue-300">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* PROCESS BOTTOM */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mt-12 flex flex-col gap-6 rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-600/10 via-blue-500/[0.04] to-transparent p-6 sm:mt-16 sm:rounded-3xl sm:p-9 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
              <Sparkles size={21} />
            </div>

            <div>
              <h3 className="text-lg font-bold sm:text-xl">
                Your idea deserves a great execution.
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Let's take the first step and build something meaningful.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-500 sm:w-fit"
          >
            Start a Conversation

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
