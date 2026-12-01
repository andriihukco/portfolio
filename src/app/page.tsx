import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Github, Linkedin, Figma } from "lucide-react";
import { Glass, Toolbar } from "glisse";
import profile from "@/content/profile.json";

const BASE_URL = "https://andriihuk.design";

export const metadata: Metadata = {
  alternates: { canonical: BASE_URL },
  openGraph: { url: BASE_URL },
};

export default function Home() {
  const socialToolbarItems = [
    profile.contact.socials.map((social) => ({
      label: social.name,
      href: social.url,
      target: "_blank",
      icon:
        social.name === "GitHub" ? (
          <Github stroke="currentColor" />
        ) : social.name === "LinkedIn" ? (
          <Linkedin stroke="currentColor" />
        ) : (
          <Figma stroke="currentColor" />
        ),
    })),
  ];

  return (
    <main className="awards-home" style={{ minHeight: "100vh" }}>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <Glass
            variant="regular"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              borderRadius: 999,
              padding: "8px 18px",
              marginBottom: 28,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            <span className="availability-dot" aria-hidden="true" />
            <span>{profile.person.availability}</span>
          </Glass>

          <h1 className="hero-title">
            <span className="title-line">Crafting digital</span>
            <span className="title-line title-highlight">excellence</span>
            <span className="title-line">through precision</span>
          </h1>

          <p className="hero-subtitle">
            20 years of human-computer interaction design distilled into interfaces that feel inevitable.
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="glisse-link-cta">
              <Glass
                interactive
                tint="#2997ff"
                className="glisse-cta-pill"
              >
                <Mail size={18} aria-hidden="true" />
                <span>Start a conversation</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Glass>
            </Link>
            <Link href="/work" className="glisse-link-cta">
              <Glass interactive variant="regular" className="glisse-cta-pill">
                <span>View selected work</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Glass>
            </Link>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="floating-elements" data-glisse-backdrop="">
            <div className="float-element float-1" />
            <div className="float-element float-2" />
            <div className="float-element float-3" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" aria-label="Key metrics">
        <div className="stats-grid">
          {profile.stats.map((stat, index) => (
            <Glass
              key={index}
              variant="regular"
              style={{
                borderRadius: 24,
                padding: "32px 24px",
                textAlign: "center",
              }}
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </Glass>
          ))}
        </div>
      </section>

      {/* Selected Work */}
      <section className="work-section">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">Selected Work</div>
            <h2 className="section-title">Crafted with intention</h2>
          </div>
          <Link href="/work" className="glisse-link-cta">
            <Glass
              interactive
              variant="regular"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                borderRadius: 999,
                padding: "10px 18px",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              <span>View all projects</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Glass>
          </Link>
        </div>

        <div className="work-grid">
          {profile.projects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              style={{ display: "block", textDecoration: "none", animationDelay: `${index * 100}ms` }}
            >
              <Glass
                interactive
                variant="regular"
                style={{
                  borderRadius: 24,
                  padding: 36,
                  minHeight: 280,
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  height: "100%",
                }}
              >
                <div className="work-card-content">
                  <div className="work-meta">
                    <span className="work-type">{project.type}</span>
                    <div className={`work-accent work-accent-${project.accent}`} />
                  </div>

                  <h3 className="work-title">{project.title}</h3>
                  <p className="work-description">{project.summary}</p>

                  <div className="work-metrics">
                    {project.metrics.slice(0, 2).map((metric, i) => (
                      <Glass
                        key={i}
                        variant="clear"
                        tint="#2997ff"
                        style={{
                          borderRadius: 999,
                          padding: "5px 12px",
                          fontSize: 12,
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {metric}
                      </Glass>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: 32,
                    right: 32,
                    color: "var(--accent)",
                  }}
                  aria-hidden="true"
                >
                  <ArrowUpRight size={22} />
                </div>
              </Glass>
            </Link>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy-section">
        <div className="philosophy-content">
          <div className="philosophy-eyebrow">Design Philosophy</div>
          <h2 className="philosophy-title">
            <span className="philosophy-line">Where complexity</span>
            <span className="philosophy-line philosophy-highlight">meets clarity</span>
          </h2>
          <p className="philosophy-text">
            Every pixel serves a purpose. Every interaction tells a story. I believe that the best design disappears — it becomes so natural that users forget they&apos;re using an interface at all.
          </p>

          <div className="philosophy-principles">
            {[
              { title: "Precision", desc: "Every element calibrated for maximum impact" },
              { title: "Clarity", desc: "Complex systems made intuitive through design" },
              { title: "Performance", desc: "Speed as a feature, not an afterthought" },
              { title: "Accessibility", desc: "Inclusive design that works for everyone" },
            ].map((principle, index) => (
              <Glass
                key={index}
                variant="regular"
                style={{
                  borderRadius: 20,
                  padding: "24px 28px",
                  display: "flex",
                  gap: 24,
                  alignItems: "flex-start",
                }}
              >
                <div className="principle-number">{String(index + 1).padStart(2, "0")}</div>
                <div className="principle-content">
                  <h3 className="principle-title">{principle.title}</h3>
                  <p className="principle-desc">{principle.desc}</p>
                </div>
              </Glass>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="expertise-section">
        <div className="expertise-header">
          <div className="expertise-eyebrow">Core Expertise</div>
          <h2 className="expertise-title">Mastery across disciplines</h2>
        </div>

        <div className="expertise-grid">
          <Glass
            variant="regular"
            tint="#2997ff"
            style={{
              gridColumn: "1 / -1",
              borderRadius: 24,
              padding: 36,
            }}
          >
            <Glass
              variant="clear"
              tint="#2997ff"
              style={{
                width: 72,
                height: 72,
                borderRadius: 18,
                display: "grid",
                placeItems: "center",
                marginBottom: 20,
                color: "var(--accent)",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 19l7-7 3 3-7-7-3-3z" />
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                <path d="M2 2l7.586 7.586" />
                <circle cx="11" cy="11" r="2" />
              </svg>
            </Glass>
            <h3 className="expertise-title">Product Strategy</h3>
            <p className="expertise-desc">
              Translating business objectives into user-centered design solutions that drive measurable results.
            </p>
          </Glass>

          <Glass variant="regular" style={{ borderRadius: 24, padding: 36 }}>
            <Glass
              variant="clear"
              tint="#2997ff"
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                display: "grid",
                placeItems: "center",
                marginBottom: 20,
                color: "var(--accent)",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
              </svg>
            </Glass>
            <h3 className="expertise-title">Design Systems</h3>
            <p className="expertise-desc">
              Scalable component libraries that ensure consistency across products and accelerate development.
            </p>
          </Glass>

          <Glass variant="regular" style={{ borderRadius: 24, padding: 36 }}>
            <Glass
              variant="clear"
              tint="#2997ff"
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                display: "grid",
                placeItems: "center",
                marginBottom: 20,
                color: "var(--accent)",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                <path d="M8.5 8.5v.01" />
                <path d="M16 16v.01" />
                <path d="M12 12v.01" />
              </svg>
            </Glass>
            <h3 className="expertise-title">Interaction Design</h3>
            <p className="expertise-desc">
              Micro-interactions and animations that delight users and communicate system state elegantly.
            </p>
          </Glass>

          <Glass variant="regular" style={{ borderRadius: 24, padding: 36 }}>
            <Glass
              variant="clear"
              tint="#2997ff"
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                display: "grid",
                placeItems: "center",
                marginBottom: 20,
                color: "var(--accent)",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 2.5-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
            </Glass>
            <h3 className="expertise-title">User Research</h3>
            <p className="expertise-desc">
              Data-driven insights that inform design decisions and validate hypotheses with real users.
            </p>
          </Glass>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="testimonials-header">
          <div className="testimonials-eyebrow">Recognition</div>
          <h2 className="testimonials-title">What leaders say</h2>
        </div>

        <div className="testimonials-grid">
          {profile.testimonials.map((testimonial, index) => (
            <Glass
              key={index}
              variant="regular"
              style={{ borderRadius: 24, padding: 36 }}
            >
              <div className="testimonial-quote">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="quote-icon" aria-hidden="true">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.01699C7.91242 16 7.01699 16.8954 7.01699 18L7.01699 21H2.01699L2.01699 14C2.01699 11.7909 3.80786 10 6.01699 10H15.017C17.2261 10 19.017 11.7909 19.017 14L19.017 21H14.017ZM8.01699 3C8.01699 1.89543 8.91242 1 10.017 1H13.017C14.1216 1 15.017 1.89543 15.017 3V10H10.017C8.91242 10 8.01699 9.10457 8.01699 8V3Z" />
                </svg>
                <p>{testimonial.quote}</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <div className="author-name">{testimonial.author}</div>
                  <div className="author-role">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </Glass>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <Glass
          variant="regular"
          style={{
            borderRadius: 32,
            padding: "64px 36px",
            maxWidth: 880,
            margin: "0 auto",
          }}
        >
          <div className="cta-content">
            <h2 className="cta-title">Ready to elevate your digital presence?</h2>
            <p className="cta-subtitle">
              Let&apos;s discuss how strategic design can transform your product and business.
            </p>
            <div className="cta-actions">
              <Link href="/contact" className="glisse-link-cta">
                <Glass
                  interactive
                  tint="#2997ff"
                  className="glisse-cta-pill glisse-cta-pill-lg"
                >
                  <Mail size={22} aria-hidden="true" />
                  <span>Get in touch</span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Glass>
              </Link>
              <Toolbar aria-label="Social links" items={socialToolbarItems} />
            </div>
          </div>
        </Glass>
      </section>

      {/* Footer */}
      <footer className="footer">
        <Glass
          variant="regular"
          style={{
            borderRadius: 24,
            padding: "28px 36px",
            maxWidth: 1400,
            margin: "0 auto",
          }}
        >
          <div className="footer-content">
            <div className="footer-brand">
              <Glass
                variant="clear"
                tint="#2997ff"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  display: "grid",
                  placeItems: "center",
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                AH
              </Glass>
              <div className="footer-text">
                <p>{profile.person.name}</p>
                <p>{profile.person.role}</p>
              </div>
            </div>

            <div className="footer-links">
              <Link href="/work" className="footer-link">Work</Link>
              <Link href="/about" className="footer-link">About</Link>
              <Link href="/contact" className="footer-link">Contact</Link>
            </div>

            <div className="footer-legal">
              <p>© 2024 {profile.person.name}. All rights reserved.</p>
              <p>Crafted with precision in Kyiv, Ukraine</p>
            </div>
          </div>
        </Glass>
      </footer>
    </main>
  );
}
