"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import {
  ArrowRight, Mail, Phone, MapPin,
  Linkedin, Instagram, Github,
  ChevronDown, Send, Loader2,
  CheckCircle2, AlertCircle,
  Briefcase, GraduationCap, Trophy, Heart, Star,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/projectData";
import { skills } from "@/lib/skillsData";
import { experiences, communityService } from "@/lib/experienceData";
import { achievements } from "@/lib/achievementsData";
import { siteConfig } from "@/lib/siteConfig";
import ProjectCard from "@/components/ProjectCard";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/AnimatedSection";

type FormStatus = "idle" | "loading" | "success" | "error";

/* Smooth-scroll anchor helper */
function AL({
  to, className, children,
}: { to: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        document.getElementById(to)?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {children}
    </a>
  );
}

/* Section divider */
function SectionDivider() {
  return (
    <div style={{ height: 4, background: "linear-gradient(90deg,#DB2777 0%,#EC4899 50%,#F9A8D4 100%)" }} />
  );
}

export default function HomePage() {
  /* ── form state ── */
  const [formData, setFormData] = useState({ name:"", email:"", subject:"", message:"" });
  const [status, setStatus]     = useState<FormStatus>("idle");
  const [errors, setErrors]     = useState<Record<string,string>>({});

  const validate = () => {
    const e: Record<string,string> = {};
    if (!formData.name.trim())    e.name    = "Name is required";
    if (!formData.email.trim())   e.email   = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Enter a valid email";
    if (!formData.message.trim()) e.message = "Message is required";
    setErrors(e); return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify(formData),
      });
      if (res.ok) { setStatus("success"); setFormData({ name:"", email:"", subject:"", message:"" }); }
      else setStatus("error");
    } catch { setStatus("error"); }
  };

  const creativeSkills  = skills.filter(s => s.category === "Creative" || s.category === "Design");
  const techSkills      = skills.filter(s => s.category === "Technical" || s.category === "Leadership");

  return (
    <>
      {/* ══════════════════════════════════════════
          1. HERO  — soft blush #FDF2F8
      ══════════════════════════════════════════ */}
      <section id="home" className="scroll-mt-20 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, #FDF2F8 0%, #FFF0F7 50%, #FCE7F3 100%)", minHeight: "100vh", display:"flex", alignItems:"center" }}>

        {/* Decorative blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div style={{ position:"absolute", top:"-5%", right:"-5%",  width:420, height:420, borderRadius:"50%", background:"rgba(236,72,153,0.12)", filter:"blur(70px)" }} />
          <div style={{ position:"absolute", bottom:"-8%", left:"-5%", width:360, height:360, borderRadius:"50%", background:"rgba(219,39,119,0.10)", filter:"blur(60px)" }} />
        </div>

        <div className="section-padding w-full py-24 md:py-32 relative">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Photo */}
            <motion.div initial={{ opacity:0, x:-60 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.9, ease:"easeOut" }}
              className="flex justify-center">
              <div className="relative">
                {/* Glow ring */}
                <div style={{ position:"absolute", inset:"-12px", borderRadius:"50%", background:"linear-gradient(135deg,#DB2777,#EC4899)", opacity:0.25, filter:"blur(20px)", zIndex:0 }} />
                {/* Pink border ring */}
                <div className="relative" style={{ zIndex:1 }}>
                  <div style={{ width: "clamp(240px,32vw,380px)", height:"clamp(240px,32vw,380px)", borderRadius:"50%", background:"linear-gradient(135deg,#DB2777,#EC4899)", padding:"5px", boxShadow:"0 20px 60px rgba(219,39,119,0.40)" }}>
                    <div style={{ width:"100%", height:"100%", borderRadius:"50%", overflow:"hidden" }}>
                      <Image src="/images/profile.jpg" alt="Chidiogo Mbama" width={380} height={380}
                        className="w-full h-full object-cover" priority />
                    </div>
                  </div>
                </div>
                {/* Outer decorative ring */}
                <div style={{ position:"absolute", zIndex:0, top:"-20px", left:"-20px", right:"-20px", bottom:"-20px", borderRadius:"50%", border:"2px solid rgba(219,39,119,0.20)" }} />
                {/* Availability badge */}
                <div style={{ position:"absolute", bottom:"-16px", left:"50%", transform:"translateX(-50%)", background:"white", borderRadius:9999, padding:"8px 20px", boxShadow:"0 8px 30px rgba(219,39,119,0.22)", display:"flex", alignItems:"center", gap:8, whiteSpace:"nowrap", zIndex:2 }}>
                  <span style={{ width:8, height:8, borderRadius:"50%", background:"#22C55E", flexShrink:0, animation:"pulse 2s infinite" }} />
                  <span style={{ fontSize:11, fontWeight:700, color:"#374151", textTransform:"uppercase", letterSpacing:"0.12em" }}>Available for Projects</span>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div initial={{ opacity:0, x:60 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.9, delay:0.15, ease:"easeOut" }}>
              <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.28em", color:"#DB2777", marginBottom:20 }}>
                Digital Media Specialist
              </p>

              <h1 className="font-serif font-bold text-neutral-900"
                style={{ fontSize:"clamp(3rem,8vw,5.5rem)", lineHeight:1.1, marginBottom:24 }}>
                Chidiogo<br/>
                <span style={{ background:"linear-gradient(135deg,#DB2777,#EC4899)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", display:"inline-block" }}>
                  Mbama
                </span>
              </h1>

              {/* Gradient underline */}
              <div style={{ height:4, width:56, borderRadius:9999, background:"linear-gradient(90deg,#DB2777,#EC4899)", marginBottom:20 }} />

              <p style={{ fontSize:13, color:"#6B7280", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.15em", marginBottom:36 }}>
                Multimedia Storyteller&nbsp;&nbsp;|&nbsp;&nbsp;Content Strategist
              </p>

              {/* Social icons */}
              <div style={{ display:"flex", gap:12, marginBottom:40 }}>
                {[
                  { href: siteConfig.socials.linkedin,  icon: <Linkedin size={20}/>,  label:"LinkedIn"  },
                  { href: siteConfig.socials.instagram, icon: <Instagram size={20}/>, label:"Instagram" },
                  { href: siteConfig.socials.github,    icon: <Github size={20}/>,    label:"GitHub"    },
                ].map(({ href, icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    style={{ width:44, height:44, borderRadius:12, background:"linear-gradient(135deg,#DB2777,#EC4899)", display:"flex", alignItems:"center", justifyContent:"center", color:"white", textDecoration:"none", transition:"all .2s", boxShadow:"0 4px 14px rgba(219,39,119,0.35)" }}
                    onMouseEnter={e => (e.currentTarget.style.transform="translateY(-2px) scale(1.05)")}
                    onMouseLeave={e => (e.currentTarget.style.transform="")}>
                    {icon}
                  </a>
                ))}
              </div>

              {/* CTAs */}
              <div style={{ display:"flex", flexWrap:"wrap", gap:16 }}>
                <AL to="projects" className="btn-primary">View My Work <ArrowRight size={16}/></AL>
                <AL to="contact"  className="btn-outline">Work With Me</AL>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:2 }}
          style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)" }}>
          <AL to="about">
            <ChevronDown size={30} style={{ color:"#DB2777", animation:"bounce 1s infinite" }} />
          </AL>
        </motion.div>
      </section>

      <SectionDivider />

      {/* ══════════════════════════════════════════
          2. ABOUT  — deep rose #9D174D
      ══════════════════════════════════════════ */}
      <section id="about" className="scroll-mt-20 py-24 md:py-32" style={{ background:"#9D174D" }}>
        <div className="section-padding">
          <FadeInUp>
            <div className="text-center mb-14"><span className="badge-pill-white">About Chidiogo</span></div>
          </FadeInUp>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-5" style={{ color:"rgba(255,255,255,0.82)", lineHeight:1.8, fontSize:"1.05rem" }}>
              <FadeInUp delay={0.1}>
                <p style={{ color:"white", fontWeight:600, fontSize:"1.2rem", textAlign:"center", marginBottom:8 }}>Hello, I&apos;m Chidiogo!</p>
              </FadeInUp>
              <FadeInUp delay={0.15}>
                <p>A multimedia storyteller and digital media specialist using motion, narrative, and creative technology to build experiences that connect, engage, and inspire. My journey began with a simple fascination: the power of a well-told story to change how people think, feel, and act.</p>
              </FadeInUp>
              <FadeInUp delay={0.2}>
                <p>Currently pursuing a BSc in Information Science and Media Studies at <strong style={{color:"white"}}>Pan Atlantic University</strong> with a stellar <strong style={{color:"white"}}>4.80/5.00 CGPA</strong>. I discovered that the most powerful stories live at the intersection of creativity, technology, and strategy — and I&apos;ve been building at that intersection ever since.</p>
              </FadeInUp>
              <FadeInUp delay={0.25}>
                <p>My time at <strong style={{color:"white"}}>Access Holdings PLC</strong> was defining — tasked with revitalising their TikTok presence, I combined algorithm analysis with authentic storytelling to achieve <strong style={{color:"white"}}>100% follower growth in just two weeks</strong>. At Access Bank&apos;s PGD&apos;s Place, I further honed my communications skills through press releases, social media content, and cross-functional brand collaboration.</p>
              </FadeInUp>
              <FadeInUp delay={0.3}>
                <p>Beyond professional work, I&apos;m deeply committed to community impact — from monthly orphanage visits supporting 100+ children to organising beach cleanups and donation campaigns.</p>
              </FadeInUp>
            </div>

            <FadeInUp delay={0.35}>
              <blockquote style={{ marginTop:40, paddingLeft:24, borderLeft:"4px solid rgba(249,168,212,0.5)", fontStyle:"italic", color:"rgba(255,255,255,0.65)", fontSize:"1.1rem", lineHeight:1.7 }}>
                &ldquo;I believe the best stories don&apos;t just capture attention — they inspire action. Every project I undertake is an opportunity to connect people with ideas that matter.&rdquo;
              </blockquote>
            </FadeInUp>

            {/* Stats */}
            <StaggerContainer className="grid grid-cols-3 gap-4 md:gap-6 mt-14">
              {[
                { value:"4.80", suffix:"/5.00", label:"CGPA" },
                { value:"100%", label:"TikTok Growth\nin 2 Weeks" },
                { value:"2+",   label:"Years of\nExperience" },
              ].map(stat => (
                <StaggerItem key={stat.label}>
                  <div style={{ textAlign:"center", border:"1px solid rgba(255,255,255,0.18)", borderRadius:16, padding:"28px 16px", background:"rgba(255,255,255,0.07)" }}>
                    <p style={{ fontSize:"clamp(1.8rem,4vw,2.5rem)", fontFamily:"Georgia,serif", fontWeight:700, color:"white" }}>
                      {stat.value}
                      {stat.suffix && <span style={{ fontSize:"0.85rem", color:"rgba(255,255,255,0.45)" }}>{stat.suffix}</span>}
                    </p>
                    <p style={{ marginTop:8, fontSize:11, color:"rgba(255,255,255,0.48)", textTransform:"uppercase", letterSpacing:"0.12em", whiteSpace:"pre-line" }}>{stat.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          3. WHY WORK WITH ME  — white
      ══════════════════════════════════════════ */}
      <section className="bg-white py-24 md:py-32">
        <div className="section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>
              <FadeInUp>
                <h2 className="font-serif font-bold text-neutral-900"
                  style={{ fontSize:"clamp(2rem,5vw,3rem)", marginBottom:40 }}>
                  Why Work With Me?
                </h2>
              </FadeInUp>
              <div className="space-y-7">
                {[
                  { title:"Data-Driven Creativity:", desc:"I blend creative storytelling with analytics to produce content that is both beautiful and measurable in its impact." },
                  { title:"Proven Results:",         desc:"100% TikTok growth in 2 weeks for Access Holdings — creative strategy that delivers real, trackable business outcomes." },
                  { title:"Versatile Skill Set:",    desc:"From film direction and video editing to brand strategy and social media management — I'm your end-to-end creative partner." },
                  { title:"Academic Excellence:",   desc:"A 4.80/5.00 CGPA at Pan Atlantic University reflects the same discipline and attention to detail I bring to every project." },
                  { title:"Award-Winning Work:",    desc:"Recipient of the 2025 Audience Choice Award for Film, demonstrating that powerful storytelling transcends budget limitations." },
                ].map((item, i) => (
                  <FadeInUp key={item.title} delay={i * 0.08}>
                    <div style={{ display:"flex", gap:16 }}>
                      <span style={{ flexShrink:0, marginTop:10, width:8, height:8, borderRadius:"50%", background:"linear-gradient(135deg,#DB2777,#EC4899)" }} />
                      <p style={{ color:"#4B5563", lineHeight:1.75 }}>
                        <strong style={{ color:"#111827" }}>{item.title}</strong> {item.desc}
                      </p>
                    </div>
                  </FadeInUp>
                ))}
              </div>
            </div>

            {/* Floating photo */}
            <FadeInUp delay={0.2}>
              <div style={{ display:"flex", justifyContent:"center" }}>
                <div style={{ position:"relative" }}>
                  <div style={{ width:"clamp(260px,28vw,320px)", height:"clamp(260px,28vw,320px)", borderRadius:"50%", overflow:"hidden", border:"4px solid #FCE7F3", boxShadow:"0 20px 60px rgba(219,39,119,0.30)" }}>
                    <Image src="/images/profile.jpg" alt="Chidiogo Mbama" width={320} height={320} className="w-full h-full object-cover" />
                  </div>
                  <div style={{ position:"absolute", zIndex:-1, top:"-16px", right:"-16px", width:"calc(100% + 32px)", height:"calc(100% + 32px)", borderRadius:"50%", border:"2px solid rgba(219,39,119,0.20)" }} />
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          4. SKILLS  — soft blush #FCE7F3
      ══════════════════════════════════════════ */}
      <section id="skills" className="scroll-mt-20 py-24 md:py-32" style={{ background:"#FCE7F3" }}>
        <div className="section-padding">
          <FadeInUp>
            <div className="text-center mb-14"><span className="badge-pill-purple">Skills</span></div>
          </FadeInUp>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 max-w-5xl mx-auto">
            {/* Creative & Design */}
            <FadeInUp delay={0.1}>
              <div>
                <h3 style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.25em", color:"#DB2777", borderBottom:"2px solid rgba(219,39,119,0.22)", paddingBottom:12, marginBottom:24 }}>
                  Creative &amp; Design Skills
                </h3>
                <ul style={{ listStyle:"none", padding:0, display:"flex", flexDirection:"column", gap:14 }}>
                  {creativeSkills.map(skill => (
                    <li key={skill.name} style={{ display:"flex", alignItems:"center", gap:12, color:"#1F2937" }}>
                      <span style={{ width:7, height:7, borderRadius:"50%", background:"linear-gradient(135deg,#DB2777,#EC4899)", flexShrink:0 }} />
                      <span style={{ fontSize:"0.95rem" }}>{skill.name}</span>
                      {skill.level === "Expert" && <Star size={12} style={{ color:"#EC4899", marginLeft:"auto", flexShrink:0 }} />}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInUp>

            {/* Technical & Leadership */}
            <FadeInUp delay={0.2}>
              <div>
                <h3 style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.25em", color:"#DB2777", borderBottom:"2px solid rgba(219,39,119,0.22)", paddingBottom:12, marginBottom:24 }}>
                  Technical &amp; Leadership Skills
                </h3>
                <ul style={{ listStyle:"none", padding:0, display:"flex", flexDirection:"column", gap:14 }}>
                  {techSkills.map(skill => (
                    <li key={skill.name} style={{ display:"flex", alignItems:"center", gap:12, color:"#1F2937" }}>
                      <span style={{ width:7, height:7, borderRadius:"50%", background:"linear-gradient(135deg,#DB2777,#EC4899)", flexShrink:0 }} />
                      <span style={{ fontSize:"0.95rem" }}>{skill.name}</span>
                      {skill.level === "Expert" && <Star size={12} style={{ color:"#EC4899", marginLeft:"auto", flexShrink:0 }} />}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          5. PROJECT GALLERY  — vibrant #BE185D
      ══════════════════════════════════════════ */}
      <section id="projects" className="scroll-mt-20 py-24 md:py-32" style={{ background:"linear-gradient(145deg,#BE185D 0%,#9D174D 100%)" }}>
        <div className="section-padding">
          <FadeInUp>
            <h2 className="font-serif font-bold text-white text-center"
              style={{ fontSize:"clamp(2rem,5vw,3rem)", marginBottom:8 }}>
              Project Gallery
            </h2>
            <p style={{ textAlign:"center", color:"rgba(255,255,255,0.72)", fontSize:"1rem", marginBottom:56 }}>
              Here are some of the projects I&apos;ve worked on
            </p>
          </FadeInUp>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} variant="purple" />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          6. EXPERIENCE  — dark rose #831843
      ══════════════════════════════════════════ */}
      <section id="experience" className="scroll-mt-20 py-24 md:py-32" style={{ background:"#831843" }}>
        <div className="section-padding">
          <FadeInUp>
            <div className="text-center mb-14"><span className="badge-pill-white">Experience</span></div>
          </FadeInUp>

          <div className="max-w-3xl mx-auto" style={{ display:"flex", flexDirection:"column", gap:24 }}>
            {experiences.map((exp, i) => (
              <FadeInUp key={exp.company} delay={i * 0.15}>
                <div className="card-dark" style={{ background:"rgba(255,255,255,0.07)", border:"1px solid rgba(249,168,212,0.20)", borderRadius:20, padding:28 }}>
                  <div style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
                    {/* Icon */}
                    <div style={{ flexShrink:0, marginTop:4, width:44, height:44, borderRadius:12, background:"rgba(249,168,212,0.15)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Briefcase size={20} style={{ color:"#F9A8D4" }} />
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"flex-start", gap:8, marginBottom:4 }}>
                        <h3 style={{ color:"white", fontWeight:700, fontSize:"1.1rem" }}>{exp.company}</h3>
                        <span style={{ color:"rgba(255,255,255,0.38)", fontSize:12 }}>{exp.period}</span>
                      </div>
                      <p style={{ color:"#F9A8D4", fontSize:14, fontWeight:600, marginBottom:4 }}>{exp.role}</p>
                      <p style={{ color:"rgba(255,255,255,0.35)", fontSize:12, marginBottom:16 }}>{exp.location}</p>
                      {exp.highlight && (
                        <span style={{ display:"inline-block", background:"linear-gradient(135deg,#DB2777,#EC4899)", color:"white", fontSize:11, fontWeight:700, padding:"4px 14px", borderRadius:9999, marginBottom:16 }}>
                          ✦ {exp.highlight}
                        </span>
                      )}
                      <ul style={{ listStyle:"none", padding:0, display:"flex", flexDirection:"column", gap:10 }}>
                        {exp.achievements.map((ach, j) => (
                          <li key={j} style={{ display:"flex", gap:10, alignItems:"flex-start", color:"rgba(255,255,255,0.62)", fontSize:14, lineHeight:1.6 }}>
                            <span style={{ flexShrink:0, marginTop:8, width:5, height:5, borderRadius:"50%", background:"rgba(249,168,212,0.50)" }} />
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          7. EDUCATION & ACHIEVEMENTS  — #500724
      ══════════════════════════════════════════ */}
      <section id="education" className="scroll-mt-20 py-24 md:py-32" style={{ background:"#500724" }}>
        <div className="section-padding">
          <FadeInUp>
            <div style={{ textAlign:"center", marginBottom:64 }}>
              <h2 className="font-serif font-bold text-white uppercase"
                style={{ fontSize:"clamp(2rem,5vw,3rem)", letterSpacing:"0.12em" }}>
                Education
              </h2>
            </div>
          </FadeInUp>

          <div className="max-w-4xl mx-auto">
            {/* Education card */}
            <FadeInUp delay={0.1}>
              <div style={{ display:"flex", flexWrap:"wrap", gap:28, alignItems:"flex-start", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(249,168,212,0.18)", borderRadius:20, padding:32, marginBottom:56 }}>
                <div style={{ fontSize:48, lineHeight:1 }}>🎓</div>
                <div>
                  <h3 style={{ color:"white", fontWeight:700, fontSize:"1.4rem", textDecoration:"underline", textDecorationColor:"rgba(249,168,212,0.45)", textUnderlineOffset:6, marginBottom:8 }}>
                    Pan Atlantic University
                  </h3>
                  <p style={{ color:"#F9A8D4", fontWeight:600, marginBottom:8 }}>BSc Information Science and Media Studies</p>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:16, color:"rgba(255,255,255,0.40)", fontSize:14, marginBottom:8 }}>
                    <span style={{ display:"flex", alignItems:"center", gap:6 }}><GraduationCap size={14}/> 300 Level</span>
                    <span style={{ display:"flex", alignItems:"center", gap:6 }}><MapPin size={14}/> Ibeju-Lekki, Lagos</span>
                  </div>
                  <p style={{ color:"rgba(255,255,255,0.40)", fontSize:14 }}>
                    CGPA: <span style={{ color:"#F9A8D4", fontWeight:700, fontSize:"1.1rem" }}>4.80 / 5.00</span>
                  </p>
                </div>
              </div>
            </FadeInUp>

            {/* Achievements */}
            <FadeInUp delay={0.2}>
              <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.25em", color:"#F9A8D4", textAlign:"center", marginBottom:28 }}>
                Awards &amp; Recognition
              </p>
            </FadeInUp>

            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map(ach => (
                <StaggerItem key={ach.title}>
                  <div style={{ padding:20, borderRadius:16, border:"1px solid rgba(249,168,212,0.14)", background:"rgba(255,255,255,0.05)", transition:"background .3s" }}
                    onMouseEnter={e=>(e.currentTarget.style.background="rgba(219,39,119,0.18)")}
                    onMouseLeave={e=>(e.currentTarget.style.background="rgba(255,255,255,0.05)")}>
                    <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                      <Trophy size={16} style={{ color:"#F9A8D4", flexShrink:0, marginTop:2 }}/>
                      <div>
                        <p style={{ color:"white", fontWeight:600, fontSize:14, lineHeight:1.4 }}>{ach.title}</p>
                        <p style={{ color:"rgba(255,255,255,0.32)", fontSize:12, marginTop:4 }}>{ach.year} · {ach.category}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          8. COMMUNITY IMPACT  — soft blush #FBCFE8
      ══════════════════════════════════════════ */}
      <section className="py-24 md:py-32" style={{ background:"#FBCFE8" }}>
        <div className="section-padding">
          <FadeInUp>
            <div style={{ textAlign:"center", marginBottom:16 }}>
              <span className="badge-pill-purple">Giving Back</span>
            </div>
            <h2 className="font-serif font-bold text-neutral-900 text-center"
              style={{ fontSize:"clamp(2rem,5vw,3rem)", marginTop:20, marginBottom:48 }}>
              Community Impact
            </h2>
          </FadeInUp>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {communityService.map(service => (
              <StaggerItem key={service.title}>
                <div style={{ background:"white", borderRadius:20, padding:24, transition:"all .3s", boxShadow:"0 4px 20px rgba(219,39,119,0.10)" }}
                  onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(219,39,119,0.22)";}}
                  onMouseLeave={e=>{e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 4px 20px rgba(219,39,119,0.10)";}}>
                  <div style={{ width:40, height:40, background:"#FDF2F8", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14 }}>
                    <Heart size={18} style={{ color:"#DB2777" }}/>
                  </div>
                  <h3 style={{ fontWeight:700, color:"#111827", marginBottom:4 }}>{service.title}</h3>
                  <p style={{ fontSize:12, color:"#9CA3AF", marginBottom:8 }}>{service.year}</p>
                  <p style={{ fontSize:14, fontWeight:600, color:"#DB2777" }}>{service.impact}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          9. CONTACT  — white
      ══════════════════════════════════════════ */}
      <section id="contact" className="scroll-mt-20 bg-white py-24 md:py-32">
        <div className="section-padding">

          {/* Photo + headline */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <FadeInUp>
              <div style={{ display:"flex", justifyContent:"center" }}>
                <div style={{ position:"relative" }}>
                  <div style={{ width:"clamp(220px,25vw,280px)", height:"clamp(220px,25vw,280px)", borderRadius:"50%", overflow:"hidden", border:"4px solid #FCE7F3", boxShadow:"0 20px 60px rgba(219,39,119,0.25)" }}>
                    <Image src="/images/profile.jpg" alt="Chidiogo Mbama" width={280} height={280} className="w-full h-full object-cover"/>
                  </div>
                  <div style={{ position:"absolute", zIndex:-1, top:"-12px", right:"-12px", width:"calc(100% + 24px)", height:"calc(100% + 24px)", borderRadius:"50%", border:"2px solid rgba(219,39,119,0.20)" }}/>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.28em", color:"#DB2777", marginBottom:12 }}>
                Looking to collaborate?
              </p>
              <h2 className="font-serif font-bold text-neutral-900"
                style={{ fontSize:"clamp(2rem,5vw,3rem)", marginBottom:12 }}>
                Let&apos;s Work Together
              </h2>
              <p style={{ fontSize:11, color:"#9CA3AF", textTransform:"uppercase", letterSpacing:"0.18em", marginBottom:36 }}>
                To see more of my work, visit my socials
              </p>

              <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
                {[
                  { href:`mailto:${siteConfig.email}`, icon:<Mail size={17}/>, bg:"#DB2777", label:"Email",    value: siteConfig.email,      hColor:"#DB2777" },
                  { href: siteConfig.socials.linkedin, icon:<Linkedin size={17}/>, bg:"#0077B5", label:"LinkedIn", value:"chidiogo-mbama-153630270", hColor:"#0077B5", ext:true },
                  { href: siteConfig.socials.github,   icon:<Github size={17}/>,   bg:"#24292F", label:"GitHub",   value:"bbgayda",  hColor:"#24292F", ext:true },
                  { href:`tel:${siteConfig.phone}`, icon:<Phone size={17}/>, bg:"#DB2777", label:"Phone",   value: siteConfig.phone },
                  { icon:<MapPin size={17}/>, bg:"#FCE7F3", iconColor:"#DB2777", label:"Location", value: siteConfig.location },
                ].map((item, i) => (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:16 }}>
                    {item.href ? (
                      <a href={item.href} {...(item.ext?{target:"_blank",rel:"noopener noreferrer"}:{})}
                        style={{ display:"flex", alignItems:"center", gap:16, textDecoration:"none" }}
                        className="group">
                        <div style={{ width:44, height:44, background: item.bg || "#DB2777", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"white" }}>
                          {item.icon}
                        </div>
                        <div>
                          <p style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.18em", color:"#9CA3AF" }}>{item.label}</p>
                          <p style={{ fontWeight:600, color:"#111827", fontSize:14, transition:"color .2s" }}
                            onMouseEnter={e=>(e.currentTarget.style.color=item.hColor||"#DB2777")}
                            onMouseLeave={e=>(e.currentTarget.style.color="#111827")}>
                            {item.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <>
                        <div style={{ width:44, height:44, background: item.bg, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color: item.iconColor || "white" }}>
                          {item.icon}
                        </div>
                        <div>
                          <p style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.18em", color:"#9CA3AF" }}>{item.label}</p>
                          <p style={{ fontWeight:600, color:"#111827", fontSize:14 }}>{item.value}</p>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </FadeInUp>
          </div>

          {/* Contact form */}
          <FadeInUp delay={0.2}>
            <div className="max-w-2xl mx-auto">
              <div style={{ background:"linear-gradient(145deg,#FDF2F8,#FFF0F7)", borderRadius:24, padding:"clamp(28px,5vw,48px)" }}>
                <h3 className="font-serif font-bold text-neutral-900" style={{ fontSize:"1.5rem", marginBottom:28 }}>Send a Message</h3>

                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div key="success" initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }}
                      style={{ textAlign:"center", padding:"48px 0" }}>
                      <CheckCircle2 size={52} style={{ margin:"0 auto 16px", color:"#22C55E" }}/>
                      <h4 style={{ fontSize:"1.2rem", fontWeight:700, color:"#111827", marginBottom:8 }}>Message Sent!</h4>
                      <p style={{ color:"#6B7280", fontSize:14, marginBottom:28 }}>Thank you for reaching out. I&apos;ll get back to you soon.</p>
                      <button onClick={() => setStatus("idle")} className="btn-outline">Send Another</button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                      onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:20 }} noValidate>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label style={{ display:"block", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.18em", color:"#6B7280", marginBottom:8 }}>Name <span style={{ color:"#EF4444" }}>*</span></label>
                          <input type="text" value={formData.name} onChange={e=>setFormData({...formData,name:e.target.value})} className="form-input" placeholder="Your name"/>
                          {errors.name && <p style={{ marginTop:4, fontSize:12, color:"#EF4444", display:"flex", alignItems:"center", gap:4 }}><AlertCircle size={11}/>{errors.name}</p>}
                        </div>
                        <div>
                          <label style={{ display:"block", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.18em", color:"#6B7280", marginBottom:8 }}>Email <span style={{ color:"#EF4444" }}>*</span></label>
                          <input type="email" value={formData.email} onChange={e=>setFormData({...formData,email:e.target.value})} className="form-input" placeholder="your@email.com"/>
                          {errors.email && <p style={{ marginTop:4, fontSize:12, color:"#EF4444", display:"flex", alignItems:"center", gap:4 }}><AlertCircle size={11}/>{errors.email}</p>}
                        </div>
                      </div>

                      <div>
                        <label style={{ display:"block", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.18em", color:"#6B7280", marginBottom:8 }}>Subject</label>
                        <input type="text" value={formData.subject} onChange={e=>setFormData({...formData,subject:e.target.value})} className="form-input" placeholder="What's this about?"/>
                      </div>

                      <div>
                        <label style={{ display:"block", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.18em", color:"#6B7280", marginBottom:8 }}>Message <span style={{ color:"#EF4444" }}>*</span></label>
                        <textarea rows={5} value={formData.message} onChange={e=>setFormData({...formData,message:e.target.value})} className="form-input resize-none" placeholder="Tell me about your project..."/>
                        {errors.message && <p style={{ marginTop:4, fontSize:12, color:"#EF4444", display:"flex", alignItems:"center", gap:4 }}><AlertCircle size={11}/>{errors.message}</p>}
                      </div>

                      {status === "error" && (
                        <div style={{ display:"flex", alignItems:"center", gap:8, color:"#DC2626", fontSize:14, background:"#FEF2F2", padding:"12px 16px", borderRadius:12 }}>
                          <AlertCircle size={15}/> Failed to send. Please try again or email me directly.
                        </div>
                      )}

                      <button type="submit" disabled={status==="loading"} className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed">
                        {status === "loading"
                          ? <><Loader2 size={17} className="animate-spin"/> Sending...</>
                          : <>Send Message <Send size={15}/></>}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
