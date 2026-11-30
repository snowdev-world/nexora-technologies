
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Sparkles,
  Code2,
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const projects = [
  {
    number: "01",
    name: "AKOD STITCHES",
    category: "Fashion & E-commerce",
    description:
      "A premium digital experience for a modern tailoring brand, designed to showcase craftsmanship, collections and customer enquiries.",
    image: "/images/projects/akod-stitches-preview.png",
    website: "https://akod-stitches.vercel.app/",
    tags: ["Next.js", "TypeScript", "Framer Motion", "Responsive Design"],
    accent: "from-emerald-500/20 to-transparent",
  },
  {
    number: "02",
    name: "SOYET PROPERTIES",
    category: "Real Estate & Property",
    description:
      "A modern real estate platform built to present property services through a polished interface and professional digital experience.",
    image: "/images/projects/soyet-properties-preview.png",
    website: "https://soyet-properties.vercel.app/",
    tags: ["Next.js", "Supabase", "Tailwind CSS", "Responsive Design"],
    accent: "from-blue-500/20 to-transparent",
  },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050914] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-40 sm:px-8 lg:px-16 lg:pb-28 lg:pt-48">
        <div className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
                Our Selected Work
              </span>
            </div>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-7xl lg:text-[100px]">
              IDEAS INTO
              <span className="block bg-gradient-to-r from-blue-300 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
                REALITY.
              </span>
            </h1>

            <div className="mt-9 flex flex-col justify-between gap-8 border-t border-white/10 pt-7 md:flex-row md:items-end">
              <p className="max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                We build digital experiences that help businesses establish
                their presence, connect with people and move forward.
              </p>

              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Sparkles size={17} className="text-blue-400" />
                <span>Selected projects · 2026</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-5 pb-28 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl space-y-24 lg:space-y-32">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="group"
            >
              <div
                className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* IMAGE */}
                <div className="relative lg:col-span-7">
                  <div
                    className={`pointer-events-none absolute -inset-5 rounded-[35px] bg-gradient-to-br ${project.accent} opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-100`}
                  />

                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1221] shadow-2xl">
                    <div className="flex h-11 items-center justify-between border-b border-white/10 px-4">
                      <div className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                      </div>
                      <span className="text-[10px] tracking-wider text-slate-500">
                        NEXORA PROJECT PREVIEW
                      </span>
                      <Code2 size={15} className="text-slate-500" />
                    </div>

                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`${project.name} website preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
                      />
                    </div>
                  </div>

                  <span className="absolute -left-3 -top-5 text-6xl font-bold tracking-tighter text-white/[0.07] sm:text-8xl">
                    {project.number}
                  </span>
                </div>

                {/* DETAILS */}
                <div className="relative lg:col-span-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                    {project.category}
                  </span>

                  <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                    {project.name}
                  </h2>

                  <p className="mt-6 text-base leading-8 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-10">
                    <Link
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/20"
                    >
                      Explore Live Project
                      <ExternalLink size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-28 sm:px-8 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-blue-400/20 bg-[#0a1428] px-7 py-16 text-center sm:px-12 lg:py-24">
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[100px]" />

          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
              Have a project in mind?
            </span>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              LET&apos;S BUILD SOMETHING
              <span className="block text-blue-400">EXTRAORDINARY.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
              Your next digital idea deserves the right team. Let&apos;s turn
              it into something meaningful.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#050914] transition-all hover:-translate-y-1 hover:bg-blue-100"
            >
              Start a Project
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
