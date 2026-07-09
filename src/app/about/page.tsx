"use client";

import { useState } from "react";
import { Check, Download, Loader2, Sparkles } from "lucide-react";
import profile from "@/content/profile.json";
import BentoContactFooter from "@/components/BentoContactFooter";
import Magnetic from "@/components/Magnetic";


export default function AboutPage() {
  const [activeExp, setActiveExp] = useState<number>(0);
  const [downloadState, setDownloadState] = useState<"idle" | "loading" | "success">("idle");

  const currentJob = profile.experience[activeExp];

  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setDownloadState("loading");
    
    // Simulate tracking download success
    setTimeout(() => {
      setDownloadState("success");
      // Trigger actual download after tracking simulation
      const link = document.createElement("a");
      link.href = profile.contact.cvPath;
      link.download = "Andrii-Huk_CV.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Reset back to idle after 3 seconds
      setTimeout(() => {
        setDownloadState("idle");
      }, 3000);
    }, 1200);
  };

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: "45px" }}>
      {/* Intro Bio Card */}
      <section className="bentoCard" style={{ display: "flex", flexDirection: "column", gap: "16px" }} aria-labelledby="about-title">
        <span className="kicker">About Andrii</span>
        <h1 id="about-title" style={{ fontSize: "clamp(32px, 5vw, 54px)", marginBottom: 0 }}>The Craft Behind the Interface.</h1>
        <p style={{ maxWidth: "760px", fontSize: "18px" }}>
          I am a Product Designer specializing in design systems, visual stability, and responsive engineering. 
          I build products that feel obvious, lightweight, and fully accessible.
        </p>
      </section>

      {/* Interactive Timeline & CareerWins Bento Panel */}
      <section aria-label="Interactive Employment History">
        <h2 style={{ marginBottom: "20px" }}>{profile.sections.experienceTitle}</h2>
        <div className="bentoGrid">
          
          {/* Vertical Timeline Picker */}
          <div className="bentoCard span-2" style={{ gap: "16px" }}>
            <span className="kicker">{profile.sections.experienceEyebrow}</span>
            <div className="experienceList">
              {profile.experience.map((exp, idx) => (
                <button
                  key={exp.company}
                  className={`timelineItem ${activeExp === idx ? "activeTimeline" : ""}`}
                  style={{
                    borderLeft: activeExp === idx ? "4px solid var(--accent-blue)" : "1px solid transparent",
                    background: activeExp === idx ? "var(--panel-hover)" : undefined,
                  }}
                  onClick={() => setActiveExp(idx)}
                  type="button"
                >
                  <span className="period">{exp.period}</span>
                  <div>
                    <strong>{exp.role}</strong>
                    <div className="comp">{exp.company}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Details Reveal Block */}
          <article className="bentoCard span-2" style={{ background: "linear-gradient(135deg, var(--panel), rgba(52,87,255,0.02))" }}>
            <div>
              <span className="kicker" style={{ color: "var(--accent-blue)" }}>Career Win Deep-Dive</span>
              <h3 style={{ fontSize: "24px", margin: "8px 0 12px" }}>{currentJob.role} at {currentJob.company}</h3>
              <p style={{ marginBottom: "20px" }}>{currentJob.summary}</p>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", borderLeft: "3px solid var(--accent-green)", paddingLeft: "16px", marginBottom: "20px" }}>
                <span className="kicker" style={{ fontSize: "9px", color: "var(--accent-green)", marginBottom: 0 }}>Measurable Impact</span>
                <p style={{ fontSize: "14px", margin: 0, fontWeight: 500, color: "var(--ink)" }}>
                  {currentJob.impact}
                </p>
              </div>

              {/* Wins List */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span className="kicker" style={{ fontSize: "9px" }}>Major Accomplishments</span>
                <ul style={{ listStyleType: "square", paddingLeft: "18px", color: "var(--muted)", fontSize: "13px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {currentJob.wins.map((win, index) => (
                    <li key={index}>{win}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tools list */}
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px", marginTop: "24px" }}>
              <span className="kicker" style={{ fontSize: "9px" }}>Tools Applied</span>
              <div className="detailTags" style={{ marginTop: "8px" }}>
                {currentJob.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* In-Browser Resume Preview Section */}
      <section aria-labelledby="resume-title">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 id="resume-title">In-Browser Resume</h2>
          
          <Magnetic>
            <a
              id="cv-download"
              href={profile.contact.cvPath}
              onClick={handleDownload}
              className="button primary"
              style={{
                transition: "all 0.3s ease",
                backgroundColor: downloadState === "success" ? "var(--accent-green)" : undefined,
                borderColor: downloadState === "success" ? "var(--accent-green)" : undefined,
              }}
              aria-live="polite"
            >
              {downloadState === "loading" && <Loader2 className="spinner" size={16} />}
              {downloadState === "success" && <Check size={16} />}
              {downloadState === "idle" && <Download size={16} />}
              <span>
                {downloadState === "loading" && "Tracking..."}
                {downloadState === "success" && "Downloaded!"}
                {downloadState === "idle" && "Download PDF"}
              </span>
            </a>
          </Magnetic>
        </div>

        {/* Polished Resume Preview */}
        <div className="resumePreview">
          <header className="resumeHeader">
            <div>
              <h2>{profile.person.name}</h2>
              <p style={{ fontSize: "18px", fontWeight: 600, color: "var(--accent-blue)", marginTop: "4px" }}>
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
            
            {/* Experience Block */}
            <div className="resumeGrid">
              <span className="resumeSectionTitle">Experience</span>
              <div className="resumeExperienceList">
                {profile.experience.map((exp) => (
                  <div key={exp.company} className="resumeRoleBlock">
                    <h4>{exp.role}</h4>
                    <div className="resumeRoleBlock roleMeta">
                      <span>{exp.company}</span>
                      <span>•</span>
                      <span>{exp.period}</span>
                    </div>
                    <p style={{ fontSize: "14px", marginBottom: "8px" }}>{exp.summary}</p>
                    <ul>
                      {exp.wins.map((w, idx) => (
                        <li key={idx}>{w}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <hr style={{ border: 0, borderTop: "1px solid var(--border)" }} />

            {/* Skills Block */}
            <div className="resumeGrid">
              <span className="resumeSectionTitle">Toolbox</span>
              <div className="detailTags">
                {profile.skills.map((skill) => (
                  <span key={skill} style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <Sparkles size={11} style={{ color: "var(--accent-blue)" }} />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Shared Bento Contact Footer */}
      <BentoContactFooter profile={profile} />
    </main>
  );
}
