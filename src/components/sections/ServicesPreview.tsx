
"use client";

import Link from "next/link";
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
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive and high-performance websites built to strengthen your digital presence.",
    icon: Globe,
    tags: ["Business Websites", "Web Applications"],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "Intuitive digital interfaces designed around usability, clarity and meaningful user experiences.",
    icon: Layers3,
    tags: ["User Experience", "Interface Design"],
  },
  {
    number: "03",
    title: "Brand Identity",
    description:
      "Distinctive visual identities that help businesses communicate their personality and stand out.",
    icon: PenTool,
    tags: ["Logo Design", "Brand Systems"],
  },
  {
    number: "04",
    title: "Graphic Design",
    description:
      "Creative visual materials that communicate your message with clarity and impact.",
    icon: Palette,
    tags: ["Flyers", "Promotional Graphics"],
  },
  {
    number: "05",
    title: "Digital Solutions",
    description:
      "Practical technology solutions that improve workflows and support business growth.",
    icon: Smartphone,
    tags: ["Digital Tools", "Automation"],
  },
  {
    number: "06",
    title: "Documentation",
    description:
      "Professional typing, formatting, CVs, proposals and academic documentation support.",
    icon: FileText,
    tags: ["Document Formatting", "Professional Writing"],
  },
];

export default function ServicesPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#050914] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px] sm:h-[500px] sm:w-[500px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[120px] sm:h-[450px] sm:w-[450px]" />

      <div className="relative mx-auto max-w-[1500px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-px w-10 bg-blue-400" />

              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300 sm:text-xs">
                What We Do
              </span>
            </div>

            <h2 className="text-[clamp(2.7rem,7vw,6rem)] font-black leading-[1.02] tracking-[-0.07em]">
              SOLUTIONS
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                THAT MATTER.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base sm:leading-9">
              From powerful websites to creative brand experiences,
              we bring together the tools, thinking and technology
              needed to turn your ideas into reality.
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex w-fit items-center gap-3 border-b border-blue-400/40 pb-3 text-sm font-bold text-white transition hover:border-blue-300"
          >
            Explore All Services

            <ArrowUpRight
              size={18}
              className="text-blue-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

        {/* SERVICE GRID */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 35,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.07,
                }}
                className="group relative flex min-h-[290px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.045] to-white/[0.015] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-500/[0.04] sm:min-h-[320px] sm:rounded-3xl sm:p-8"
              >
                {/* HOVER GLOW */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/0 blur-[70px] transition duration-500 group-hover:bg-blue-500/15" />

                <div className="relative flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition duration-300 group-hover:scale-110 group-hover:border-blue-400/40 group-hover:bg-blue-500/20 sm:h-14 sm:w-14">
                    <Icon size={23} />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-slate-600">
                    / {service.number}
                  </span>
                </div>

                <div className="relative mt-8">
                  <h3 className="text-xl font-bold leading-tight sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {service.description}
                  </p>
                </div>

                <div className="relative mt-auto flex flex-wrap gap-2 pt-7">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-[9px] font-medium text-slate-400 sm:text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href="/services"
                  aria-label={`Explore ${service.title}`}
                  className="absolute inset-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 sm:rounded-3xl"
                />
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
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
                Have a project in mind?
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Let's discuss how NEXORA can help bring it to life.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-500 sm:w-fit"
          >
            Let's Talk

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
