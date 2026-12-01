"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import { Button, Glass } from "glisse";
import profile from "@/content/profile.json";
import BentoContactFooter from "@/components/BentoContactFooter";
import Magnetic from "@/components/Magnetic";

const BASE_URL = "https://andriihuk.design";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.person.name,
  jobTitle: profile.person.role,
  url: BASE_URL,
  worksFor: profile.experience.map((exp) => ({
    "@type": "Organization",
    name: exp.company,
  })),
  hasCredential: profile.skills.map((skill) => ({
    "@type": "EducationalOccupationalCredential",
    name: skill,
  })),
};

export default function AboutPageClient() {
  const [activeExp, setActiveExp] = useState<number>(0);
  const [downloadState, setDownloadState] = useState<"idle" | "loading" | "success">("idle");
  const currentJob = profile.experience[activeExp];

  const handleDownload = () => {
    setDownloadState("loading");
    setTimeout(() => {
      setDownloadState("success");
      const link = document.createElement("a");
      link.href = profile.contact.cvPath;
      link.download = "Andrii-Huk_CV.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => setDownloadState("idle"), 3000);
    }, 1200);
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Bio */}
      <Glass
        variant="regular"
        className="glisse-card-surface"
        aria-labelledby="about-heading"
        style={{ marginBottom: 40 }}
      >
        <p className="label" style={{ marginBottom: 12 }}>About</p>
        <h1 id="about-heading">The craft behind the interface.</h1>
        <p style={{ maxWidth: 680, marginTop: 16, fontSize: 18, color: "var(--ink-2)", lineHeight: 1.6 }}>
          Product designer specialising in design systems, visual stability, and responsive engineering.
          I build products that feel obvious, lightweight, and fully accessible.
          My approach combines rigorous UX research with precision UI engineering, ensuring every pixel serves a purpose.
        </p>
      </Glass>

      {/* Experience */}
      <section aria-labelledby="exp-heading" style={{ marginBottom: 40 }}>
        <h2 id="exp-heading" style={{ marginBottom: 16 }}>{profile.sections.experienceTitle}</h2>
        <div className="expGrid">
          {/* Timeline Selector */}
          <Glass variant="regular" style={{ borderRadius: 24, padding: 16 }}>
            <p className="label" style={{ marginBottom: 10, padding: "0 8px" }}>
              {profile.sections.experienceEyebrow}
            </p>
            <div
              className="timelineList"
              role="tablist"
              aria-label="Experience timeline"
              style={{ gap: 8 }}
            >
              {profile.experience.map((exp, idx) => {
                const isActive = activeExp === idx;
                return (
                  <Glass
                    key={exp.company}
                    interactive
                    variant={isActive ? "clear" : "regular"}
                    tint={isActive ? "#2997ff" : undefined}
                    role="tab"
                    tabIndex={0}
                    aria-selected={isActive}
                    aria-controls="exp-detail-panel"
                    id={`exp-tab-${idx}`}
                    onClick={() => setActiveExp(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveExp(idx);
                      }
                    }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "110px 1fr",
                      gap: 16,
                      padding: "16px 20px",
                      borderRadius: 16,
                      textAlign: "left",
                      cursor: "pointer",
                      alignItems: "center",
                    }}
                  >
                    <span className="timelinePeriod">{exp.period}</span>
                    <div>
                      <div className="timelineRole">{exp.role}</div>
                      <div className="timelineCompany">{exp.company}</div>
                    </div>
                  </Glass>
                );
              })}
            </div>
          </Glass>

          {/* Detail Panel */}
          <Glass
            variant="regular"
            className="glisse-card-surface"
            id="exp-detail-panel"
            role="tabpanel"
            aria-labelledby={`exp-tab-${activeExp}`}
          >
            <div className="expDetail">
              <div>
                <p className="label" style={{ marginBottom: 6 }}>Career win</p>
                <h3>{currentJob.role} at {currentJob.company}</h3>
                <p style={{ marginTop: 10 }}>{currentJob.summary}</p>
              </div>

              <Glass
                variant="clear"
                tint="#30d158"
                style={{ padding: "16px 20px", borderRadius: 16 }}
              >
                <p className="label" style={{ marginBottom: 6, color: "var(--green)" }}>
                  Measurable impact
                </p>
                <p style={{ fontSize: 15, color: "var(--ink-2)", margin: 0 }}>
                  {currentJob.impact}
                </p>
              </Glass>

              <div>
                <p className="label" style={{ marginBottom: 8 }}>Accomplishments</p>
                <ul className="winsList" aria-label="Key accomplishments">
                  {currentJob.wins.map((win, i) => (
                    <li key={i}>{win}</li>
                  ))}
                </ul>
              </div>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                <p className="label" style={{ marginBottom: 8 }}>Tools &amp; Design Systems</p>
                <div className="tagList">
                  {currentJob.tools.map((t) => (
                    <Glass
                      key={t}
                      variant="clear"
                      style={{
                        borderRadius: 999,
                        padding: "5px 12px",
                        fontSize: 13,
                        fontWeight: 500,
                      }}
                    >
                      {t}
                    </Glass>
                  ))}
                </div>
                <div style={{ marginTop: 12, fontSize: 13, color: "var(--muted)", lineHeight: 1.5 }}>
                  <span style={{ fontWeight: 500, color: "var(--ink-2)" }}>Design System Engineering:</span>{" "}
                  Token management, component architecture, accessibility compliance, performance optimization.
                </div>
              </div>
            </div>
          </Glass>
        </div>
      </section>

      {/* Resume */}
      <section aria-labelledby="resume-heading" style={{ marginBottom: 40 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, gap: 16, flexWrap: "wrap" }}>
          <h2 id="resume-heading">In-browser résumé</h2>
          <Magnetic>
            <Button
              id="cv-download"
              variant="filled"
              size="lg"
              loading={downloadState === "loading"}
              tint={downloadState === "success" ? "#30d158" : undefined}
              icon={
                downloadState === "success" ? (
                  <Check stroke="currentColor" />
                ) : (
                  <Download stroke="currentColor" />
                )
              }
              onClick={handleDownload}
              aria-live="polite"
              aria-label={
                downloadState === "loading"
                  ? "Downloading CV..."
                  : downloadState === "success"
                  ? "CV downloaded"
                  : "Download CV as PDF"
              }
            >
              {downloadState === "loading"
                ? "Downloading…"
                : downloadState === "success"
                ? "Downloaded"
                : "Download PDF"}
            </Button>
          </Magnetic>
        </div>

        <Glass variant="regular" style={{ borderRadius: 24, padding: 40 }}>
          <header className="resumeHeader">
            <div>
              <h2 style={{ letterSpacing: "-0.03em" }}>{profile.person.name}</h2>
              <p style={{ fontSize: 17, fontWeight: 500, color: "var(--accent)", marginTop: 4 }}>
                {profile.person.role}
              </p>
            </div>
            <div className="resumeContact">
              <p>{profile.person.location}</p>
              <p>{profile.contact.email}</p>
              <p>andriihuk.design</p>
            </div>
          </header>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div className="resumeGrid">
              <span className="resumeSectionTitle">Experience</span>
              <div className="resumeExpList">
                {profile.experience.map((exp) => (
                  <div key={exp.company} className="resumeRole">
                    <h4>{exp.role}</h4>
                    <div className="roleMeta">
                      <span>{exp.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.period}</span>
                    </div>
                    <p style={{ fontSize: 14, marginBottom: 8 }}>{exp.summary}</p>
                    <ul aria-label={`Achievements at ${exp.company}`}>
                      {exp.wins.map((w, i) => <li key={i}>{w}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <hr style={{ border: 0, borderTop: "1px solid var(--border)" }} />

            <div className="resumeGrid">
              <span className="resumeSectionTitle">Design &amp; Engineering Stack</span>
              <div>
                <p className="label" style={{ marginBottom: 8 }}>Product &amp; UX</p>
                <div className="tagList" style={{ marginBottom: 16 }}>
                  {profile.skills.slice(0, 7).map((skill) => (
                    <Glass
                      key={skill}
                      variant="clear"
                      style={{ borderRadius: 999, padding: "5px 12px", fontSize: 13, fontWeight: 500 }}
                    >
                      {skill}
                    </Glass>
                  ))}
                </div>

                <p className="label" style={{ marginBottom: 8 }}>Technical Stack</p>
                <div className="tagList" style={{ marginBottom: 16 }}>
                  {profile.skills.slice(7, 13).map((skill) => (
                    <Glass
                      key={skill}
                      variant="clear"
                      style={{ borderRadius: 999, padding: "5px 12px", fontSize: 13, fontWeight: 500 }}
                    >
                      {skill}
                    </Glass>
                  ))}
                </div>

                <p className="label" style={{ marginBottom: 8 }}>Design Systems</p>
                <div className="tagList">
                  {profile.skills.slice(13).map((skill) => (
                    <Glass
                      key={skill}
                      variant="clear"
                      style={{ borderRadius: 999, padding: "5px 12px", fontSize: 13, fontWeight: 500 }}
                    >
                      {skill}
                    </Glass>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Glass>
      </section>

      <BentoContactFooter profile={profile} />
    </main>
  );
}
