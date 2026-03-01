"use client";

import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import type { Project } from "@/lib/projectData";

interface ProjectCardProps {
  project: Project;
  variant?: "purple" | "default";
}

export default function ProjectCard({
  project,
  variant = "default",
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <div className="h-full overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-purple-lg"
        style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.10)" }}>

        {/* Gradient banner */}
        <div
          className={`relative h-52 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
        >
          <span className="text-white/15 text-8xl font-serif font-bold select-none">
            {project.title.charAt(0)}
          </span>
          {project.award && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-amber-700">
              <Award size={13} />
              Award Winner
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/8 transition-colors duration-300" />
        </div>

        {/* Content */}
        <div className="p-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#DB2777]">
            {project.category}
          </span>
          <h3 className="mt-2 font-serif font-bold text-neutral-900 text-lg leading-snug group-hover:text-[#DB2777] transition-colors">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-neutral-500 leading-relaxed line-clamp-2">
            {project.brief}
          </p>

          {project.keyMetric && (
            <p className="mt-3 text-sm font-bold text-[#DB2777]">
              {project.keyMetric}&nbsp;—&nbsp;{project.keyMetricLabel}
            </p>
          )}

          {/* Tool tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="text-[10px] font-semibold bg-[#FDF2F8] text-[#DB2777] px-2.5 py-0.5 rounded-full"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-1 text-sm font-bold text-[#DB2777] group-hover:gap-2.5 transition-all duration-200">
            View Case Study <ArrowRight size={14} />
          </div>
        </div>
      </div>
    </Link>
  );
}
