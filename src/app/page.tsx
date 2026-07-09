import Link from "next/link";
import { ArrowUpRight, Layers3, Mail, Sparkles } from "lucide-react";
import profile from "@/content/profile.json";
import BentoContactFooter from "@/components/BentoContactFooter";
import Magnetic from "@/components/Magnetic";
import LocationTimeWidget from "@/components/LocationTimeWidget";

export default function Home() {
  // Duplicate testimonials to achieve seamless infinite marquee loop
  const marqueeItems = [...profile.testimonials, ...profile.testimonials];

  return (
    <main className="bentoGrid">
      {/* Hero Section Card */}
      <article className="bentoCard heroCard span-3 row-2">
        <span className="kicker">{profile.person.role}</span>
        <h1>{profile.person.headline}</h1>
        <div className="introLines" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {profile.person.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="heroActions">
          <Magnetic>
            <Link className="button primary" href="/contact">
              <Mail size={18} aria-hidden="true" />
              {profile.microcopy.openEmail}
            </Link>
          </Magnetic>
          <Magnetic>
            <Link className="button" href="/work">
              {profile.microcopy.lookAround}
            </Link>
          </Magnetic>
        </div>
      </article>

      {/* Profile/Avatar Bento Card */}
      <article className="bentoCard avatarCard">
        <div className="avatarCircle" aria-hidden="true">
          AH
        </div>
        <div>
          <h3>@{profile.person.handle}</h3>
          <p>{profile.person.location}</p>
        </div>
        <Magnetic>
          <Link className="iconButton" href="/about" aria-label="Read full bio and CV">
            <ArrowUpRight size={18} />
          </Link>
        </Magnetic>
      </article>

      {/* Location · Time Widget */}
      <div className="span-2">
        <LocationTimeWidget />
      </div>

      {/* Interactive Stats Block */}
      <article className="bentoCard statsCard">
        <span className="kicker">Metrics achieved</span>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                borderBottom: "1px solid var(--border)",
                paddingBottom: "8px",
              }}
            >
              <strong style={{ fontSize: "28px", color: "var(--ink)" }}>{stat.value}</strong>
              <span style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 500 }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </article>

      {/* Selected Work Grid Card */}
      <section className="bentoCard span-2 row-2" aria-labelledby="work-title">
        <div className="projectGrid">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <span className="kicker">{profile.sections.selectedWorkEyebrow}</span>
              <h2 id="work-title">{profile.sections.selectedWorkTitle}</h2>
            </div>
            <Layers3 size={24} aria-hidden="true" style={{ color: "var(--muted)" }} />
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
            {profile.projects.map((project) => (
              <Link
                href={`/work/${project.slug}`}
                key={project.slug}
                className={`projectItem ${project.accent}`}
              >
                <div className="projectItemHeader">
                  <span>{project.type}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
                <h4>{project.title}</h4>
                <p>{project.summary}</p>
                <div className="projectMetricsList">
                  {project.metrics.slice(0, 2).map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Heuristics Checklist Block */}
      <article className="bentoCard span-2">
        <div>
          <span className="kicker">{profile.sections.usabilityEyebrow}</span>
          <h2>{profile.sections.usabilityTitle}</h2>
        </div>
        <div className="detailTags" style={{ marginTop: "16px" }}>
          {profile.heuristics.slice(0, 6).map((item) => (
            <span key={item}>{item}</span>
          ))}
          <span style={{ background: "transparent", border: "1px dashed var(--border)" }}>+4 more standards</span>
        </div>
      </article>

      {/* Skills / Stack Block */}
      <article className="bentoCard span-2">
        <div>
          <span className="kicker">Core Capabilities</span>
          <h2>{profile.sections.skillsTitle}</h2>
        </div>
        <div className="detailTags" style={{ marginTop: "16px" }}>
          {profile.skills.slice(0, 7).map((skill) => (
            <span key={skill} style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <Sparkles size={12} style={{ color: "var(--accent-blue)" }} />
              {skill}
            </span>
          ))}
        </div>
      </article>

      {/* Testimonials Marquee Block */}
      <section className="testimonialsSection span-4" aria-label="Testimonials and Recommendations">
        <div className="marqueeContainer">
          {marqueeItems.map((testimonial, idx) => (
            <div className="testimonialCard" key={`${testimonial.author}-${idx}`}>
              <p>“{testimonial.quote}”</p>
              <div className="testimonialAuthor">
                <strong>{testimonial.author}</strong>
                <span>{testimonial.role}, {testimonial.company}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bento Contact Footer (Full Width Footer Span) */}
      <div className="span-4" style={{ marginTop: "20px" }}>
        <BentoContactFooter profile={profile} />
      </div>
    </main>
  );
}
