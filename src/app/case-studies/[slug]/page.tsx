import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Glass } from "glisse";
import profile from "@/content/profile.json";

interface CaseStudy {
  title: string;
  slug: string;
  type: string;
  summary: string;
  accent: string;
  metrics: string[];
  hook: string;
  problem: string;
  exploration: string;
  solution: string;
  results: string[];
}

function getCaseStudy(slug: string): CaseStudy | undefined {
  return profile.projects.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${caseStudy.title} | Case Study`,
    description: caseStudy.summary,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  const accentColors = {
    blue: "var(--accent)",
    red: "var(--red)",
    green: "var(--green)",
    purple: "var(--accent)",
    orange: "var(--red)",
  };

  const accentTint =
    caseStudy.accent === "red" || caseStudy.accent === "orange"
      ? "#ff453a"
      : caseStudy.accent === "green"
      ? "#30d158"
      : "#2997ff";

  return (
    <main>
      <div className="caseLayout">
        <aside className="caseSidebar">
          <Link href="/case-studies" className="glisse-link-cta">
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
              <span>Back to case studies</span>
            </Glass>
          </Link>

          <Glass variant="regular" style={{ borderRadius: 20, padding: 18 }}>
            <nav className="caseNav" aria-label="Case study sections">
              <Link href="#context">Context</Link>
              <Link href="#problem">Problem</Link>
              <Link href="#exploration">Exploration</Link>
              <Link href="#solution">Solution</Link>
              <Link href="#results">Results</Link>
              <Link href="#specs">Design Specs</Link>
            </nav>
          </Glass>

          <Glass variant="regular" style={{ borderRadius: 20, padding: 20 }}>
            <h4 className="caseMetaTitle">Project Details</h4>
            <div className="caseMetaList">
              <div className="caseMetaItem" style={{ padding: 0, background: "none", border: "none" }}>
                <span className="caseMetaLabel">Type</span>
                <span className="caseMetaValue">{caseStudy.type}</span>
              </div>
              <div className="caseMetaItem" style={{ padding: 0, background: "none", border: "none" }}>
                <span className="caseMetaLabel">Accent</span>
                <span
                  className="caseMetaColor"
                  style={{ backgroundColor: accentColors[caseStudy.accent as keyof typeof accentColors] }}
                />
              </div>
            </div>
          </Glass>
        </aside>

        <article className="caseContent">
          <Glass variant="regular" className="glisse-card-surface">
            <header className="caseHeader" style={{ marginBottom: 0 }}>
              <div className="caseKicker">
                <span className="caseType">{caseStudy.type}</span>
                <span
                  className="caseAccentDot"
                  style={{ backgroundColor: accentColors[caseStudy.accent as keyof typeof accentColors] }}
                />
              </div>

              <h1 className="caseTitle">{caseStudy.title}</h1>
              <p className="caseSummary">{caseStudy.summary}</p>

              <div className="caseMetrics">
                {caseStudy.metrics.map((metric, index) => (
                  <Glass
                    key={index}
                    variant="clear"
                    tint={accentTint}
                    style={{
                      borderRadius: 999,
                      padding: "6px 14px",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {metric}
                  </Glass>
                ))}
              </div>
            </header>
          </Glass>

          <Glass variant="regular" id="context" className="caseSection glisse-card-surface">
            <h2 className="caseSectionTitle">Context</h2>
            <p className="caseHook">{caseStudy.hook}</p>
          </Glass>

          <Glass variant="regular" id="problem" className="caseSection glisse-card-surface">
            <h2 className="caseSectionTitle">The Problem</h2>
            <p>{caseStudy.problem}</p>
          </Glass>

          <Glass variant="regular" id="exploration" className="caseSection glisse-card-surface">
            <h2 className="caseSectionTitle">Exploration</h2>
            <p>{caseStudy.exploration}</p>
          </Glass>

          <Glass variant="regular" id="solution" className="caseSection glisse-card-surface">
            <h2 className="caseSectionTitle">The Solution</h2>
            <p>{caseStudy.solution}</p>
          </Glass>

          <section id="results" className="caseSection">
            <h2 className="caseSectionTitle">Results</h2>
            <div className="resultGrid">
              {caseStudy.results.map((result, index) => (
                <Glass
                  key={index}
                  variant="regular"
                  tint="#30d158"
                  style={{ borderRadius: 20, padding: 24, textAlign: "center" }}
                >
                  <strong style={{ fontSize: 18, color: "var(--green)", display: "block" }}>
                    {result}
                  </strong>
                </Glass>
              ))}
            </div>
          </section>

          <section id="specs" className="caseSection">
            <h2 className="caseSectionTitle">Design System Specs</h2>
            <div className="specsGrid">
              <Glass variant="regular" style={{ borderRadius: 20, padding: 20 }}>
                <h3 className="specTitle">Typography</h3>
                <div className="specContent">
                  <div className="specItem">
                    <span className="specLabel">Headings</span>
                    <span className="specValue">Inter/SF Pro</span>
                  </div>
                  <div className="specItem">
                    <span className="specLabel">Body</span>
                    <span className="specValue">Inter 17px</span>
                  </div>
                  <div className="specItem">
                    <span className="specLabel">Code</span>
                    <span className="specValue">JetBrains Mono</span>
                  </div>
                </div>
              </Glass>

              <Glass variant="regular" style={{ borderRadius: 20, padding: 20 }}>
                <h3 className="specTitle">Colors</h3>
                <div className="specContent">
                  <div className="specItem">
                    <span className="specLabel">Primary</span>
                    <span
                      className="specColorSwatch"
                      style={{ backgroundColor: accentColors[caseStudy.accent as keyof typeof accentColors] }}
                    />
                  </div>
                  <div className="specItem">
                    <span className="specLabel">Background</span>
                    <span className="specColorSwatch" style={{ backgroundColor: "var(--bg)" }} />
                  </div>
                  <div className="specItem">
                    <span className="specLabel">Surface</span>
                    <span className="specColorSwatch" style={{ backgroundColor: "var(--surface)" }} />
                  </div>
                </div>
              </Glass>

              <Glass variant="regular" style={{ borderRadius: 20, padding: 20 }}>
                <h3 className="specTitle">Spacing</h3>
                <div className="specContent">
                  <div className="specItem">
                    <span className="specLabel">Grid</span>
                    <span className="specValue">12px</span>
                  </div>
                  <div className="specItem">
                    <span className="specLabel">Container</span>
                    <span className="specValue">1080px</span>
                  </div>
                  <div className="specItem">
                    <span className="specLabel">Padding</span>
                    <span className="specValue">24px</span>
                  </div>
                </div>
              </Glass>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
