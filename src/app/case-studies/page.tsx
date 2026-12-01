import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Glass } from "glisse";
import { supabase } from "@/lib/supabase";

interface CaseStudy {
  id: string;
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
  published: boolean;
  created_at: string;
  updated_at: string;
}

const accentHexMap: Record<string, string> = {
  blue: "#2997ff",
  red: "#ff453a",
  green: "#30d158",
  purple: "#bf5af2",
  orange: "#ff9f0a",
};

async function getCaseStudies() {
  const { data, error } = await supabase
    .from("case_studies")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching case studies:", error);
    return [];
  }

  return (data || []) as CaseStudy[];
}

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();

  return (
    <main className="case-studies-shell">
      <Glass variant="regular" className="glisse-card-surface">
        <p className="label" style={{ marginBottom: 10 }}>Archive</p>
        <h1 style={{ fontSize: "clamp(28px, 4.5vw, 52px)", marginBottom: 12 }}>Case Studies</h1>
        <p style={{ maxWidth: 600 }}>
          In-depth looks at design problems, solutions, and results
        </p>
      </Glass>

      {caseStudies.length === 0 ? (
        <Glass
          variant="regular"
          className="glisse-card-surface"
          style={{ textAlign: "center", padding: "56px 32px" }}
        >
          <p style={{ marginBottom: 20 }}>No case studies published yet.</p>
          <Link href="/work" className="glisse-link-cta">
            <Glass interactive tint="#2997ff" className="glisse-cta-pill">
              <span>Explore selected work</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Glass>
          </Link>
        </Glass>
      ) : (
        <div className="case-studies-grid">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
          ))}
        </div>
      )}
    </main>
  );
}

function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const tint = accentHexMap[caseStudy.accent] ?? "#2997ff";

  return (
    <Link href={`/case-studies/${caseStudy.slug}`} style={{ display: "block", textDecoration: "none" }}>
      <Glass
        interactive
        variant="regular"
        style={{
          borderRadius: 24,
          padding: 32,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
          <div>
            <span className="label">{caseStudy.type}</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 30px)", marginTop: 8 }}>{caseStudy.title}</h2>
          </div>
          <Glass
            variant="clear"
            tint={tint}
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            <ArrowUpRight size={18} />
          </Glass>
        </div>

        <p>{caseStudy.summary}</p>

        <div className="tagList" style={{ marginTop: 4 }}>
          {caseStudy.metrics.map((metric, index) => (
            <Glass
              key={index}
              variant="clear"
              tint={tint}
              style={{
                borderRadius: 999,
                padding: "5px 12px",
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              {metric}
            </Glass>
          ))}
        </div>

        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          {new Date(caseStudy.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </Glass>
    </Link>
  );
}
