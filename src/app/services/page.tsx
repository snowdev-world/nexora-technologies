
"use client";

import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Palette,
  PenTool,
  FileText,
  Layers3,
  Smartphone,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "We build modern, responsive and high-performance websites that help businesses establish credibility, attract customers and grow online.",
    icon: Globe,
    color: "from-blue-500 to-cyan-400",
    capabilities: [
      "Business and corporate websites",
      "Portfolio and personal websites",
      "E-commerce experiences",
      "Web applications",
      "Website maintenance",
    ],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "We create thoughtful digital interfaces that combine visual excellence, intuitive navigation and meaningful user experiences.",
    icon: Palette,
    color: "from-violet-500 to-blue-400",
    capabilities: [
      "Website interface design",
      "Mobile app interfaces",
      "Wireframes and prototypes",
      "User experience planning",
      "Design systems",
    ],
  },
  {
    number: "03",
    title: "Brand Identity",
    description:
      "We help businesses develop distinctive identities that communicate their personality, build recognition and create lasting impressions.",
    icon: PenTool,
    color: "from-cyan-400 to-teal-400",
    capabilities: [
      "Logo design",
      "Brand colour systems",
      "Typography selection",
      "Brand guidelines",
      "Visual identity assets",
    ],
  },
  {
    number: "04",
    title: "Graphic Design",
    description:
      "We transform messages into compelling visual communication designed to capture attention and make brands stand out.",
    icon: Layers3,
    color: "from-orange-400 to-pink-500",
    capabilities: [
      "Promotional flyers",
      "Social media graphics",
      "Business profiles",
      "Marketing materials",
      "Digital advertisements",
    ],
  },
  {
    number: "05",
    title: "Digital Solutions",
    description:
      "We use technology and creative problem-solving to develop practical digital solutions for everyday business needs.",
    icon: Smartphone,
    color: "from-emerald-400 to-cyan-400",
    capabilities: [
      "Business automation concepts",
      "Digital business tools",
      "Web-based solutions",
      "Online business presence",
      "Technical consultation",
    ],
  },
  {
    number: "06",
    title: "Documentation & Academic Support",
    description:
      "We help individuals and students prepare clear, professionally structured digital documents and presentations.",
    icon: FileText,
    color: "from-yellow-400 to-orange-400",
    capabilities: [
      "Typing and formatting",
      "CV and résumé design",
      "Proposals and reports",
      "Presentations",
      "Academic document formatting",
    ],
  },
];

export default function ServicesPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-[#050914] text-white">

        {/* HERO */}
        <section className="relative px-5 pb-24 pt-36 sm:px-8 lg:px-12 lg:pb-32">
          <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[150px]" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]" />

          <div className="relative mx-auto max-w-7xl">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
              className="max-w-4xl"
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                <Sparkles size={14} />
                What We Do
              </div>

              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                DIGITAL
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  POSSIBILITIES.
                </span>
                <span className="block text-white/80">REAL SOLUTIONS.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                From powerful websites to memorable brand identities, we
                combine creativity, technology and strategy to help ideas
                become meaningful digital experiences.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold transition hover:-translate-y-1 hover:bg-blue-500"
                >
                  Discuss Your Project
                  <ArrowUpRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 font-semibold text-slate-300 transition hover:border-blue-400/50 hover:text-white"
                >
                  Explore Our Work
                </Link>
              </div>
            </motion.div>

            <div className="mt-20 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              {[
                "Creative Thinking",
                "Modern Technology",
                "Purposeful Solutions",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-blue-400">
                    0{index + 1}
                  </span>
                  <span className="text-xs text-slate-400 sm:text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="relative border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-2xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                Our Capabilities
              </p>

              <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
                WHAT WE
                <span className="text-blue-400"> BRING TO LIFE.</span>
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Explore our services and discover how we can help you
                create, improve and grow your digital presence.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.article
                    key={service.number}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, y: 35 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.6,
                      delay: shouldReduceMotion ? 0 : index * 0.08,
                    }}
                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition duration-500 hover:-translate-y-2 hover:border-blue-400/30 hover:bg-white/[0.045] sm:p-9"
                  >
                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/0 blur-3xl transition duration-500 group-hover:bg-blue-500/10" />

                    <div className="relative">
                      <div className="mb-9 flex items-center justify-between">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-lg`}
                        >
                          <Icon size={25} />
                        </div>

                        <span className="text-sm font-semibold tracking-widest text-slate-600">
                          / {service.number}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold tracking-tight">
                        {service.title}
                      </h3>

                      <p className="mt-4 min-h-24 text-sm leading-7 text-slate-400">
                        {service.description}
                      </p>

                      <div className="my-7 h-px bg-white/10" />

                      <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
                        What We Offer
                      </p>

                      <ul className="space-y-3">
                        {service.capabilities.map((capability) => (
                          <li
                            key={capability}
                            className="flex items-start gap-3 text-sm text-slate-400"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-blue-400"
                            />
                            {capability}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/contact"
                        className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-blue-300"
                      >
                        Enquire about this service
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="px-5 pb-28 pt-10 sm:px-8 lg:px-12">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-[#102b55] via-[#0b1932] to-[#080d19] p-8 sm:p-14 lg:p-20">
            <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-blue-300/10" />

            <div className="relative max-w-3xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
                Have Something In Mind?
              </p>

              <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
                LET'S CREATE
                <span className="block text-blue-300">WHAT'S NEXT.</span>
              </h2>

              <p className="mt-7 max-w-xl leading-8 text-slate-300/75">
                Every great project starts with an idea. Tell us yours
                and let's explore what we can build together.
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-[#071326] transition hover:-translate-y-1 hover:bg-blue-100"
              >
                Start a Project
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
