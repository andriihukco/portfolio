import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Layers3 } from "lucide-react";
import profile from "@/content/profile.json";
import BentoContactFooter from "@/components/BentoContactFooter";
import Magnetic from "@/components/Magnetic";

export default function WorkArchive() {
  return (
    <main style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
      {/* Archive Header Card */}
      <section className="bentoCard" style={{ display: "flex", flexDirection: "column", gap: "16px" }} aria-labelledby="archive-title">
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Magnetic>
            <Link href="/" className="backLink" aria-label="Go back to Home">
              <ArrowLeft size={16} />
              <span>Back</span>
            </Link>
          </Magnetic>
          <span className="kicker" style={{ marginBottom: 0 }}>Case Studies Archive</span>
        </div>
        <h1 id="archive-title" style={{ fontSize: "clamp(32px, 5vw, 54px)", marginBottom: 0 }}>Selected Design Deep-Dives.</h1>
        <p style={{ maxWidth: "640px" }}>
          A scannable catalog of product architectures, conversion flow optimizations, and accessibility audits.
        </p>
      </section>

      {/* Case Studies Grid */}
      <section className="bentoGrid" aria-label="Selected work list">
        {profile.projects.map((project) => (
          <article key={project.slug} className="bentoCard span-2" style={{ minHeight: "260px" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span className="kicker">{project.type}</span>
                <Magnetic>
                  <Link href={`/work/${project.slug}`} className="iconButton" aria-label={`Read case study: ${project.title}`}>
                    <ArrowUpRight size={18} />
                  </Link>
                </Magnetic>
              </div>
              <h2 style={{ fontSize: "28px", marginBottom: "10px" }}>{project.title}</h2>
              <p style={{ marginBottom: "20px" }}>{project.summary}</p>
            </div>
            
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px", marginTop: "auto" }}>
              <span className="kicker" style={{ fontSize: "9px", color: "var(--muted)" }}>Proven Results</span>
              <div className="detailTags" style={{ marginTop: "8px" }}>
                {project.metrics.map((metric) => (
                  <span key={metric} style={{ background: "rgba(28, 155, 104, 0.05)", borderColor: "rgba(28, 155, 104, 0.2)", color: "var(--accent-green)" }}>
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}

        {/* Dynamic Micro-Metric Block */}
        <article className="bentoCard span-2" style={{ background: "linear-gradient(135deg, var(--panel), var(--glow-blue))" }}>
          <div>
            <Layers3 size={32} style={{ color: "var(--accent-blue)", marginBottom: "16px" }} />
            <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>Heuristics and Standards</h2>
            <p>
              Every layout is benchmarked against WCAG 2.1 AA screen-reader contrast ratios, 44px minimum touch targets, and offline fallback state sync.
            </p>
          </div>
          <div className="detailTags" style={{ marginTop: "24px" }}>
            {profile.heuristics.slice(0, 5).map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
        </article>
      </section>

      {/* Shared Bento Contact Footer */}
      <BentoContactFooter profile={profile} />
    </main>
  );
}
