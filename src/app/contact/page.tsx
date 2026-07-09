"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Loader2, Mail, Send } from "lucide-react";
import profile from "@/content/profile.json";
import Magnetic from "@/components/Magnetic";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const nextErrors: { [key: string]: string } = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      nextErrors.email = "Please enter a valid email";
    }
    if (!form.message.trim()) nextErrors.message = "Message is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    }, 1800);
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        gap: "24px",
      }}
    >
      {/* Contact Card Wrapper */}
      <section
        className="bentoCard"
        style={{
          width: "100%",
          maxWidth: "540px",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
        aria-labelledby="contact-heading"
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Magnetic>
            <Link href="/" className="backLink" aria-label="Back to home">
              <ArrowLeft size={16} />
              <span>Back</span>
            </Link>
          </Magnetic>
          <span className="kicker" style={{ marginBottom: 0 }}>Get in Touch</span>
        </div>

        <h1 id="contact-heading" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginBottom: 0 }}>
          {"Let's design together."}
        </h1>
        <p>Drop a line with your ideas, requirements, or availability queries.</p>

        {status === "success" ? (
          <div className="formSuccess" aria-live="polite">
            <div className="successIcon">
              <Check size={32} />
            </div>
            <h3>Message Sent!</h3>
            <p>I will review your message and reply via email within 12 hours.</p>
            <button className="button" onClick={() => setStatus("idle")} type="button">
              Send Another
            </button>
          </div>
        ) : (
          <form className="contactForm" onSubmit={handleSubmit} noValidate>
            <div className="formField">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                className={errors.name ? "error" : ""}
                disabled={status === "sending"}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && <span id="name-error" className="errorMsg">{errors.name}</span>}
            </div>

            <div className="formField">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                className={errors.email ? "error" : ""}
                disabled={status === "sending"}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && <span id="email-error" className="errorMsg">{errors.email}</span>}
            </div>

            <div className="formField">
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="How can I help you?"
                rows={5}
                className={errors.message ? "error" : ""}
                disabled={status === "sending"}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && <span id="message-error" className="errorMsg">{errors.message}</span>}
            </div>

            <Magnetic>
              <button
                className="button primary formSubmit"
                style={{ width: "100%", justifyContent: "center" }}
                disabled={status === "sending"}
                type="submit"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="spinner" size={16} />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Submit Inquiry
                    <Send size={16} style={{ marginLeft: "4px" }} />
                  </>
                )}
              </button>
            </Magnetic>
          </form>
        )}
      </section>

      {/* Direct contact link */}
      <div style={{ display: "flex", gap: "24px", color: "var(--muted)", fontSize: "14px" }}>
        <a href={`mailto:${profile.contact.email}`} className="backLink" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <Mail size={14} />
          {profile.contact.email}
        </a>
        <span>•</span>
        <span>Kyiv, Ukraine</span>
      </div>
    </main>
  );
}
