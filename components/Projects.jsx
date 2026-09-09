"use client";

import React from "react";
import SectionHeading from "./ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import { featuredProjects, moreProjects } from "@/data/projects";
import { FolderGit2 } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28 relative z-10 space-y-20">
      {/* Featured Projects Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="Portfolio"
          title="Featured Projects"
          subtitle="Real-world full-stack web applications built with MERN stack and Next.js."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

      {/* More Projects Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-400 uppercase bg-indigo-950/50 border border-indigo-800/40 rounded-full mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            Additional Works
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            More Projects
          </h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Password management, productivity tools, and web development practice projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {moreProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
