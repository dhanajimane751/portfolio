"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import { journeyStages } from "@/data/journey";
import { 
  BookOpen, 
  Layers, 
  FolderCheck, 
  Sparkles,
  ArrowRight
} from "lucide-react";

const stageIcons = [BookOpen, Layers, FolderCheck, Sparkles];

export default function Journey() {
  return (
    <section id="journey" className="py-20 lg:py-28 relative z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="Growth Timeline"
          title="Development Journey"
          subtitle="My step-by-step progression from frontend web fundamentals to full-stack & AI applications."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-purple-600 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-purple-600 md:hidden" />

          <div className="space-y-12">
            {journeyStages.map((stageItem, index) => {
              const Icon = stageIcons[index] || Sparkles;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={stageItem.stage}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Badge Icon */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-2xl bg-slate-950 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/20">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Content Box */}
                  <div className="ml-16 md:ml-0 md:w-1/2 md:px-8 w-full">
                    <div className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800/80">
                      <div className="inline-block px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-xs font-mono font-semibold text-cyan-400 mb-3">
                        Stage 0{stageItem.stage}
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2">
                        {stageItem.shortTitle}
                      </h3>

                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                        {stageItem.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {stageItem.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
