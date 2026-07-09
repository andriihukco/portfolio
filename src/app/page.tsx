import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import profile from "@/content/profile.json";
import BentoContactFooter from "@/components/BentoContactFooter";
import Magnetic from "@/components/Magnetic";
import LocationTimeWidget from "@/components/LocationTimeWidget";

const BASE_URL = "https://andriihuk.design";

export const metadata: Metadata = {
  alternates: { canonical: BASE_URL },
  openGraph: { url: BASE_URL },
};

/* ─── Structured Data ─── */
const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.person.name,
    jobTitle: profile.person.role,
    url: BASE_URL,
    description: profile.person.headline,
    knowsAbout: profile.skills,
    hasCreativeWork: profile.projects.map((p) => ({
      "@type": "CreativeWork",
      name: p.title,
      description: p.summary,
      url: `${BASE_URL}/work/${p.slug}`,
    })),
  },
};

export default function Home() {
  const marqueeItems = [...profile.testimonials, ...profile.testimonials];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      <main>
        <div className="homeGrid">

          {/* ── Hero ── */}
          <article className="cell-hero" aria-labelledby="hero-heading">
            <p className="heroKicker">{profile.person.role}</p>
            <h1 id="hero-heading" className="heroTitle">{profile.person.headline}</h1>
            <div className="heroBody">
              {profile.person.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="heroActions">
              <Magnetic>
                <Link className="btn btn-primary" href="/contact">
                  <Mail size={16} aria-hidden="true" />
                  {profile.microcopy.openEmail}
                </Link>
              </Magnetic>
              <Magnetic>
                <Link className="btn" href="/work">
                  {profile.microcopy.lookAround}
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  className="btn"
                  href={profile.contact.cvPath}
                  download="Andrii-Huk_CV.pdf"
                  aria-label="Download Andrii Huk CV as PDF"
                >
                  Download CV
                </a>
              </Magnetic>
            </div>
          </article>

          {/* ── Profile ── */}
          <article className="cell-profile" aria-label="Profile summary">
            <div className="avatarMark" aria-hidden="true">AH</div>
            <div>
              <p className="profileHandle">@{profile.person.handle}</p>
              <p className="profileLocation">{profile.person.location}</p>
            </div>
            <div className="profileSpacer" />
            <Magnetic>
              <Link className="iconBtn" href="/about" aria-label="Read full bio and CV">
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Magnetic>
          </article>

          {/* ── Time Widget ── */}
          <div className="cell-time">
            <LocationTimeWidget />
          </div>

          {/* ── Stats ── */}
          <article className="cell-stats" aria-label="Key metrics">
            <p className="label" style={{ marginBottom: "6px" }}>Metrics</p>
            <dl className="statsList">
              {profile.stats.map((stat) => (
                <div className="statRow" key={stat.label}>
                  <dt className="statLabel">{stat.label}</dt>
                  <dd className="statValue">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </article>

          {/* ── Selected Work ── */}
          <section className="cell-work" aria-labelledby="work-heading">
            <div className="sectionHeader">
              <div>
                <p className="label">{profile.sections.selectedWorkEyebrow}</p>
                <h2 id="work-heading" className="cellTitle" style={{ marginTop: "4px" }}>
                  {profile.sections.selectedWorkTitle}
                </h2>
              </div>
              <Link href="/work" className="btn btn-sm" aria-label="View all case studies">
                View all
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <nav className="projectList" aria-label="Selected projects">
              {profile.projects.map((project) => (
                <Link
                  href={`/work/${project.slug}`}
                  key={project.slug}
                  className="projectRow"
                  aria-label={`${project.title} — ${project.type}`}
                >
                  <span className={`projectAccent projectAccent-${project.accent}`} aria-hidden="true" />
                  <div className="projectRowBody">
                    <p className="projectRowType">{project.type}</p>
                    <p className="projectRowTitle">{project.title}</p>
                    <p className="projectRowSummary">{project.summary}</p>
                    <div className="projectMetrics" aria-label="Project metrics">
                      {project.metrics.slice(0, 2).map((m) => (
                        <span className="projectMetric" key={m}>{m}</span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="projectRowArrow" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </section>

          {/* ── Heuristics ── */}
          <article className="cell-heuristics" aria-labelledby="heuristics-heading">
            <p className="label">{profile.sections.usabilityEyebrow}</p>
            <h2 id="heuristics-heading" className="cellTitle" style={{ marginTop: "4px", marginBottom: "4px" }}>
              {profile.sections.usabilityTitle}
            </h2>
            <div className="tagList" role="list" aria-label="Nielsen heuristics applied">
              {profile.heuristics.slice(0, 6).map((item) => (
                <span className="tag" key={item} role="listitem">{item}</span>
              ))}
              <span className="tag tag-outline" aria-label="4 more heuristics">+4 more</span>
            </div>
          </article>

          {/* ── Skills ── */}
          <article className="cell-skills" aria-labelledby="skills-heading">
            <p className="label">Core capabilities</p>
            <h2 id="skills-heading" className="cellTitle" style={{ marginTop: "4px", marginBottom: "4px" }}>
              {profile.sections.skillsTitle}
            </h2>
            <div className="tagList" role="list" aria-label="Skills and tools">
              {profile.skills.slice(0, 8).map((skill) => (
                <span className="tag" key={skill} role="listitem">{skill}</span>
              ))}
            </div>
          </article>

          {/* ── Testimonials ── */}
          <section className="cell-testimonials marqueeWrap" aria-label="Testimonials">
            <div className="marqueeTrack" aria-hidden="true">
              {marqueeItems.map((t, idx) => (
                <div className="testimonialCard" key={`${t.author}-${idx}`}>
                  <p className="testimonialQuote">&ldquo;{t.quote}&rdquo;</p>
                  <div className="testimonialAuthor">
                    <strong>{t.author}</strong>
                    <span>{t.role}, {t.company}</span>
                  </div>
                </div>
              ))}
            </div>
            {/* Accessible static version for screen readers */}
            <div className="sr-only">
              {profile.testimonials.map((t) => (
                <blockquote key={t.author}>
                  <p>{t.quote}</p>
                  <footer>{t.author}, {t.role} at {t.company}</footer>
                </blockquote>
              ))}
            </div>
          </section>

          {/* ── Footer ── */}
          <div className="cell-footer">
            <BentoContactFooter profile={profile} />
          </div>

        </div>
      </main>
    </>
  );
}
