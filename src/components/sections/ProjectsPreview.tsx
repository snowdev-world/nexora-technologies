
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Sparkles,
  Code2,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "AKOD STITCHES",
    category: "Fashion & Tailoring",
    description:
      "A premium digital experience created for a tailoring brand, combining visual storytelling, elegant presentation and direct customer enquiries.",
    year: "2026",
    url: "https://akod-stitches.vercel.app/",
    image: "/images/projects/akod-stitches-preview.png",
    imageAlt: "AKOD STITCHES website homepage",
    services: [
      "Web Development",
      "Brand Presentation",
      "Responsive Design",
    ],
  },
  {
    number: "02",
    name: "SOYET PROPERTIES",
    category: "Real Estate",
    description:
      "A modern property website designed to give a real-estate business a professional online presence and make property discovery easier.",
    year: "2026",
    url: "https://soyet-properties.vercel.app/",
    image: "/images/projects/soyet-properties-preview.png",
    imageAlt: "SOYET PROPERTIES website homepage",
    services: [
      "Web Development",
      "Business Website",
      "Responsive Design",
    ],
  },
];

export default function ProjectsPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#080e1b] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-blue-600/[0.07] blur-[130px] sm:h-[600px] sm:w-[600px]" />

      <div className="relative mx-auto max-w-[1500px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mb-14 flex flex-col gap-7 lg:mb-20 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-px w-10 bg-blue-400" />

              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300 sm:text-xs">
                Selected Projects
              </span>
            </div>

            <h2 className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-[0.98] tracking-[-0.07em]">
              IDEAS INTO
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                REALITY.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base sm:leading-9">
              Every project is an opportunity to create something
              meaningful. Explore some of the digital experiences
              we've brought to life.
            </p>
          </div>

          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-3 border-b border-blue-400/40 pb-3 text-sm font-bold transition hover:border-blue-300"
          >
            View All Projects

            <ArrowUpRight
              size={18}
              className="text-blue-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

        {/* PROJECT CARDS */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 35,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                delay: reduceMotion ? 0 : index * 0.12,
              }}
              className="group min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] transition duration-500 hover:border-blue-400/30 sm:rounded-3xl"
            >

              {/* REAL WEBSITE SCREENSHOT */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#101a2a]">

                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/60 via-transparent to-black/10" />

                {/* Project number */}
                <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[9px] font-bold tracking-widest text-white backdrop-blur-md sm:left-6 sm:top-6">
                  PROJECT {project.number}
                </div>

                {/* Live indicator */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-[9px] font-bold tracking-widest text-white backdrop-blur-md sm:bottom-6 sm:right-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  LIVE WEBSITE
                </div>

              </div>

              {/* PROJECT DETAILS */}
              <div className="p-6 sm:p-8 lg:p-9">

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-300 sm:text-[10px]">
                    {project.category}
                  </span>

                  <span className="text-xs text-slate-500">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-black tracking-tight sm:text-3xl">
                  {project.name}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* SERVICES */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-white/10 px-3 py-2 text-[9px] text-slate-400 sm:text-[10px]"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                {/* ACTIONS */}
                <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-3 text-sm font-bold text-white transition hover:text-blue-300"
                  >
                    Visit Live Website

                    <ExternalLink
                      size={16}
                      className="text-blue-400 transition-transform group-hover/link:translate-x-1"
                    />
                  </a>

                  <span className="inline-flex items-center gap-2 text-[9px] font-bold tracking-widest text-slate-500">
                    <Code2 size={14} className="text-blue-400" />
                    BUILT BY NEXORA
                  </span>

                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <Sparkles size={18} className="text-blue-400" />

            <p className="text-sm text-slate-400">
              Every great digital experience starts with an idea.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-sm font-bold text-blue-300 transition hover:text-white"
          >
            Start Your Project

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
