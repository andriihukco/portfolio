import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Glass } from "glisse";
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
        <Glass
          variant="regular"
          className="glisse-card-surface"
          style={{ marginBottom: 32 }}
          aria-labelledby="archive-heading"
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <Magnetic>
              <Link href="/" className="glisse-link-cta" aria-label="Back to home">
                <Glass
                  interactive
                  style={{
                    borderRadius: 999,
                    padding: "7px 14px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Back</span>
                </Glass>
              </Link>
            </Magnetic>
            <span className="label" style={{ marginBottom: 0 }}>Case studies</span>
          </div>
          <h1 id="archive-heading" style={{ fontSize: "clamp(28px, 4.5vw, 52px)", marginBottom: 12 }}>
            Selected design deep-dives.
          </h1>
          <p style={{ maxWidth: 560 }}>
            Product architectures, conversion flow optimisations, and accessibility audits — each one verified with real metrics.
          </p>
        </Glass>

        {/* Projects */}
        <div
          className="workGrid"
          role="list"
          aria-label="Case study list"
          style={{ marginBottom: 32 }}
        >
          {profile.projects.map((project) => (
            <Glass
              key={project.slug}
              variant="regular"
              role="listitem"
              style={{
                borderRadius: 24,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div className="workCardHeader">
                <span className="label">{project.type}</span>
                <Magnetic>
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`Open case study: ${project.title}`}
                  >
                    <Glass
                      interactive
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Glass>
                  </Link>
                </Magnetic>
              </div>
              <h2 style={{ fontSize: 22, marginTop: 8 }}>{project.title}</h2>
              <p style={{ marginTop: 8 }}>{project.summary}</p>
              <div
                style={{ borderTop: "1px solid var(--border)", paddingTop: 16, marginTop: "auto" }}
              >
                <p className="label" style={{ marginBottom: 8 }}>Results</p>
                <div className="tagList">
                  {project.metrics.map((m) => (
                    <Glass
                      key={m}
                      variant="clear"
                      tint="#30d158"
                      style={{
                        borderRadius: 999,
                        padding: "5px 12px",
                        fontSize: 13,
                        fontWeight: 500,
                      }}
                    >
                      {m}
                    </Glass>
                  ))}
                </div>
              </div>
            </Glass>
          ))}

          {/* Standards card */}
          <Glass
            variant="regular"
            role="listitem"
            style={{
              borderRadius: 24,
              padding: 32,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <p className="label" style={{ marginBottom: 10 }}>Standards applied</p>
            <h2 style={{ fontSize: 20, marginBottom: 10 }}>WCAG 2.1 AA &amp; heuristics</h2>
            <p>
              Every layout benchmarked against WCAG 2.1 AA contrast ratios, 44 px minimum touch targets, and offline fallback states.
            </p>
            <div className="tagList" style={{ marginTop: 20 }}>
              {profile.heuristics.slice(0, 5).map((h) => (
                <Glass
                  key={h}
                  variant="clear"
                  style={{
                    borderRadius: 999,
                    padding: "5px 12px",
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                >
                  {h}
                </Glass>
              ))}
            </div>
          </Glass>
        </div>

        <BentoContactFooter profile={profile} />
      </main>
    </>
  );
}
