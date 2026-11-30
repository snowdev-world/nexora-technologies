
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Phone,
  Sparkles,
  MoveUpRight,
  Globe,
} from "lucide-react";

const contacts = [
  {
    title: "WhatsApp",
    detail: "Let's discuss your project directly.",
    value: "Chat with NEXORA",
    href: "https://wa.me/2349027216023?text=Hello%20NEXORA%20TECHNOLOGIES%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    icon: MessageCircle,
    external: true,
  },
  {
    title: "Email",
    detail: "Send us your ideas and enquiries.",
    value: "nexora.build26@gmail.com",
    href: "mailto:nexora.build26@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    title: "Phone",
    detail: "Speak with us about your requirements.",
    value: "+234 805 758 7342",
    href: "tel:+2348057587342",
    icon: Phone,
    external: false,
  },
];

export default function ContactPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050914] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px] sm:h-[550px] sm:w-[550px]" />

      <div className="relative mx-auto max-w-[1500px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/[0.07] px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-blue-300 sm:text-[10px]">
              Let's Build Something
            </span>
          </div>

          <h2 className="text-[clamp(2.8rem,8vw,7rem)] font-black leading-[0.98] tracking-[-0.075em]">
            HAVE AN IDEA?
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              LET'S CREATE.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base sm:leading-9">
            Whether you're starting a business, building a brand or
            planning your next digital project, NEXORA is ready to
            help turn your vision into reality.
          </p>
        </motion.div>

        {/* MAIN WHATSAPP CTA */}
        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="relative mt-12 overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#10244a] via-[#0b1730] to-[#080e1b] p-7 sm:mt-16 sm:rounded-3xl sm:p-10 lg:p-14"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px] sm:h-80 sm:w-80" />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <Sparkles size={19} className="text-cyan-300" />

                <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-blue-200 sm:text-[10px]">
                  Your Next Move Starts Here
                </span>
              </div>

              <h3 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                Let's turn your next big idea into something real.
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300/70">
                Tell us what you're planning. We'll take it from there.
              </p>
            </div>

            <a
              href="https://wa.me/2349027216023?text=Hello%20NEXORA%20TECHNOLOGIES%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-5 text-sm font-bold text-white transition hover:bg-blue-500 sm:w-fit"
            >
              Start on WhatsApp

              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </motion.div>

        {/* CONTACT METHODS */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                key={contact.title}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 25,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 sm:rounded-3xl sm:p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition group-hover:scale-110 group-hover:bg-blue-500/20 sm:h-14 sm:w-14">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold sm:text-base">
                    {contact.title}
                  </h4>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {contact.detail}
                  </p>

                  <p className="mt-3 break-all text-xs font-semibold text-blue-300 sm:text-sm">
                    {contact.value}
                  </p>
                </div>

                <MoveUpRight
                  size={17}
                  className="shrink-0 text-slate-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300"
                />
              </motion.a>
            );
          })}
        </div>

        {/* FINAL BRAND LINE */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mt-20 border-t border-white/10 pt-8 text-center sm:mt-24"
        >
          <div className="flex flex-wrap items-center justify-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-[10px]">
            <Globe size={14} className="text-blue-400" />
            Building Digital Experiences.
            <span className="hidden text-blue-400 sm:inline">/</span>
            Powering the Future.
          </div>

          <Link
            href="/work"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-blue-300"
          >
            Explore Our Work

            <ArrowUpRight
              size={17}
              className="text-blue-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
