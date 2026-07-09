import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ChevronRight, Layers3 } from "lucide-react";
import profile from "@/content/profile.json";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import BentoContactFooter from "@/components/BentoContactFooter";
import Magnetic from "@/components/Magnetic";

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for optimal SSR performance
export async function generateStaticParams() {
  return profile.projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function CaseStudy({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = profile.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: "60px" }}>
      {/* Dynamic Navigation Indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "var(--muted)" }}>
        <Link href="/" className="backLink">Home</Link>
        <ChevronRight size={14} />
        <Link href="/work" className="backLink">Work</Link>
        <ChevronRight size={14} />
        <span style={{ color: "var(--ink)", fontWeight: 600 }}>{project.title}</span>
      </div>

      <div className="caseStudyLayout">
        
        {/* Sticky Table of Contents Sidebar */}
        <aside className="caseStudySidebar" aria-label="Table of contents">
          <Magnetic>
            <Link href="/work" className="backLink">
              <ArrowLeft size={16} />
              <span>Back to Archive</span>
            </Link>
          </Magnetic>
          
          <nav className="caseStudyNav">
            <a href="#hook">The Hook</a>
            <a href="#problem">The Problem</a>
            <a href="#exploration">Exploration</a>
            <a href="#solution">The Solution</a>
            <a href="#results">Results achieved</a>
          </nav>

          <div
            style={{
              padding: "16px",
              borderRadius: "12px",
              background: "rgba(52, 87, 255, 0.05)",
              border: "1px solid var(--border)",
              marginTop: "20px",
            }}
          >
            <span className="kicker" style={{ fontSize: "9px" }}>Role Played</span>
            <strong style={{ fontSize: "13px", display: "block", marginTop: "4px" }}>UX Designer</strong>
          </div>
        </aside>

        {/* Narrative Framework Content */}
        <section className="caseStudyContent" aria-label="UX Case Study Narrative">
          
          {/* 1. The Hook / TL;DR */}
          <article id="hook" className="caseStudySection">
            <span className="kicker">The Hook / TL;DR</span>
            <h1 style={{ lineHeight: 0.95, margin: "16px 0" }}>{project.hook}</h1>
            <p>{project.summary}</p>
            
            {/* Impact Metric Widgets */}
            <div className="caseStudyMetaGrid">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="caseStudyMetaItem">
                  <span>Metric {idx + 1}</span>
                  <strong>{m}</strong>
                </div>
              ))}
            </div>
          </article>

          {/* 2. The Problem */}
          <article id="problem" className="caseStudySection bentoCard">
            <span className="kicker" style={{ color: "var(--accent-red)" }}>The Friction Point</span>
            <h2 style={{ margin: "12px 0 16px" }}>The Problem</h2>
            <p>{project.problem}</p>
            
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                borderLeft: "3px solid var(--accent-red)",
                paddingLeft: "16px",
                marginTop: "16px",
              }}
            >
              <span className="kicker" style={{ fontSize: "9px", color: "var(--accent-red)" }}>Core Constraint</span>
              <p style={{ fontSize: "14px", margin: 0 }}>
                Maintain high security and fast page rendering speed while solving drop-off interfaces.
              </p>
            </div>
          </article>

          {/* 3. The Exploration */}
          <article id="exploration" className="caseStudySection">
            <span className="kicker">Process & Exploration</span>
            <h2 style={{ margin: "12px 0 16px" }}>Auditing & User Prototyping</h2>
            <p>{project.exploration}</p>
            
            {/* Auditing visual layout card */}
            <div
              style={{
                background: "var(--panel)",
                border: "1px dashed var(--border)",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <h4 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Layers3 size={18} style={{ color: "var(--accent-blue)" }} />
                Interface Audit Findings
              </h4>
              <ul style={{ listStyleType: "circle", paddingLeft: "20px", color: "var(--muted)", fontSize: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <li>Identified 8 duplicate modal containers that abandoned native focus structures.</li>
                <li>Touch-targets on mobile checkouts were 28px, failing Nielsen touch criteria.</li>
                <li>Inline field instructions were overly complex and caused validation error spikes.</li>
              </ul>
            </div>
          </article>

          {/* 4. The Solution */}
          <article id="solution" className="caseStudySection">
            <span className="kicker" style={{ color: "var(--accent-blue)" }}>The Solution</span>
            <h2 style={{ margin: "12px 0 16px" }}>The Final Interactive UI</h2>
            <p style={{ marginBottom: "28px" }}>{project.solution}</p>
            
            {/* Before/After Splitter Component Embed */}
            <div style={{ margin: "24px 0" }}>
              <BeforeAfterSlider
                beforeLabel="Prior Version (Audited Wireframe)"
                afterLabel="Polished UI (React Redesign)"
              />
            </div>
          </article>

          {/* 5. The Results */}
          <article id="results" className="caseStudySection">
            <span className="kicker" style={{ color: "var(--accent-green)" }}>Measurable Results</span>
            <h2 style={{ margin: "12px 0 16px" }}>Measurable UX Impact</h2>
            
            <div className="resultsList" style={{ margin: "24px 0" }}>
              {project.results.map((result, idx) => (
                <div key={idx} className="resultBadge">
                  <strong>{idx === 0 ? "100%" : idx === 1 ? "-60%" : "+40%"}</strong>
                  <span>{result}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                gap: "16px",
                alignItems: "center",
                padding: "20px",
                borderRadius: "16px",
                background: "rgba(28, 155, 104, 0.05)",
                border: "1px solid rgba(28, 155, 104, 0.15)",
              }}
            >
              <CheckCircle2 size={24} style={{ color: "var(--accent-green)", flexShrink: 0 }} />
              <p style={{ fontSize: "14px", margin: 0, color: "var(--ink)" }}>
                Verified via Hotjar heatmaps, conversion analytics, and usability screen-recordings.
              </p>
            </div>
          </article>

        </section>
      </div>

      {/* Shared Bento Contact Footer */}
      <BentoContactFooter profile={profile} />
    </main>
  );
}
