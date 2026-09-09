"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  Globe,
  Lock,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function ProjectCard({ project, index }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass-card glass-card-hover rounded-2xl border border-slate-800/80 overflow-hidden flex flex-col justify-between shadow-xl transition-all"
    >
      {/* Compact Main Content */}
      <div className="p-6 sm:p-7 space-y-5">
        {/* Header Tag & Title */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/50 border border-cyan-800/40 px-3 py-1 rounded-full">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              {project.category}
            </span>
            {project.isFeatured && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-300 bg-amber-950/40 border border-amber-800/40 px-2.5 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Featured
              </span>
            )}
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {project.title}
          </h3>
        </div>

        {/* Short Description */}
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {project.description}
        </p>

        {/* Key Technologies */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expand / Collapse Details Button */}
        <div className="pt-3">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-cyan-400 text-xs sm:text-sm font-semibold transition-all focus:outline-none focus:ring-1 focus:ring-cyan-500"
          >
            <ImageIcon className="w-4 h-4" />
            <span>{isExpanded ? "Hide Details" : "View Details"}</span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 ml-0.5 text-cyan-400" />
            ) : (
              <ChevronDown className="w-4 h-4 ml-0.5 text-cyan-400" />
            )}
          </button>
        </div>

        {/* Expanded Area: Screenshot & Features */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden space-y-4 pt-3 border-t border-slate-800/80"
            >
              {/* Screenshot / Graphic Banner Container */}
              <div className="relative rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-lg mt-3">
                {/* Top Browser Toolbar */}
                <div className="flex items-center justify-between px-3 py-2 bg-slate-900 border-b border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-400">
                    <Lock className="w-2.5 h-2.5 text-emerald-400" />
                    <span className="truncate max-w-[180px]">https://{project.previewHost}</span>
                  </div>
                </div>

                {/* Screenshot Image */}
                <div className="relative h-56 sm:h-64 w-full bg-slate-950 p-2">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} Screenshot`}
                      className="w-full h-full object-cover object-top rounded-lg border border-slate-800"
                    />
                  ) : (
                    <div className={`flex flex-col items-center justify-center h-full p-4 text-center rounded-lg bg-gradient-to-br ${project.accentColor || "from-cyan-500/20 to-indigo-500/20"}`}>
                      <h4 className="text-lg font-bold text-white">{project.title}</h4>
                    </div>
                  )}
                </div>
              </div>

              {/* Key Features List */}
              {project.features && project.features.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold mb-1">
                    Key Features
                  </div>
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Action Links */}
      <div className="px-6 py-4 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between gap-3">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Live Demo
        </a>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <GithubIcon className="w-3.5 h-3.5" />
          GitHub Code
        </a>
      </div>
    </motion.div>
  );
}

