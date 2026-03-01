"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Award, ChevronLeft, ChevronRight, Briefcase, Wrench, Calendar } from "lucide-react";
import { getProjectBySlug, getProjectNavigation, projects } from "@/lib/projectData";
import ProjectCard from "@/components/ProjectCard";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/AnimatedSection";

export default function ProjectPage() {
  const params  = useParams();
  const slug    = params.slug as string;
  const project = getProjectBySlug(slug);
  const nav     = getProjectNavigation(slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background:"#FDF2F8" }}>
        <div className="text-center px-6">
          <h1 className="font-serif font-bold text-neutral-900 text-4xl mb-4">Project Not Found</h1>
          <p className="text-neutral-500 mb-8">The project you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/#projects" className="btn-primary"><ArrowLeft size={16}/> Back to Projects</Link>
        </div>
      </div>
    );
  }

  const related = projects.filter(p => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      {/* ── Hero  — soft blush #FDF2F8 */}
      <section style={{ background:"linear-gradient(145deg,#FDF2F8,#FFF0F7)", paddingTop:64, paddingBottom:64 }}>
        <div className="section-padding">
          <Link href="/#projects"
            style={{ display:"inline-flex", alignItems:"center", gap:8, color:"#DB2777", fontWeight:600, fontSize:14, textDecoration:"none", marginBottom:40, transition:"gap .2s" }}
            onMouseEnter={e=>(e.currentTarget.style.gap="16px")}
            onMouseLeave={e=>(e.currentTarget.style.gap="8px")}>
            <ArrowLeft size={16}/> Back to Projects
          </Link>

          <FadeInUp>
            <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", gap:12, marginBottom:16 }}>
              <span style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.22em", color:"#DB2777" }}>{project.category}</span>
              {project.award && (
                <span style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"4px 12px", background:"#FEF3C7", color:"#92400E", fontSize:12, fontWeight:700, borderRadius:9999 }}>
                  <Award size={12}/>{project.award}
                </span>
              )}
            </div>
            <h1 className="font-serif font-bold text-neutral-900" style={{ fontSize:"clamp(2.2rem,6vw,4rem)", marginBottom:16, lineHeight:1.1 }}>
              {project.title}
            </h1>
            <p style={{ fontSize:"1.1rem", color:"#4B5563", maxWidth:640, lineHeight:1.75 }}>{project.brief}</p>
          </FadeInUp>
        </div>
      </section>

      {/* Divider */}
      <div className="divider-warm"/>

      {/* ── Overview cards — white */}
      <section style={{ background:"white", paddingTop:56, paddingBottom:56 }}>
        <div className="section-padding">
          <StaggerContainer className="grid sm:grid-cols-3 gap-5">
            {[
              { icon:<Briefcase size={16}/>, label:"Role",     value: project.role },
              { icon:<Wrench    size={16}/>, label:"Tools",    value: project.tools.join(", ") },
              { icon:<Calendar  size={16}/>, label: project.period ? "Period" : "Category", value: project.period || project.category },
            ].map(item => (
              <StaggerItem key={item.label}>
                <div style={{ background:"white", borderRadius:20, padding:24, textAlign:"center", boxShadow:"0 4px 30px rgba(219,39,119,0.10)", border:"1px solid #FCE7F3" }}>
                  <div style={{ width:36, height:36, background:"#FDF2F8", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px", color:"#DB2777" }}>{item.icon}</div>
                  <p style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.22em", color:"#9CA3AF", marginBottom:6 }}>{item.label}</p>
                  <p style={{ fontWeight:600, color:"#111827", fontSize:14 }}>{item.value}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Key Metric — deep rose #9D174D */}
      {project.keyMetric && (
        <section style={{ background:"linear-gradient(135deg,#9D174D,#DB2777)", paddingTop:64, paddingBottom:64 }}>
          <div className="section-padding">
            <FadeInUp>
              <div style={{ textAlign:"center" }}>
                <p style={{ fontSize:"clamp(4rem,12vw,8rem)", fontFamily:"Georgia,serif", fontWeight:700, color:"white", lineHeight:1, marginBottom:12 }}>{project.keyMetric}</p>
                <p style={{ color:"rgba(255,255,255,0.72)", fontSize:"1.1rem" }}>{project.keyMetricLabel}</p>
              </div>
            </FadeInUp>
          </div>
        </section>
      )}

      {/* ── Challenge — soft blush #FCE7F3 */}
      <section style={{ background:"#FCE7F3", paddingTop:80, paddingBottom:80 }}>
        <div className="section-padding" style={{ maxWidth:700 }}>
          <FadeInUp>
            <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.25em", color:"#DB2777", marginBottom:12 }}>01</p>
            <h2 className="font-serif font-bold text-neutral-900" style={{ fontSize:"clamp(1.6rem,4vw,2.5rem)", marginBottom:24 }}>The Challenge</h2>
            <p style={{ color:"#374151", lineHeight:1.8, fontSize:"1.05rem" }}>{project.challenge}</p>
          </FadeInUp>
        </div>
      </section>

      {/* ── Process — dark rose #831843 */}
      <section style={{ background:"#831843", paddingTop:80, paddingBottom:80 }}>
        <div className="section-padding" style={{ maxWidth:700 }}>
          <FadeInUp>
            <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.25em", color:"#F9A8D4", marginBottom:12 }}>02</p>
            <h2 className="font-serif font-bold text-white" style={{ fontSize:"clamp(1.6rem,4vw,2.5rem)", marginBottom:40 }}>The Process</h2>
          </FadeInUp>
          <div style={{ display:"flex", flexDirection:"column", gap:32 }}>
            {project.process.map((step, i) => (
              <FadeInUp key={step.step} delay={i * 0.1}>
                <div style={{ display:"flex", gap:20 }}>
                  <div style={{ flexShrink:0, width:36, height:36, borderRadius:"50%", background:"linear-gradient(135deg,#DB2777,#EC4899)", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:700, fontSize:14 }}>{i+1}</div>
                  <div>
                    <h3 style={{ fontWeight:700, color:"white", marginBottom:6 }}>{step.step}</h3>
                    <p style={{ color:"rgba(255,255,255,0.62)", fontSize:14, lineHeight:1.7 }}>{step.description}</p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Result — white */}
      <section style={{ background:"white", paddingTop:80, paddingBottom:80 }}>
        <div className="section-padding" style={{ maxWidth:700 }}>
          <FadeInUp>
            <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.25em", color:"#DB2777", marginBottom:12 }}>03</p>
            <h2 className="font-serif font-bold text-neutral-900" style={{ fontSize:"clamp(1.6rem,4vw,2.5rem)", marginBottom:24 }}>The Result</h2>
            <p style={{ color:"#374151", lineHeight:1.8, fontSize:"1.05rem" }}>{project.result}</p>
          </FadeInUp>
        </div>
      </section>

      {/* ── Insights — vibrant #DB2777 */}
      {project.insights && (
        <section style={{ background:"linear-gradient(135deg,#DB2777,#BE185D)", paddingTop:80, paddingBottom:80 }}>
          <div className="section-padding" style={{ maxWidth:700 }}>
            <FadeInUp>
              <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.25em", color:"rgba(255,255,255,0.65)", marginBottom:12 }}>Insights</p>
              <h2 className="font-serif font-bold text-white" style={{ fontSize:"clamp(1.6rem,4vw,2.5rem)", marginBottom:24 }}>Director&apos;s Notes</h2>
              <blockquote style={{ paddingLeft:24, borderLeft:"4px solid rgba(249,168,212,0.55)", color:"rgba(255,255,255,0.78)", lineHeight:1.8, fontStyle:"italic", fontSize:"1.1rem" }}>
                &ldquo;{project.insights}&rdquo;
              </blockquote>
            </FadeInUp>
          </div>
        </section>
      )}

      {/* ── Visual banner */}
      <section style={{ paddingTop:48, paddingBottom:48 }}>
        <div className="section-padding">
          <FadeInUp>
            <div className={`bg-gradient-to-br ${project.gradient}`}
              style={{ height:"clamp(180px,30vw,320px)", borderRadius:28, display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden", position:"relative" }}>
              <span style={{ position:"absolute", fontSize:"clamp(8rem,20vw,16rem)", fontFamily:"Georgia,serif", fontWeight:700, color:"rgba(255,255,255,0.1)", userSelect:"none", lineHeight:1 }}>{project.title.charAt(0)}</span>
              <p style={{ color:"rgba(255,255,255,0.50)", fontSize:"1rem", fontWeight:500, letterSpacing:"0.2em", textTransform:"uppercase", position:"relative" }}>Project Media Gallery</p>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ── Prev / Next — soft blush #FDF2F8 */}
      <section style={{ background:"#FDF2F8", paddingTop:48, paddingBottom:48 }}>
        <div className="section-padding">
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            {nav.previous ? (
              <Link href={`/projects/${nav.previous.slug}`}
                style={{ display:"flex", alignItems:"center", gap:12, color:"#374151", textDecoration:"none", transition:"color .2s" }}
                onMouseEnter={e=>(e.currentTarget.style.color="#DB2777")} onMouseLeave={e=>(e.currentTarget.style.color="#374151")}>
                <ChevronLeft size={20}/>
                <div>
                  <p style={{ fontSize:10, color:"#9CA3AF", textTransform:"uppercase", letterSpacing:"0.15em" }}>Previous</p>
                  <p style={{ fontWeight:600, fontSize:14 }}>{nav.previous.title}</p>
                </div>
              </Link>
            ) : <div/>}

            <Link href="/#projects" className="btn-outline" style={{ fontSize:13, padding:"8px 24px" }}>All Projects</Link>

            {nav.next ? (
              <Link href={`/projects/${nav.next.slug}`}
                style={{ display:"flex", alignItems:"center", gap:12, color:"#374151", textDecoration:"none", transition:"color .2s", textAlign:"right" }}
                onMouseEnter={e=>(e.currentTarget.style.color="#DB2777")} onMouseLeave={e=>(e.currentTarget.style.color="#374151")}>
                <div>
                  <p style={{ fontSize:10, color:"#9CA3AF", textTransform:"uppercase", letterSpacing:"0.15em" }}>Next</p>
                  <p style={{ fontWeight:600, fontSize:14 }}>{nav.next.title}</p>
                </div>
                <ChevronRight size={20}/>
              </Link>
            ) : <div/>}
          </div>
        </div>
      </section>

      {/* ── Related Projects — vibrant #BE185D */}
      <section style={{ background:"linear-gradient(145deg,#BE185D,#9D174D)", paddingTop:80, paddingBottom:80 }}>
        <div className="section-padding">
          <FadeInUp>
            <h2 className="font-serif font-bold text-white text-center" style={{ fontSize:"clamp(1.8rem,4vw,2.8rem)", marginBottom:48 }}>More Projects</h2>
          </FadeInUp>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {related.map(p => (
              <FadeInUp key={p.slug}>
                <ProjectCard project={p} variant="purple"/>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
