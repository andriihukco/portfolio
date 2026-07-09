import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import profile from "@/content/profile.json";
import BentoContactFooter from "@/components/BentoContactFooter";
import Magnetic from "@/components/Magnetic";

const BASE_URL = "https://andriihuk.design";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Product design case studies by Andrii Huk — design systems, UX redesigns, and conversion optimisation with real, measurable results.",
  alternates: { canonical: `${BASE_URL}/work` },
  openGraph: {
    title: "Work & Case Studies — Andrii Huk",
    description:
      "Design systems, UX redesigns, and conversion optimisation. Real projects with measurable results.",
    url: `${BASE_URL}/work`,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Work", item: `${BASE_URL}/work` },
  ],
};

export default function WorkArchive() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main>
        {/* Header */}
        <section
          className="card"
          style={{ marginBottom: "32px" }}
          aria-labelledby="archive-heading"
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <Magnetic>
              <Link href="/" className="backLink" aria-label="Back to home">
                <ArrowLeft size={15} aria-hidden="true" />
                Back
              </Link>
            </Magnetic>
            <span className="label" style={{ marginBottom: 0 }}>Case studies</span>
          </div>
          <h1 id="archive-heading" style={{ fontSize: "clamp(28px, 4.5vw, 52px)", marginBottom: "12px" }}>
            Selected design deep-dives.
          </h1>
          <p style={{ maxWidth: "560px" }}>
            Product architectures, conversion flow optimisations, and accessibility audits — each one verified with real metrics.
          </p>
        </section>

        {/* Projects */}
        <div
          className="workGrid"
          role="list"
          aria-label="Case study list"
          style={{ marginBottom: "32px" }}
        >
          {profile.projects.map((project) => (
            <article key={project.slug} className="workCard" role="listitem">
              <div className="workCardHeader">
                <span className="label">{project.type}</span>
                <Magnetic>
                  <Link
                    href={`/work/${project.slug}`}
                    className="iconBtn"
                    aria-label={`Open case study: ${project.title}`}
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </Magnetic>
              </div>
              <h2 style={{ fontSize: "22px", marginTop: "8px" }}>{project.title}</h2>
              <p style={{ marginTop: "8px" }}>{project.summary}</p>
              <div
                style={{ borderTop: "1px solid var(--border)", paddingTop: "16px", marginTop: "auto" }}
              >
                <p className="label" style={{ marginBottom: "8px" }}>Results</p>
                <div className="tagList">
                  {project.metrics.map((m) => (
                    <span
                      key={m}
                      className="tag"
                      style={{
                        background: "rgba(52, 199, 89, 0.06)",
                        borderColor: "rgba(52, 199, 89, 0.2)",
                        color: "var(--green)",
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}

          {/* Standards card */}
          <article className="workCard" role="listitem">
            <p className="label" style={{ marginBottom: "10px" }}>Standards applied</p>
            <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>WCAG 2.1 AA &amp; heuristics</h2>
            <p>
              Every layout benchmarked against WCAG 2.1 AA contrast ratios, 44 px minimum touch targets, and offline fallback states.
            </p>
            <div className="tagList" style={{ marginTop: "20px" }}>
              {profile.heuristics.slice(0, 5).map((h) => (
                <span className="tag" key={h}>{h}</span>
              ))}
            </div>
          </article>
        </div>

        <BentoContactFooter profile={profile} />
      </main>
    </>
  );
}
