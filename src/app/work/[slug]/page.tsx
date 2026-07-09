import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ChevronRight } from "lucide-react";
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
      <main style={{ display: "flex", flexDirection: "column", gap: "48px" }}>

        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/" className="backLink">Home</Link>
          <ChevronRight size={13} aria-hidden="true" style={{ color: "var(--border-strong)" }} />
          <Link href="/work" className="backLink">Work</Link>
          <ChevronRight size={13} aria-hidden="true" style={{ color: "var(--border-strong)" }} />
          <span>{project.title}</span>
        </nav>

        <div className="caseLayout">

          {/* Sidebar */}
          <aside className="caseSidebar" aria-label="Table of contents">
            <Magnetic>
              <Link href="/work" className="backLink">
                <ArrowLeft size={15} aria-hidden="true" />
                Back to work
              </Link>
            </Magnetic>

            <nav className="caseNav" aria-label="Page sections">
              <a href="#hook">Overview</a>
              <a href="#problem">Problem</a>
              <a href="#exploration">Exploration</a>
              <a href="#solution">Solution</a>
              <a href="#results">Results</a>
            </nav>

            <div
              style={{
                padding: "14px 16px",
                borderRadius: "var(--radius)",
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <p className="label" style={{ marginBottom: "4px" }}>Role</p>
              <strong style={{ fontSize: "14px" }}>UX Designer</strong>
            </div>

            {/* CTA in sidebar */}
            <Magnetic>
              <Link
                href="/contact"
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
                aria-label="Hire Andrii for your next project"
              >
                Hire me
              </Link>
            </Magnetic>
          </aside>

          {/* Content */}
          <div className="caseContent">

            {/* 1 — Overview */}
            <article id="hook" className="caseSection">
              <p className="label" style={{ marginBottom: "12px" }}>Overview</p>
              <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", marginBottom: "16px" }}>{project.hook}</h1>
              <p style={{ fontSize: "17px", maxWidth: "640px" }}>{project.summary}</p>

              <div className="caseMetaGrid">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="caseMetaItem">
                    <span>Result {idx + 1}</span>
                    <strong>{m}</strong>
                  </div>
                ))}
              </div>
            </article>

            {/* 2 — Problem */}
            <article id="problem" className="caseSection card" style={{ borderLeft: "3px solid var(--red)" }}>
              <p className="label" style={{ marginBottom: "10px", color: "var(--red)" }}>Problem</p>
              <h2 style={{ marginBottom: "14px" }}>The friction point</h2>
              <p>{project.problem}</p>

              <div
                style={{
                  marginTop: "20px",
                  padding: "16px 20px",
                  borderRadius: "var(--radius)",
                  background: "rgba(255, 59, 48, 0.04)",
                  borderLeft: "3px solid var(--red)",
                }}
              >
                <p className="label" style={{ marginBottom: "6px", color: "var(--red)" }}>Core constraint</p>
                <p style={{ fontSize: "14px", margin: 0 }}>
                  Maintain security and rendering speed while eliminating drop-off points.
                </p>
              </div>
            </article>

            {/* 3 — Exploration */}
            <article id="exploration" className="caseSection">
              <p className="label" style={{ marginBottom: "10px" }}>Process</p>
              <h2 style={{ marginBottom: "14px" }}>Auditing &amp; prototyping</h2>
              <p style={{ marginBottom: "24px" }}>{project.exploration}</p>

              <div
                style={{
                  background: "var(--surface)",
                  border: "1px dashed var(--border-strong)",
                  borderRadius: "var(--radius)",
                  padding: "24px",
                }}
              >
                <h4 style={{ marginBottom: "12px" }}>Audit findings</h4>
                <ul className="winsList">
                  <li>8 duplicate modal containers abandoned native focus structure.</li>
                  <li>Mobile touch targets at 28 px — below the 44 px Nielsen threshold.</li>
                  <li>Inline validation fired only on submit, causing error-rate spikes.</li>
                </ul>
              </div>
            </article>

            {/* 4 — Solution */}
            <article id="solution" className="caseSection">
              <p className="label" style={{ marginBottom: "10px", color: "var(--accent)" }}>Solution</p>
              <h2 style={{ marginBottom: "14px" }}>The final UI</h2>
              <p style={{ marginBottom: "28px" }}>{project.solution}</p>

              <BeforeAfterSlider
                beforeLabel="Before — audited wireframe"
                afterLabel="After — production UI"
              />
            </article>

            {/* 5 — Results */}
            <article id="results" className="caseSection">
              <p className="label" style={{ marginBottom: "10px", color: "var(--green)" }}>Results</p>
              <h2 style={{ marginBottom: "20px" }}>Measurable impact</h2>

              <div className="resultGrid">
                {project.results.map((result, idx) => (
                  <div key={idx} className="resultBadge">
                    <strong>{project.metrics[idx] ?? "✓"}</strong>
                    <span>{result}</span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "flex-start",
                  padding: "18px 20px",
                  borderRadius: "var(--radius)",
                  background: "rgba(52, 199, 89, 0.05)",
                  border: "1px solid rgba(52, 199, 89, 0.2)",
                  marginTop: "8px",
                }}
              >
                <CheckCircle2
                  size={20}
                  style={{ color: "var(--green)", flexShrink: 0, marginTop: "2px" }}
                  aria-hidden="true"
                />
                <p style={{ fontSize: "14px", margin: 0, color: "var(--ink-2)" }}>
                  Verified via Hotjar heatmaps, conversion analytics, and usability screen-recordings.
                </p>
              </div>
            </article>

          </div>
        </div>

        <BentoContactFooter profile={profile} />
      </main>
    </>
  );
}
