"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, filterCategories } from "@/lib/projectData";
import ProjectCard from "@/components/ProjectCard";
import { FadeInUp, Breadcrumb } from "@/components/AnimatedSection";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.filterCategory === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="gradient-bg-subtle py-16 md:py-24">
        <div className="section-padding">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
          <FadeInUp>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-neutral-900">
              <span className="gradient-text">Projects</span>
            </h1>
            <p className="mt-4 text-lg text-neutral-500 max-w-xl">
              Case studies in film, media, and strategy.
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Filter + Projects */}
      <section className="section-gap">
        <div className="section-padding">
          {/* Filter Bar */}
          <FadeInUp className="sticky top-16 md:top-20 z-30 -mx-6 md:-mx-12 lg:-mx-24 px-6 md:px-12 lg:px-24 py-4 glass-strong mb-10">
            <div className="flex flex-wrap gap-2">
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeFilter === cat
                      ? "gradient-bg text-white shadow-soft"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeInUp>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 gap-6 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-neutral-400 text-lg">
                No projects in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-gap bg-neutral-50">
        <div className="section-padding text-center">
          <FadeInUp>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 mb-4">
              Have a project in <span className="gradient-text">mind</span>?
            </h2>
            <p className="text-neutral-500 max-w-lg mx-auto mb-8">
              I&apos;d love to hear about it. Let&apos;s discuss how I can bring
              your creative vision to life.
            </p>
            <Link href="/contact" className="btn-primary">
              Get In Touch <ArrowRight size={16} />
            </Link>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
