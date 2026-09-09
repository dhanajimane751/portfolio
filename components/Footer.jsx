"use client";

import React from "react";
import { socialLinks } from "@/data/social";
import { Mail, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 bg-slate-950 border-t border-slate-800/80 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800/80">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-white tracking-wide">
                Dhanaji
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Full-Stack Web Developer specializing in the MERN stack and Next.js, with an interest in building practical AI-powered applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-sm font-semibold text-white uppercase tracking-wider">
              Quick Navigation
            </div>
            <ul className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#home" onClick={(e) => handleScroll(e, "#home")} className="hover:text-cyan-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleScroll(e, "#about")} className="hover:text-cyan-400 transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#skills" onClick={(e) => handleScroll(e, "#skills")} className="hover:text-cyan-400 transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => handleScroll(e, "#projects")} className="hover:text-cyan-400 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#journey" onClick={(e) => handleScroll(e, "#journey")} className="hover:text-cyan-400 transition-colors">
                  Journey
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleScroll(e, "#contact")} className="hover:text-cyan-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Placeholders */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-sm font-semibold text-white uppercase tracking-wider">
              Connect
            </div>
            <div className="flex items-center gap-3">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub (Placeholder)"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span className="sr-only">GitHub</span>
              </a>

              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn (Placeholder)"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span className="sr-only">LinkedIn</span>
              </a>

              <a
                href={`mailto:${socialLinks.email}`}
                title="Email (Placeholder)"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {currentYear} Dhanaji. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            Built with Next.js, React & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}
