"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Loader2, Mail, Send } from "lucide-react";
import profile from "@/content/profile.json";
import Magnetic from "@/components/Magnetic";

export default function ContactPageClient() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      next.email = "Please enter a valid email";
    }
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");

    try {
      // Formspree integration — replace YOUR_FORM_ID with your Formspree endpoint ID
      // Sign up free at https://formspree.io and create a form to get your ID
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
        // Fallback: open mail client directly
        const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
        window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        gap: "20px",
      }}
    >
      <section
        className="card"
        style={{ width: "100%", maxWidth: "520px" }}
        aria-labelledby="contact-heading"
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <Magnetic>
            <Link href="/" className="backLink" aria-label="Back to home">
              <ArrowLeft size={15} aria-hidden="true" />
              Back
            </Link>
          </Magnetic>
          <span className="label" style={{ marginBottom: 0 }}>Get in touch</span>
        </div>

        <h1 id="contact-heading" style={{ fontSize: "clamp(26px, 4vw, 40px)", marginBottom: "8px" }}>
          Let&rsquo;s design together.
        </h1>
        <p style={{ marginBottom: "4px" }}>
          Drop a line with your ideas, requirements, or availability queries.
        </p>

        {status === "success" ? (
          <div className="formSuccess fadeIn" aria-live="polite" role="status">
            <div className="successIcon">
              <Check size={28} aria-hidden="true" />
            </div>
            <h3>Message sent</h3>
            <p>I&apos;ll review and reply within 12 hours.</p>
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
                Something went wrong. Please email me directly at{" "}
                <a href={`mailto:${profile.contact.email}`} style={{ color: "var(--red)", textDecoration: "underline" }}>
                  {profile.contact.email}
                </a>
              </div>
            )}

            <div className="formField">
              <label className="formLabel" htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={`formInput${errors.name ? " error" : ""}`}
                disabled={status === "sending"}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-err" : undefined}
                autoComplete="name"
              />
              {errors.name && <span id="name-err" className="errorMsg" role="alert">{errors.name}</span>}
            </div>

            <div className="formField">
              <label className="formLabel" htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`formInput${errors.email ? " error" : ""}`}
                disabled={status === "sending"}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-err" : undefined}
                autoComplete="email"
              />
              {errors.email && <span id="email-err" className="errorMsg" role="alert">{errors.email}</span>}
            </div>

            <div className="formField">
              <label className="formLabel" htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="How can I help?"
                rows={5}
                className={`formTextarea${errors.message ? " error" : ""}`}
                disabled={status === "sending"}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-err" : undefined}
              />
              {errors.message && <span id="message-err" className="errorMsg" role="alert">{errors.message}</span>}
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
                    <Send size={15} aria-hidden="true" />
                  </>
                )}
              </button>
            </Magnetic>
          </form>
        )}
      </section>

      <div style={{ display: "flex", gap: "20px", color: "var(--muted)", fontSize: "14px", alignItems: "center" }}>
        <a href={`mailto:${profile.contact.email}`} className="backLink">
          <Mail size={14} aria-hidden="true" />
          {profile.contact.email}
        </a>
        <span aria-hidden="true">·</span>
        <span>Kyiv, Ukraine</span>
      </div>
    </main>
  );
}
