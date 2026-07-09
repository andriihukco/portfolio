"use client";

import { useState } from "react";
import { Check, Download, Loader2 } from "lucide-react";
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

  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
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
      <section className="card" aria-labelledby="about-heading" style={{ marginBottom: "40px" }}>
        <p className="label" style={{ marginBottom: "12px" }}>About</p>
        <h1 id="about-heading">The craft behind the interface.</h1>
        <p style={{ maxWidth: "680px", marginTop: "16px", fontSize: "18px", color: "var(--ink-2)" }}>
          Product designer specialising in design systems, visual stability, and responsive engineering.
          I build products that feel obvious, lightweight, and fully accessible.
        </p>
      </section>

      {/* Experience */}
      <section aria-labelledby="exp-heading" style={{ marginBottom: "40px" }}>
        <h2 id="exp-heading" style={{ marginBottom: "16px" }}>{profile.sections.experienceTitle}</h2>
        <div className="expGrid">
          {/* Timeline Selector */}
          <div className="card" style={{ padding: "16px" }}>
            <p className="label" style={{ marginBottom: "8px", padding: "0 8px" }}>
              {profile.sections.experienceEyebrow}
            </p>
            <div
              className="timelineList"
              role="tablist"
              aria-label="Experience timeline"
            >
              {profile.experience.map((exp, idx) => (
                <button
                  key={exp.company}
                  className={`timelineBtn ${activeExp === idx ? "active" : ""}`}
                  onClick={() => setActiveExp(idx)}
                  type="button"
                  role="tab"
                  aria-selected={activeExp === idx}
                  aria-controls="exp-detail-panel"
                  id={`exp-tab-${idx}`}
                >
                  <span className="timelinePeriod">{exp.period}</span>
                  <div>
                    <div className="timelineRole">{exp.role}</div>
                    <div className="timelineCompany">{exp.company}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Detail Panel */}
          <div
            className="card"
            id="exp-detail-panel"
            role="tabpanel"
            aria-labelledby={`exp-tab-${activeExp}`}
          >
            <div className="expDetail">
              <div>
                <p className="label" style={{ marginBottom: "6px" }}>Career win</p>
                <h3>{currentJob.role} at {currentJob.company}</h3>
                <p style={{ marginTop: "10px" }}>{currentJob.summary}</p>
              </div>

              <div className="impactBlock">
                <p className="label" style={{ marginBottom: "6px", color: "var(--green)" }}>
                  Measurable impact
                </p>
                <p style={{ fontSize: "15px", color: "var(--ink-2)", margin: 0 }}>
                  {currentJob.impact}
                </p>
              </div>

              <div>
                <p className="label" style={{ marginBottom: "8px" }}>Accomplishments</p>
                <ul className="winsList" aria-label="Key accomplishments">
                  {currentJob.wins.map((win, i) => (
                    <li key={i}>{win}</li>
                  ))}
                </ul>
              </div>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
                <p className="label" style={{ marginBottom: "8px" }}>Tools applied</p>
                <div className="tagList">
                  {currentJob.tools.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume */}
      <section aria-labelledby="resume-heading" style={{ marginBottom: "40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 id="resume-heading">In-browser résumé</h2>
          <Magnetic>
            <a
              id="cv-download"
              href={profile.contact.cvPath}
              onClick={handleDownload}
              className="btn btn-primary"
              style={downloadState === "success" ? { background: "var(--green)", borderColor: "var(--green)" } : {}}
              aria-live="polite"
              aria-label={
                downloadState === "loading" ? "Downloading CV..." :
                downloadState === "success" ? "CV downloaded" :
                "Download CV as PDF"
              }
            >
              {downloadState === "loading" && <Loader2 className="spinner" size={15} aria-hidden="true" />}
              {downloadState === "success" && <Check size={15} aria-hidden="true" />}
              {downloadState === "idle" && <Download size={15} aria-hidden="true" />}
              <span>
                {downloadState === "loading" ? "Downloading…" :
                 downloadState === "success" ? "Downloaded" :
                 "Download PDF"}
              </span>
            </a>
          </Magnetic>
        </div>

        <div className="resumePreview">
          <header className="resumeHeader">
            <div>
              <h2 style={{ letterSpacing: "-0.03em" }}>{profile.person.name}</h2>
              <p style={{ fontSize: "17px", fontWeight: 500, color: "var(--accent)", marginTop: "4px" }}>
                {profile.person.role}
              </p>
            </div>
            <div className="resumeContact">
              <p>{profile.person.location}</p>
              <p>{profile.contact.email}</p>
              <p>andriihuk.design</p>
            </div>
          </header>

          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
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
                    <p style={{ fontSize: "14px", marginBottom: "8px" }}>{exp.summary}</p>
                    <ul aria-label={`Achievements at ${exp.company}`}>
                      {exp.wins.map((w, i) => <li key={i}>{w}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <hr style={{ border: 0, borderTop: "1px solid var(--border)" }} />

            <div className="resumeGrid">
              <span className="resumeSectionTitle">Toolbox</span>
              <div className="tagList">
                {profile.skills.map((skill) => (
                  <span className="tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <BentoContactFooter profile={profile} />
    </main>
  );
}
