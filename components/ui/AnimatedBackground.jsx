"use client";

import React from "react";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top right cyan gradient orb */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl animate-pulse-glow" />
      
      {/* Center left indigo gradient orb */}
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />
      
      {/* Bottom right purple gradient orb */}
      <div className="absolute -bottom-40 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "4s" }} />

      {/* Subtle Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
    </div>
  );
}
