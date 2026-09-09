"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Mail, 
  FileText, 
  Sparkles, 
  Terminal, 
  Layers,
  Globe
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { socialLinks } from "@/data/social";

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 lg:pt-48 lg:pb-36 overflow-hidden flex items-center min-h-[90vh]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status / Role pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-emerald-400 font-semibold">Available for Opportunities</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-300">Full-Stack Web Developer</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
              Hi, I'm <span className="gradient-text">Dhanaji</span>
            </h1>

            {/* Subtitle / Role summary */}
            <p className="text-xl sm:text-2xl font-semibold text-slate-200">
              Full-Stack Web Developer
            </p>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              "I build modern, scalable web applications using the MERN stack and Next.js, focusing on clean code, responsive design, and robust backend APIs."
            </p>

            {/* Key Tech Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                MERN Stack
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                Next.js
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                <Globe className="w-3.5 h-3.5 text-purple-400" />
                REST APIs
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, "projects")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:via-indigo-500 hover:to-purple-500 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                View Featured Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "contact")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                Contact Me
              </a>
            </div>

            {/* Social & Resume Badges */}
            <div className="pt-6 flex items-center justify-center lg:justify-start gap-3">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 group relative"
              >
                <GithubIcon className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </a>

              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 group relative"
              >
                <LinkedinIcon className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </a>

              <a
                href={`mailto:${socialLinks.email}`}
                title="Email"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 group relative"
              >
                <Mail className="w-5 h-5" />
                <span className="sr-only">Email</span>
              </a>

              <a
                href={socialLinks.resume}
                target="_blank"
                rel="noopener noreferrer"
                title="Resume"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                Resume
              </a>
            </div>

          </motion.div>

          {/* Right Hero Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative gradient frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 rounded-3xl blur-xl opacity-30 animate-pulse-glow" />
              
              <div className="relative glass-card rounded-2xl p-6 border border-slate-800/80 shadow-2xl">
                {/* Code Window Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">dhanaji.config.js</span>
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>

                {/* Simulated Code Display */}
                <div className="font-mono text-xs sm:text-sm space-y-2.5 text-slate-300">
                  <div className="text-purple-400 font-semibold">
                    const <span className="text-cyan-400">developer</span> = &#123;
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">name:</span>{" "}
                    <span className="text-emerald-300">"Dhanaji"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">role:</span>{" "}
                    <span className="text-emerald-300">"Full-Stack Web Developer"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">stack:</span> [
                    <span className="text-amber-300">"MongoDB"</span>,{" "}
                    <span className="text-amber-300">"Express"</span>,{" "}
                    <span className="text-amber-300">"React"</span>,{" "}
                    <span className="text-amber-300">"Node"</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">framework:</span>{" "}
                    <span className="text-amber-300">"Next.js"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">focus:</span>{" "}
                    <span className="text-emerald-300">"Full-Stack Web Applications"</span>
                  </div>
                  <div className="text-purple-400 font-semibold">&#125;;</div>
                </div>

                {/* Highlight Badges inside visual card */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-left">
                    <div className="text-xs text-slate-400">Primary Stack</div>
                    <div className="text-sm font-semibold text-white mt-0.5">MERN & Next.js</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-left">
                    <div className="text-xs text-slate-400">Architecture</div>
                    <div className="text-sm font-semibold text-cyan-400 mt-0.5">Frontend + REST API</div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
