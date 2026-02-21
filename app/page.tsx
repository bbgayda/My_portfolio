"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { getFeaturedProjects } from "@/lib/projectData";
import ProjectCard from "@/components/ProjectCard";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";
import { siteConfig } from "@/lib/siteConfig";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden gradient-bg-subtle">
        {/* Floating Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary-200/40 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-[15%] w-96 h-96 bg-accent-200/30 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-100/20 rounded-full blur-3xl animate-float-slow" />
        </div>

        <div className="section-padding relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Profile Photo */}
            <motion.div
  className="mx-auto mb-12 w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 p-1.5"  // ← bigger + responsive + thicker border
>
  <div className="w-full h-full rounded-full overflow-hidden bg-white">
    <Image
      src="/images/profile.jpg"
      alt="Chidiogo Mbama"
      width={256}           // ← match or be larger than displayed size
      height={256}
      className="w-full h-full object-cover"
      priority
    />
  </div>
</motion.div>

            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-neutral-600 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Digital Media Specialist
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold leading-[0.95] mb-6"
            >
              Chidiogo{" "}
              <span className="gradient-text">Mbama</span>
            </motion.h1>

            {/* Positioning Statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed mb-10"
            >
              A multimedia storyteller and digital media specialist using
              motion, narrative, and creative technology to build experiences
              that connect, engage, and inspire.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/projects" className="btn-primary text-base">
                View Projects <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="btn-secondary text-base">
                Get In Touch
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown
            size={24}
            className="text-neutral-400 animate-bounce"
          />
        </motion.div>
      </section>

      {/* ===== ABOUT TEASER ===== */}
      <section className="section-gap">
        <div className="section-padding">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeInUp>
              <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
                About Me
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-serif font-bold text-neutral-900">
                Storyteller, Strategist,{" "}
                <span className="gradient-text">Creative</span>
              </h2>
              <p className="mt-4 text-neutral-500 leading-relaxed">
                Currently pursuing a BSc in Information Science and Media Studies
                at Pan Atlantic University with a 4.80/5.00 CGPA, I bring
                together the worlds of creative media production and strategic
                communication. From directing award-winning films to driving
                100% social media growth at Access Holdings, I turn ideas into
                impactful digital experiences.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-2 text-primary-500 font-medium hover:gap-3 transition-all"
              >
                Read Full Story <ArrowRight size={16} />
              </Link>
            </FadeInUp>

            <StaggerContainer className="grid grid-cols-2 gap-4">
              {[
                { value: "4.80", label: "CGPA", suffix: "/5.00" },
                { value: "100%", label: "TikTok Growth" },
                { value: "2+", label: "Years Experience" },
              ].map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="card text-center !p-6">
                    <p className="text-2xl md:text-3xl font-bold gradient-text">
                      {stat.value}
                    </p>
                    {stat.suffix && (
                      <span className="text-sm text-neutral-400">
                        {stat.suffix}
                      </span>
                    )}
                    <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="section-gap bg-neutral-50">
        <div className="section-padding">
          <FadeInUp className="text-center mb-12">
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
              Selected Work
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="mt-4 text-neutral-500 max-w-xl mx-auto">
              Case studies in film, digital media, and creative strategy.
            </p>
          </FadeInUp>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featured.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeInUp delay={0.3} className="text-center mt-12">
            <Link href="/projects" className="btn-secondary">
              View All Projects <ArrowRight size={16} />
            </Link>
          </FadeInUp>
        </div>
      </section>

      {/* ===== QUICK CONTACT ===== */}
      <section className="section-gap">
        <div className="section-padding">
          <FadeInUp>
            <div className="relative overflow-hidden rounded-3xl gradient-bg p-10 md:p-16 text-center text-white">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
              </div>
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                  Let&apos;s Work Together
                </h2>
                <p className="text-white/80 max-w-lg mx-auto mb-8">
                  Have a project in mind? I&apos;d love to hear about it. Let&apos;s
                  collaborate and bring your vision to life.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-medium bg-white text-primary-500 hover:shadow-soft-lg hover:scale-105 active:scale-95 transition-all"
                  >
                    Email Me
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-medium border-2 border-white/40 text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all"
                  >
                    Contact Form
                  </Link>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
