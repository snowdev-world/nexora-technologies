
"use client";

import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Rocket,
  HeartHandshake,
  Code2,
  Layers3,
  Zap,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Innovation",
    description:
      "We embrace fresh thinking and modern technology to create solutions that move businesses forward.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Excellence",
    description:
      "We pay attention to the details, pursue quality and aim to deliver work we can confidently stand behind.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Purpose",
    description:
      "Every design and development decision should solve a real problem and create meaningful value.",
    icon: Target,
  },
  {
    number: "04",
    title: "Collaboration",
    description:
      "We believe great outcomes come from listening, understanding and working closely with our clients.",
    icon: HeartHandshake,
  },
];

const capabilities = [
  { label: "Creative Design", icon: Layers3 },
  { label: "Modern Development", icon: Code2 },
  { label: "Forward Thinking", icon: Rocket },
];

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.7 },
    },
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-[#050914] text-white">

        {/* HERO */}
        <section className="relative px-5 pb-28 pt-36 sm:px-8 lg:px-12">
          <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[150px]" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]" />

          <div className="relative mx-auto max-w-7xl">
            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="max-w-5xl"
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                <Sparkles size={14} />
                Get to know us
              </div>

              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                WE ARE
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  NEXORA.
                </span>
                <span className="block text-white/80">
                  BUILT FOR WHAT'S NEXT.
                </span>
              </h1>

              <p className="mt-9 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                NEXORA TECHNOLOGIES is a digital solutions brand driven by
                creativity, technology and a commitment to turning ideas
                into purposeful digital experiences.
              </p>

              <div className="mt-10">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold transition hover:-translate-y-1 hover:bg-blue-500"
                >
                  Explore Our Services
                  <ArrowUpRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </motion.div>

            {/* BRAND STRIP */}
            <div className="mt-24 grid gap-5 border-t border-white/10 pt-9 sm:grid-cols-3">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : index * 0.12,
                    }}
                    className="flex items-center gap-4"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                      <Icon size={21} />
                    </div>

                    <span className="text-sm font-semibold text-slate-300">
                      {item.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="border-t border-white/10 px-5 py-28 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                Who We Are
              </p>

              <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                TECHNOLOGY
                <span className="block text-blue-400">WITH PURPOSE.</span>
              </h2>

              <p className="mt-8 leading-8 text-slate-400">
                We believe technology should do more than look impressive.
                It should solve problems, simplify processes and create
                opportunities.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                That's why NEXORA brings together digital creativity,
                thoughtful design and modern development to help
                individuals and businesses build a stronger presence
                in an increasingly digital world.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                From the first idea to the final experience, our focus
                is on creating work that has meaning, purpose and impact.
              </p>
            </motion.div>

            {/* VISUAL PANEL */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
              className="relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-[2rem] border border-blue-400/15 bg-gradient-to-br from-[#10264b] via-[#0b1730] to-[#080d19] p-8 sm:min-h-[480px]"
            >
              <div className="absolute h-72 w-72 rounded-full border border-blue-400/10" />
              <div className="absolute h-52 w-52 rounded-full border border-cyan-400/15" />
              <div className="absolute h-32 w-32 rounded-full border border-blue-300/20" />

              <div className="absolute h-64 w-64 rounded-full bg-blue-500/15 blur-[80px]" />

              <div className="relative text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-blue-300/30 bg-blue-500/10 shadow-2xl shadow-blue-500/20">
                  <Zap size={43} className="text-cyan-300" />
                </div>

                <h3 className="mt-8 text-4xl font-black tracking-[0.12em]">
                  NEXORA
                </h3>

                <p className="mt-3 text-xs font-medium uppercase tracking-[0.3em] text-blue-300">
                  Technologies
                </p>

                <p className="mt-7 text-sm text-slate-400">
                  Building Digital Experiences.
                  <br />
                  Powering the Future.
                </p>
              </div>

              <div className="absolute left-7 top-8 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-blue-200">
                DIGITAL INNOVATION
              </div>

              <div className="absolute bottom-8 right-7 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-cyan-200">
                FUTURE FOCUSED
              </div>
            </motion.div>
          </div>
        </section>

        {/* MISSION AND VISION */}
        <section className="border-t border-white/10 px-5 py-28 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-2xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                Our Direction
              </p>

              <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
                WHY WE
                <span className="text-blue-400"> EXIST.</span>
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-3xl border border-white/10 bg-white/[0.025] p-8 sm:p-11"
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                  <Target size={27} />
                </div>

                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
                  Our Mission
                </p>

                <h3 className="text-3xl font-bold">
                  Create. Empower. Transform.
                </h3>

                <p className="mt-6 leading-8 text-slate-400">
                  To deliver creative, reliable and accessible digital
                  solutions that empower businesses and individuals
                  to communicate better, operate smarter and achieve
                  their goals.
                </p>
              </motion.div>

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.15 }}
                className="rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-500/10 to-cyan-500/[0.03] p-8 sm:p-11"
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <Eye size={27} />
                </div>

                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  Our Vision
                </p>

                <h3 className="text-3xl font-bold">
                  A Future Without Limits.
                </h3>

                <p className="mt-6 leading-8 text-slate-400">
                  To become a trusted digital technology brand known
                  for innovation, meaningful experiences and solutions
                  that create lasting value.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="border-t border-white/10 px-5 py-28 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-2xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                What Guides Us
              </p>

              <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
                THE NEXORA
                <span className="text-blue-400"> STANDARD.</span>
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Our values shape how we think, create, collaborate
                and deliver.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <motion.article
                    key={value.number}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : index * 0.1,
                    }}
                    className="group rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition duration-500 hover:-translate-y-2 hover:border-blue-400/30 hover:bg-blue-500/[0.04]"
                  >
                    <div className="mb-9 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300 transition group-hover:bg-blue-500 group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      <span className="text-sm font-bold text-slate-600">
                        / {value.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold">
                      {value.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-400">
                      {value.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-5 pb-28 pt-10 sm:px-8 lg:px-12">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-[#102b55] via-[#0b1932] to-[#080d19] p-8 sm:p-14 lg:p-20">
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-blue-300/10" />

            <div className="relative max-w-3xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
                The Future Starts With An Idea
              </p>

              <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
                LET'S BUILD
                <span className="block text-blue-300">
                  SOMETHING GREAT.
                </span>
              </h2>

              <p className="mt-7 max-w-xl leading-8 text-slate-300/75">
                Have an idea, a challenge or a project in mind?
                We would love to hear about it.
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-[#071326] transition hover:-translate-y-1 hover:bg-blue-100"
              >
                Start a Conversation
                <ArrowUpRight size={19} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
