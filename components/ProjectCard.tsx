"use client";

import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import type { Project } from "@/lib/projectData";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="card overflow-hidden !p-0">
        {/* Image Placeholder */}
        <div
          className={`relative h-56 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
        >
          <span className="text-white/30 text-6xl font-serif font-bold">
            {project.title.charAt(0)}
          </span>
          {project.award && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-medium text-amber-700">
              <Award size={14} />
              Award Winner
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <span className="text-xs font-medium text-primary-500 uppercase tracking-wider">
            {project.category}
          </span>
          <h3 className="mt-2 text-xl font-serif font-bold text-neutral-900 group-hover:text-primary-500 transition-colors">
            {project.title}
          </h3>
          <p className="mt-2 text-neutral-500 text-sm leading-relaxed line-clamp-2">
            {project.brief}
          </p>
          {project.keyMetric && (
            <p className="mt-3 text-sm font-semibold text-accent-600">
              {project.keyMetric} {project.keyMetricLabel}
            </p>
          )}
          <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary-500 group-hover:gap-3 transition-all">
            View Case Study <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </Link>
  );
}
