
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Phone,
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";

const services = [
  "Website Development",
  "UI/UX Design",
  "Brand Identity",
  "Graphic Design",
  "Digital Solutions",
  "Documentation & Academic Support",
  "Other",
];

const budgets = [
  "Below ₦50,000",
  "₦50,000 – ₦100,000",
  "₦100,000 – ₦200,000",
  "₦200,000 – ₦500,000",
  "Above ₦500,000",
  "Not sure yet",
];

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const enquiry = [
      "Hello NEXORA TECHNOLOGIES!",
      "",
      "I would like to make a project enquiry.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${selectedService}`,
      `Budget: ${budget || "Not specified"}`,
      "",
      "Project Details:",
      message,
    ].join("\n");

    const whatsappUrl = `https://wa.me/2349027216023?text=${encodeURIComponent(enquiry)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const reveal = {
    hidden: { opacity: 0, y: 30 },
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
        <section className="relative px-5 pb-20 pt-36 sm:px-8 lg:px-12">
          <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[150px]" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]" />

          <div className="relative mx-auto max-w-7xl">
            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="max-w-4xl"
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                <Sparkles size={14} />
                Let's Talk Business
              </div>

              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                LET'S START
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  SOMETHING.
                </span>
                <span className="block text-white/80">GREAT TOGETHER.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Every meaningful digital experience begins with a
                conversation. Tell us about your idea, your business
                or the challenge you want to solve.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            {/* LEFT INFORMATION */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div>
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                  Contact Information
                </p>

                <h2 className="text-3xl font-bold sm:text-4xl">
                  WE'RE READY
                  <span className="block text-blue-400">TO LISTEN.</span>
                </h2>

                <p className="mt-6 leading-8 text-slate-400">
                  Whether you have a detailed project brief or just
                  an early idea, reach out. Let's explore what's possible.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="https://wa.me/2349027216023"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-green-400/30 hover:bg-green-400/[0.05]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
                    <MessageCircle size={22} />
                  </div>

                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      WhatsApp
                    </p>
                    <p className="mt-1 font-semibold">
                      Start a conversation
                    </p>
                  </div>

                  <ArrowUpRight size={19} className="text-slate-500 transition group-hover:text-green-400" />
                </a>

                <a
                  href="mailto:nexora.build26@gmail.com"
                  className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-blue-400/30 hover:bg-blue-400/[0.05]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Mail size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Email
                    </p>
                    <p className="mt-1 break-all font-semibold">
                      nexora.build26@gmail.com
                    </p>
                  </div>

                  <ArrowUpRight size={19} className="text-slate-500 transition group-hover:text-blue-400" />
                </a>

                <a
                  href="tel:+2348057587342"
                  className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.05]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Phone size={22} />
                  </div>

                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Phone
                    </p>
                    <p className="mt-1 font-semibold">
                      +234 805 758 7342
                    </p>
                  </div>

                  <ArrowUpRight size={19} className="text-slate-500 transition group-hover:text-cyan-400" />
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  <Clock size={20} className="text-blue-400" />
                  <p className="mt-4 text-sm font-semibold">Response</p>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    We'll get back to you as soon as possible.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  <MapPin size={20} className="text-cyan-400" />
                  <p className="mt-4 text-sm font-semibold">Location</p>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Lagos, Nigeria · Digital services worldwide
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ENQUIRY FORM */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#101d35] via-[#0b1427] to-[#080d19] p-6 shadow-2xl shadow-blue-950/20 sm:p-10"
            >
              <div className="mb-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                  Project Enquiry
                </p>

                <h2 className="mt-3 text-3xl font-bold">
                  Tell Us About Your Project.
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Complete the details below. Your enquiry will open
                  in WhatsApp, ready for you to send.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                    Your Name *
                  </label>

                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-white/10 bg-[#050914]/70 px-5 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                    Email Address *
                  </label>

                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050914]/70 px-5 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="mb-2 block text-sm font-medium text-slate-300">
                    What Service Do You Need? *
                  </label>

                  <select
                    id="service"
                    required
                    value={selectedService}
                    onChange={(event) => setSelectedService(event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#050914] px-5 py-4 text-sm text-white outline-none transition focus:border-blue-400/60"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>

                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="mb-2 block text-sm font-medium text-slate-300">
                    Estimated Budget
                  </label>

                  <select
                    id="budget"
                    value={budget}
                    onChange={(event) => setBudget(event.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#050914] px-5 py-4 text-sm text-white outline-none transition focus:border-blue-400/60"
                  >
                    <option value="">Select your budget</option>

                    {budgets.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                    Tell Us About Your Project *
                  </label>

                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Describe what you want to build, design or achieve..."
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#050914]/70 px-5 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30"
                >
                  Send Enquiry via WhatsApp
                  <Send
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-500">
                  <CheckCircle2 size={14} className="text-green-400" />
                  Your details will be prepared in WhatsApp for you to send.
                </p>
              </form>
            </motion.div>
          </div>
        </section>

        {/* FINAL MESSAGE */}
        <section className="px-5 pb-28 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-blue-400/15 bg-gradient-to-r from-blue-600/10 via-cyan-500/[0.04] to-transparent p-8 text-center sm:p-14">
            <h2 className="text-3xl font-bold sm:text-5xl">
              GREAT THINGS START
              <span className="block text-blue-400">WITH A CONVERSATION.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
              We're looking forward to hearing from you and exploring
              what we can create together.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
