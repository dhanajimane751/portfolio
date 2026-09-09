"use client";

import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({ title, subtitle, category }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
    >
      {category && (
        <span className="inline-block px-3.5 py-1 text-xs font-semibold tracking-wider text-cyan-400 uppercase bg-cyan-950/50 border border-cyan-800/40 rounded-full mb-3">
          {category}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-4 flex justify-center">
        <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-full" />
      </div>
    </motion.div>
  );
}
