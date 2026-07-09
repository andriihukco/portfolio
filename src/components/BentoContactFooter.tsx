"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Github, Linkedin, Loader2, Mail } from "lucide-react";
import Magnetic from "./Magnetic";

type Profile = typeof import("@/content/profile.json");

export default function BentoContactFooter({ profile }: { profile: Profile }) {
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Kyiv",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      next.email = "Please enter a valid email";
    }
    if (!form.message.trim()) next.message = "Message cannot be empty";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    try {
      const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

      if (FORMSPREE_ID) {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: `Portfolio contact from ${form.name}`,
          }),
        });
        if (!res.ok) throw new Error("Network error");
      } else {
        // Fallback: mailto
        const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
        window.open(`mailto:${profile.contact.email}?subject=${subject}&body=${body}`);
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer id="contact" aria-label="Contact">
      <div className="contactGrid">

        {/* Form */}
        <div className="contactCard contactCard-wide">
          <p className="label" style={{ marginBottom: "8px" }}>{profile.sections.contactEyebrow}</p>
          <h2 style={{ fontSize: "22px", marginBottom: "2px" }}>{profile.contact.cta}</h2>

          {status === "success" ? (
            <div className="formSuccess fadeIn" aria-live="polite" role="status">
              <div className="successIcon">
                <Check size={26} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: "18px" }}>Message received</h3>
              <p>Andrii will get back to you within 12 hours.</p>
              <button className="btn" onClick={() => setStatus("idle")} type="button">
                Send another
              </button>
            </div>
          ) : (
            <form className="contactForm" onSubmit={handleSubmit} noValidate aria-label="Contact form">
              {status === "error" && (
                <div
                  role="alert"
                  style={{
                    padding: "12px 16px",
                    borderRadius: "var(--radius-sm)",
                    background: "rgba(255, 59, 48, 0.06)",
                    border: "1px solid rgba(255, 59, 48, 0.2)",
                    color: "var(--red)",
                    fontSize: "14px",
                  }}
                >
                  Couldn&apos;t send — email{" "}
                  <a href={`mailto:${profile.contact.email}`} style={{ color: "var(--red)", textDecoration: "underline" }}>
                    {profile.contact.email}
                  </a>{" "}
                  directly.
                </div>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div className="formField">
                  <label className="formLabel" htmlFor="footer-name">Name</label>
                  <input
                    id="footer-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`formInput${errors.name ? " error" : ""}`}
                    disabled={status === "sending"}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "footer-name-err" : undefined}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span id="footer-name-err" className="errorMsg" role="alert">{errors.name}</span>
                  )}
                </div>
                <div className="formField">
                  <label className="formLabel" htmlFor="footer-email">Email</label>
                  <input
                    id="footer-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`formInput${errors.email ? " error" : ""}`}
                    disabled={status === "sending"}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "footer-email-err" : undefined}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <span id="footer-email-err" className="errorMsg" role="alert">{errors.email}</span>
                  )}
                </div>
              </div>
              <div className="formField">
                <label className="formLabel" htmlFor="footer-message">Message</label>
                <textarea
                  id="footer-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project…"
                  rows={3}
                  className={`formTextarea${errors.message ? " error" : ""}`}
                  disabled={status === "sending"}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "footer-message-err" : undefined}
                />
                {errors.message && (
                  <span id="footer-message-err" className="errorMsg" role="alert">{errors.message}</span>
                )}
              </div>
              <Magnetic>
                <button
                  className="btn btn-primary"
                  style={{ alignSelf: "flex-start" }}
                  disabled={status === "sending"}
                  type="submit"
                  aria-live="polite"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="spinner" size={15} aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowRight size={15} aria-hidden="true" />
                    </>
                  )}
                </button>
              </Magnetic>
            </form>
          )}
        </div>

        {/* Time + availability */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="contactCard" style={{ flex: "1" }}>
            <p className="label" style={{ marginBottom: "6px" }}>Local time — Kyiv</p>
            <div className="clockDisplay" aria-live="off" aria-label={`Current time in Kyiv: ${time}`}>
              {time || "00:00:00"}
            </div>
            <p style={{ fontSize: "13px", marginTop: "4px" }}>{profile.person.location}</p>
          </div>

          <div className="contactCard" style={{ flex: "1" }}>
            <p className="label" style={{ marginBottom: "10px" }}>{profile.microcopy.workLabel}</p>
            <div className="statusRow">
              <span className="statusDot" aria-hidden="true" />
              <strong style={{ fontSize: "15px" }}>Available for contracts</strong>
            </div>
            <p style={{ fontSize: "13px", marginTop: "4px" }}>{profile.person.availability.replace("🟢 ", "")}</p>
          </div>

          <div className="contactCard">
            <p className="label" style={{ marginBottom: "8px" }}>Direct contact</p>
            <a href={`mailto:${profile.contact.email}`} className="emailLink" style={{ fontSize: "15px" }}>
              <Mail size={17} aria-hidden="true" />
              {profile.contact.email}
            </a>
            <p style={{ fontSize: "12px", marginTop: "4px" }}>Avg. reply under 12 hours</p>

            <div className="socialList" style={{ marginTop: "16px" }}>
              {profile.contact.socials.map((social) => (
                <Magnetic key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="socialPill"
                    aria-label={`${profile.person.name} on ${social.name}`}
                  >
                    {social.name === "GitHub" && <Github size={14} aria-hidden="true" />}
                    {social.name === "LinkedIn" && <Linkedin size={14} aria-hidden="true" />}
                    {social.name !== "GitHub" && social.name !== "LinkedIn" && (
                      <Mail size={14} aria-hidden="true" />
                    )}
                    {social.name}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
