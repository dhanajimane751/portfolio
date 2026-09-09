"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Server,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "SQL",
  "Tailwind CSS",
];

const capabilities = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive, accessible and polished interfaces with React, Next.js and modern CSS.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Developing reliable REST APIs and server-side applications with Node.js and Express.js.",
  },
  {
    icon: Database,
    title: "Database Design",
    description:
      "Designing practical data structures and working with MongoDB and SQL databases.",
  },
];

const highlights = [
  "Clean, maintainable code",
  "Responsive user interfaces",
  "Scalable application architecture",
  "Practical problem solving",
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-950 py-24 lg:py-32"
    >
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute left-1/3 top-20 h-96 w-96 rounded-full bg-cyan-500/[0.035] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="About Me"
          title="Building with purpose."
          subtitle="A little about who I am, how I work, and the technologies I use."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20"
        >
          {/* =====================================================
              LEFT: INTRODUCTION
          ====================================================== */}

          <motion.div variants={item} className="relative">
            <div className="absolute -left-5 top-1 h-full w-px bg-gradient-to-b from-cyan-400/60 via-slate-800 to-transparent" />

            <div className="pl-8">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-cyan-400">
                The developer behind the work
              </p>

              <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                Turning ideas into{" "}
                <span className="text-slate-500">
                  useful digital products.
                </span>
              </h3>

              <div className="mt-7 space-y-5 text-[15px] leading-8 text-slate-400 sm:text-base">
                <p>
                  Hi, I'm{" "}
                  <span className="font-medium text-white">
                    Dhanaji
                  </span>
                  , a Full-Stack Web Developer with a passion for creating
                  modern web applications that are both functional and
                  enjoyable to use.
                </p>

                <p>
                  I primarily work with the{" "}
                  <span className="font-medium text-cyan-400">
                    MERN stack
                  </span>{" "}
                  and{" "}
                  <span className="font-medium text-cyan-400">
                    Next.js
                  </span>
                  , combining frontend development, backend engineering and
                  database design to build complete products.
                </p>

                <p>
                  I value simplicity, clean architecture and thoughtful
                  implementation. My goal is not just to make something work,
                  but to make it reliable and easy to maintain.
                </p>
              </div>

              {/* Highlights */}
              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                {highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/10">
                      <Check className="h-3 w-3 text-cyan-400" />
                    </span>

                    {highlight}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* =====================================================
              RIGHT: CAPABILITIES
          ====================================================== */}

          <motion.div variants={item} className="space-y-4">
            <div className="mb-6">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                What I do
              </p>

              <p className="mt-2 text-lg font-medium text-white">
                Full-stack development from interface to infrastructure.
              </p>
            </div>

            {capabilities.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <motion.div
                  key={capability.title}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="group flex gap-5 border-b border-slate-800/80 py-6 first:border-t"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 transition-all duration-300 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/5">
                    <Icon className="h-5 w-5 text-slate-400 transition-colors duration-300 group-hover:text-cyan-400" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="mb-1 block font-mono text-[10px] text-slate-600">
                          0{index + 1}
                        </span>

                        <h4 className="text-base font-semibold text-white">
                          {capability.title}
                        </h4>
                      </div>

                      <ArrowUpRight className="h-4 w-4 text-slate-700 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400" />
                    </div>

                    <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
                      {capability.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* =====================================================
            TECHNOLOGY SECTION
        ====================================================== */}

        <motion.div
          variants={item}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20 border-t border-slate-800 pt-8 lg:mt-24"
        >
          <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xs">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                Core Technologies
              </p>

              <h3 className="mt-2 text-lg font-semibold text-white">
                Tools I use to build.
              </h3>
            </div>

            <div className="flex max-w-3xl flex-wrap gap-2.5 sm:justify-end">
              {technologies.map((technology, index) => (
                <motion.span
                  key={technology}
                  initial={{
                    opacity: 0,
                    y: 8,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.35,
                  }}
                  whileHover={{
                    y: -2,
                  }}
                  className="rounded-full border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-400 transition-all duration-300 hover:border-cyan-500/30 hover:bg-cyan-500/5 hover:text-cyan-300"
                >
                  {technology}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            BOTTOM STATEMENT
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 flex items-center gap-4"
        >
          <div className="h-px flex-1 bg-slate-800" />

          <p className="text-center text-xs text-slate-600 sm:text-sm">
            Learn. Build. Improve.
          </p>

          <div className="h-px flex-1 bg-slate-800" />
        </motion.div>
      </div>
    </section>
  );
}