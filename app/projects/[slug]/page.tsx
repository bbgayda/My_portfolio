"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Award, ChevronLeft, ChevronRight } from "lucide-react";
import {
  getProjectBySlug,
  getProjectNavigation,
  projects,
} from "@/lib/projectData";
import ProjectCard from "@/components/ProjectCard";
import { FadeInUp, Breadcrumb, StaggerContainer, StaggerItem } from "@/components/AnimatedSection";

export default function ProjectPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);
  const nav = getProjectNavigation(slug);

  if (!project) {
    return (
      <div className="section-padding py-32 text-center">
        <h1 className="text-4xl font-serif font-bold text-neutral-900 mb-4">
          Project Not Found
        </h1>
        <p className="text-neutral-500 mb-8">
          The project you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/projects" className="btn-primary">
          <ArrowLeft size={16} /> Back to Projects
        </Link>
      </div>
    );
  }

  const related = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="gradient-bg-subtle py-16 md:py-24">
        <div className="section-padding">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Projects", href: "/projects" },
              { label: project.title },
            ]}
          />

          <FadeInUp>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
                {project.category}
              </span>
              {project.award && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded-full">
                  <Award size={12} />
                  {project.award}
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-neutral-900">
              {project.title}
            </h1>
            <p className="mt-4 text-lg text-neutral-500 max-w-2xl">
              {project.brief}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Overview Grid */}
      <section className="py-12">
        <div className="section-padding">
          <StaggerContainer className="grid sm:grid-cols-3 gap-6">
            <StaggerItem>
              <div className="card !p-6 text-center">
                <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-1">
                  Role
                </p>
                <p className="font-semibold text-neutral-900 text-sm">
                  {project.role}
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="card !p-6 text-center">
                <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-1">
                  Tools
                </p>
                <p className="font-semibold text-neutral-900 text-sm">
                  {project.tools.join(", ")}
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="card !p-6 text-center">
                <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-1">
                  {project.period ? "Period" : "Category"}
                </p>
                <p className="font-semibold text-neutral-900 text-sm">
                  {project.period || project.category}
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Key Metric */}
      {project.keyMetric && (
        <section className="py-12">
          <div className="section-padding">
            <FadeInUp>
              <div className="text-center py-12 rounded-3xl gradient-bg">
                <p className="text-5xl md:text-7xl font-serif font-bold text-white mb-2">
                  {project.keyMetric}
                </p>
                <p className="text-white/80 text-lg">
                  {project.keyMetricLabel}
                </p>
              </div>
            </FadeInUp>
          </div>
        </section>
      )}

      {/* The Challenge */}
      <section className="section-gap">
        <div className="section-padding max-w-3xl">
          <FadeInUp>
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
              01
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-serif font-bold text-neutral-900 mb-6">
              The Challenge
            </h2>
            <p className="text-neutral-600 leading-relaxed">
              {project.challenge}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* The Process */}
      <section className="section-gap bg-neutral-50">
        <div className="section-padding max-w-3xl">
          <FadeInUp>
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
              02
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-serif font-bold text-neutral-900 mb-8">
              The Process
            </h2>
          </FadeInUp>

          <div className="space-y-6">
            {project.process.map((step, i) => (
              <FadeInUp key={step.step} delay={i * 0.1}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-1">
                      {step.step}
                    </h3>
                    <p className="text-neutral-500 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* The Result */}
      <section className="section-gap">
        <div className="section-padding max-w-3xl">
          <FadeInUp>
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
              03
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-serif font-bold text-neutral-900 mb-6">
              The Result
            </h2>
            <p className="text-neutral-600 leading-relaxed">
              {project.result}
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Insights */}
      {project.insights && (
        <section className="section-gap bg-neutral-50">
          <div className="section-padding max-w-3xl">
            <FadeInUp>
              <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
                Insights
              </span>
              <h2 className="mt-2 text-2xl md:text-3xl font-serif font-bold text-neutral-900 mb-6">
                Director&apos;s Notes
              </h2>
              <blockquote className="pl-6 border-l-4 border-primary-400 text-neutral-600 leading-relaxed italic">
                &ldquo;{project.insights}&rdquo;
              </blockquote>
            </FadeInUp>
          </div>
        </section>
      )}

      {/* Media Placeholder */}
      <section className="py-12">
        <div className="section-padding">
          <FadeInUp>
            <div
              className={`h-64 md:h-96 rounded-3xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
            >
              <p className="text-white/50 text-lg font-medium">
                Project Media Gallery
              </p>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12">
        <div className="section-padding">
          <div className="flex items-center justify-between">
            {nav.previous ? (
              <Link
                href={`/projects/${nav.previous.slug}`}
                className="group flex items-center gap-2 text-neutral-600 hover:text-primary-500 transition-colors"
              >
                <ChevronLeft
                  size={20}
                  className="group-hover:-translate-x-1 transition-transform"
                />
                <div>
                  <p className="text-xs text-neutral-400">Previous</p>
                  <p className="font-medium text-sm">{nav.previous.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            <Link
              href="/projects"
              className="btn-secondary !px-6 !py-2 text-sm"
            >
              All Projects
            </Link>

            {nav.next ? (
              <Link
                href={`/projects/${nav.next.slug}`}
                className="group flex items-center gap-2 text-neutral-600 hover:text-primary-500 transition-colors text-right"
              >
                <div>
                  <p className="text-xs text-neutral-400">Next</p>
                  <p className="font-medium text-sm">{nav.next.title}</p>
                </div>
                <ChevronRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="section-gap bg-neutral-50">
        <div className="section-padding">
          <FadeInUp className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-neutral-900">
              More <span className="gradient-text">Projects</span>
            </h2>
          </FadeInUp>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {related.map((p) => (
              <FadeInUp key={p.slug}>
                <ProjectCard project={p} />
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
