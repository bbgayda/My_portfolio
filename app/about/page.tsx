"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, GraduationCap, Briefcase, Star, Heart, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  Breadcrumb,
} from "@/components/AnimatedSection";
import { experiences, communityService } from "@/lib/experienceData";
import { skills, skillCategories } from "@/lib/skillsData";
import { achievements, achievementCategories } from "@/lib/achievementsData";

export default function AboutPage() {
  const [skillFilter, setSkillFilter] = useState("All");
  const [achievementFilter, setAchievementFilter] = useState("All");

  const filteredSkills =
    skillFilter === "All"
      ? skills
      : skills.filter((s) => s.category === skillFilter);

  const filteredAchievements =
    achievementFilter === "All"
      ? achievements
      : achievements.filter((a) => a.category === achievementFilter);

  return (
    <>
      {/* Hero */}
      <section className="gradient-bg-subtle py-16 md:py-24">
        <div className="section-padding">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <FadeInUp>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-neutral-900">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="mt-4 text-lg text-neutral-500 max-w-xl">
              Storyteller, Strategist, Creative
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* My Story */}
      <section className="section-gap">
        <div className="section-padding">
          <div className="max-w-3xl">
            <FadeInUp>
              <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
                My Story
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-serif font-bold text-neutral-900 mb-8">
                From Film Sets to <span className="gradient-text">Digital Strategy</span>
              </h2>
            </FadeInUp>

            <div className="space-y-5 text-neutral-600 leading-relaxed">
              <FadeInUp delay={0.1}>
                <p>
                  My journey into media began with a simple fascination: the
                  power of a well-told story to change how people think, feel,
                  and act. Growing up, I was drawn to the intersection of
                  visual art and communication, spending hours creating short
                  films, writing scripts, and experimenting with different
                  ways to convey ideas.
                </p>
              </FadeInUp>
              <FadeInUp delay={0.2}>
                <p>
                  That early passion led me to Pan Atlantic University, where
                  I&apos;m currently pursuing a BSc in Information Science and
                  Media Studies with a 4.80/5.00 CGPA. Here, I discovered
                  that the most powerful stories live at the intersection of
                  creativity, technology, and strategy &mdash; and I&apos;ve been
                  building at that intersection ever since.
                </p>
              </FadeInUp>
              <FadeInUp delay={0.3}>
                <p>
                  My time at Access Holdings PLC was a defining experience.
                  Tasked with revitalizing their TikTok presence, I combined
                  algorithm analysis with authentic storytelling to achieve
                  100% follower growth in just two weeks. This proved that
                  data-driven creativity isn&apos;t just theoretical &mdash; it
                  delivers measurable results.
                </p>
              </FadeInUp>
              <FadeInUp delay={0.4}>
                <p>
                  At Access Bank&apos;s PGD&apos;s Place, I further honed my
                  communications skills, developing press releases, managing
                  social media content, and collaborating with cross-functional
                  teams to maintain brand visibility. These experiences
                  solidified my belief that great communication is both an
                  art and a science.
                </p>
              </FadeInUp>
              <FadeInUp delay={0.5}>
                <p>
                  Beyond professional work, I&apos;m deeply committed to
                  community impact &mdash; from monthly orphanage visits
                  supporting 100+ children to organizing beach cleanups and
                  donation campaigns. I believe storytelling is most powerful
                  when it serves a purpose beyond itself.
                </p>
              </FadeInUp>
            </div>

            <FadeInUp delay={0.6}>
              <blockquote className="mt-10 pl-6 border-l-4 border-primary-400 text-lg italic text-neutral-700">
                &ldquo;I believe the best stories don&apos;t just capture
                attention &mdash; they inspire action. Every project I
                undertake is an opportunity to connect people with ideas
                that matter.&rdquo;
              </blockquote>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="section-gap bg-neutral-50">
        <div className="section-padding">
          <FadeInUp className="text-center mb-12">
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
              Experience
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-serif font-bold text-neutral-900">
              Professional <span className="gradient-text">Journey</span>
            </h2>
          </FadeInUp>

          <div className="max-w-3xl mx-auto space-y-8">
            {experiences.map((exp, i) => (
              <FadeInUp key={exp.company} delay={i * 0.15}>
                <div className="card relative">
                  {exp.highlight && (
                    <div className="absolute -top-3 right-6 px-3 py-1 gradient-bg text-white text-xs font-semibold rounded-full">
                      {exp.highlight}
                    </div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white mt-1">
                      <Briefcase size={18} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-neutral-900">
                        {exp.company}
                      </h3>
                      <p className="text-primary-500 font-medium text-sm">
                        {exp.role}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-sm text-neutral-400">
                        <span>{exp.period}</span>
                        <span className="flex items-center gap-1">
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {exp.achievements.map((ach, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm text-neutral-600"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full gradient-bg flex-shrink-0" />
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            ))}

            {/* Education */}
            <FadeInUp delay={0.3}>
              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-100 flex items-center justify-center text-accent-600 mt-1">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      Pan Atlantic University
                    </h3>
                    <p className="text-accent-500 font-medium text-sm">
                      BSc Information Science and Media Studies
                    </p>
                    <div className="flex items-center gap-3 mt-1 text-sm text-neutral-400">
                      <span>300 Level</span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        Ibeju-Lekki, Lagos
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-neutral-700">
                      CGPA: <span className="gradient-text">4.80/5.00</span>
                    </p>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-gap scroll-mt-24">
        <div className="section-padding">
          <FadeInUp className="text-center mb-8">
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
              Skills
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-serif font-bold text-neutral-900">
              What I <span className="gradient-text">Bring</span>
            </h2>
          </FadeInUp>

          {/* Filter Tabs */}
          <FadeInUp className="flex flex-wrap justify-center gap-2 mb-10">
            {skillCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSkillFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  skillFilter === cat
                    ? "gradient-bg text-white shadow-soft"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </FadeInUp>

          {/* Skills Grid */}
          <motion.div
            layout
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="card !p-4 flex items-center gap-3"
                >
                  {skill.level === "Expert" && (
                    <Star size={14} className="text-amber-400 flex-shrink-0" />
                  )}
                  <span className="text-sm font-medium text-neutral-700">
                    {skill.name}
                  </span>
                  <span
                    className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                      skill.level === "Expert"
                        ? "bg-amber-50 text-amber-600"
                        : skill.level === "Advanced"
                        ? "bg-accent-50 text-accent-600"
                        : "bg-neutral-100 text-neutral-500"
                    }`}
                  >
                    {skill.level}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-gap bg-neutral-50">
        <div className="section-padding">
          <FadeInUp className="text-center mb-8">
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
              Recognition
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-serif font-bold text-neutral-900">
              Awards & <span className="gradient-text">Achievements</span>
            </h2>
          </FadeInUp>

          {/* Filter */}
          <FadeInUp className="flex flex-wrap justify-center gap-2 mb-10">
            {achievementCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setAchievementFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  achievementFilter === cat
                    ? "gradient-bg text-white shadow-soft"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </FadeInUp>

          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredAchievements.map((ach) => (
                <motion.div
                  key={ach.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="card !p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                      <Trophy size={14} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 text-sm">
                        {ach.title}
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1">
                        {ach.year} &middot; {ach.category}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="section-gap">
        <div className="section-padding">
          <FadeInUp className="text-center mb-12">
            <span className="text-sm font-medium text-primary-500 uppercase tracking-wider">
              Giving Back
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-serif font-bold text-neutral-900">
              Community <span className="gradient-text">Impact</span>
            </h2>
          </FadeInUp>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {communityService.map((service) => (
              <StaggerItem key={service.title}>
                <div className="card !p-6">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center mb-3">
                    <Heart size={16} className="text-primary-500" />
                  </div>
                  <h3 className="font-semibold text-neutral-900 text-sm">
                    {service.title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">{service.year}</p>
                  <p className="text-sm text-primary-500 font-medium mt-2">
                    {service.impact}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="section-gap bg-neutral-50">
        <div className="section-padding text-center">
          <FadeInUp>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 mb-4">
              Want to work <span className="gradient-text">together</span>?
            </h2>
            <p className="text-neutral-500 max-w-lg mx-auto mb-8">
              I&apos;m always open to new opportunities, collaborations, and
              conversations about creative projects.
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
