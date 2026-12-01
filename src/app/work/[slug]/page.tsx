import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ChevronRight } from "lucide-react";
import { Glass } from "glisse";
import profile from "@/content/profile.json";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import BentoContactFooter from "@/components/BentoContactFooter";
import Magnetic from "@/components/Magnetic";

const BASE_URL = "https://andriihuk.design";

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return profile.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = profile.projects.find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.title} — Case Study`;
  const description = `${project.hook} ${project.summary} Key results: ${project.metrics.join(", ")}.`;
  const url = `${BASE_URL}/work/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.title} | Andrii Huk`,
      description,
      url,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Andrii Huk`,
      description,
    },
  };
}

export default async function CaseStudy({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = profile.projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Work", item: `${BASE_URL}/work` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${BASE_URL}/work/${slug}` },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.hook,
    description: project.summary,
    author: {
      "@type": "Person",
      name: profile.person.name,
      url: BASE_URL,
    },
    publisher: {
      "@type": "Person",
      name: profile.person.name,
    },
    url: `${BASE_URL}/work/${slug}`,
    keywords: [project.type, ...profile.skills.slice(0, 5)].join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <main style={{ display: "flex", flexDirection: "column", gap: 48 }}>

        {/* Breadcrumb */}
        <Glass
          variant="regular"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            alignSelf: "flex-start",
            borderRadius: 999,
            padding: "8px 16px",
          }}
        >
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="backLink">Home</Link>
            <ChevronRight size={13} aria-hidden="true" style={{ color: "var(--border-strong)" }} />
            <Link href="/work" className="backLink">Work</Link>
            <ChevronRight size={13} aria-hidden="true" style={{ color: "var(--border-strong)" }} />
            <span>{project.title}</span>
          </nav>
        </Glass>

        <div className="caseLayout">

          {/* Sidebar */}
          <aside className="caseSidebar" aria-label="Table of contents">
            <Magnetic>
              <Link href="/work" className="glisse-link-cta">
                <Glass
                  interactive
                  style={{
                    borderRadius: 999,
                    padding: "8px 14px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Back to work</span>
                </Glass>
              </Link>
            </Magnetic>

            <Glass variant="regular" style={{ borderRadius: 20, padding: 18 }}>
              <nav className="caseNav" aria-label="Page sections">
                <a href="#hook">Overview</a>
                <a href="#problem">Problem</a>
                <a href="#exploration">Exploration</a>
                <a href="#solution">Solution</a>
                <a href="#results">Results</a>
              </nav>
            </Glass>

            <Glass variant="regular" style={{ padding: "14px 16px", borderRadius: 16 }}>
              <p className="label" style={{ marginBottom: 4 }}>Role</p>
              <strong style={{ fontSize: 14 }}>UX Designer</strong>
            </Glass>

            {/* CTA in sidebar */}
            <Magnetic>
              <Link
                href="/contact"
                className="glisse-link-cta"
                style={{ width: "100%" }}
                aria-label="Hire Andrii for your next project"
              >
                <Glass
                  interactive
                  tint="#2997ff"
                  className="glisse-cta-pill"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Hire me
                </Glass>
              </Link>
            </Magnetic>
          </aside>

          {/* Content */}
          <div className="caseContent">

            {/* 1 — Overview */}
            <article id="hook" className="caseSection">
              <p className="label" style={{ marginBottom: 12 }}>Overview</p>
              <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", marginBottom: 16 }}>{project.hook}</h1>
              <p style={{ fontSize: 17, maxWidth: 640 }}>{project.summary}</p>

              <div className="caseMetaGrid">
                {project.metrics.map((m, idx) => (
                  <Glass
                    key={idx}
                    variant="regular"
                    style={{ padding: "18px 20px", borderRadius: 16 }}
                  >
                    <span className="label" style={{ display: "block", marginBottom: 4 }}>
                      Result {idx + 1}
                    </span>
                    <strong style={{ fontSize: 17 }}>{m}</strong>
                  </Glass>
                ))}
              </div>
            </article>

            {/* 2 — Problem */}
            <article id="problem" className="caseSection">
              <Glass
                variant="regular"
                tint="#ff453a"
                style={{ borderRadius: 24, padding: 32 }}
              >
                <p className="label" style={{ marginBottom: 10, color: "var(--red)" }}>Problem</p>
                <h2 style={{ marginBottom: 14 }}>The friction point</h2>
                <p>{project.problem}</p>

                <Glass
                  variant="clear"
                  tint="#ff453a"
                  style={{
                    marginTop: 20,
                    padding: "16px 20px",
                    borderRadius: 16,
                  }}
                >
                  <p className="label" style={{ marginBottom: 6, color: "var(--red)" }}>Core constraint</p>
                  <p style={{ fontSize: 14, margin: 0 }}>
                    Maintain security and rendering speed while eliminating drop-off points.
                  </p>
                </Glass>
              </Glass>
            </article>

            {/* 3 — Exploration */}
            <article id="exploration" className="caseSection">
              <p className="label" style={{ marginBottom: 10 }}>Process</p>
              <h2 style={{ marginBottom: 14 }}>Auditing &amp; prototyping</h2>
              <p style={{ marginBottom: 24 }}>{project.exploration}</p>

              <Glass
                variant="regular"
                style={{ borderRadius: 20, padding: 24 }}
              >
                <h3 style={{ fontSize: 17, marginBottom: 12 }}>Audit findings</h3>
                <ul className="winsList">
                  <li>8 duplicate modal containers abandoned native focus structure.</li>
                  <li>Mobile touch targets at 28 px — below the 44 px Nielsen threshold.</li>
                  <li>Inline validation fired only on submit, causing error-rate spikes.</li>
                </ul>
              </Glass>
            </article>

            {/* 4 — Solution */}
            <article id="solution" className="caseSection">
              <p className="label" style={{ marginBottom: 10, color: "var(--accent)" }}>Solution</p>
              <h2 style={{ marginBottom: 14 }}>The final UI</h2>
              <p style={{ marginBottom: 28 }}>{project.solution}</p>

              <BeforeAfterSlider
                beforeLabel="Before — audited wireframe"
                afterLabel="After — production UI"
              />
            </article>

            {/* 5 — Results */}
            <article id="results" className="caseSection">
              <p className="label" style={{ marginBottom: 10, color: "var(--green)" }}>Results</p>
              <h2 style={{ marginBottom: 20 }}>Measurable impact</h2>

              <div className="resultGrid">
                {project.results.map((result, idx) => (
                  <Glass
                    key={idx}
                    variant="regular"
                    tint="#30d158"
                    style={{ borderRadius: 20, padding: 24, textAlign: "center" }}
                  >
                    <strong
                      style={{
                        fontSize: 30,
                        color: "var(--green)",
                        display: "block",
                        marginBottom: 6,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {project.metrics[idx] ?? "✓"}
                    </strong>
                    <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 500 }}>
                      {result}
                    </span>
                  </Glass>
                ))}
              </div>

              <Glass
                variant="regular"
                tint="#30d158"
                style={{
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                  padding: "18px 20px",
                  borderRadius: 16,
                  marginTop: 8,
                }}
              >
                <CheckCircle2
                  size={20}
                  style={{ color: "var(--green)", flexShrink: 0, marginTop: 2 }}
                  aria-hidden="true"
                />
                <p style={{ fontSize: 14, margin: 0, color: "var(--ink-2)" }}>
                  Verified via Hotjar heatmaps, conversion analytics, and usability screen-recordings.
                </p>
              </Glass>
            </article>

          </div>
        </div>

        <BentoContactFooter profile={profile} />
      </main>
    </>
  );
}
