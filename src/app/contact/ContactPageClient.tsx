"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Mail, Send } from "lucide-react";
import { Button, Glass, Input } from "glisse";
import profile from "@/content/profile.json";
import Magnetic from "@/components/Magnetic";

export default function ContactPageClient() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (field: "name" | "email" | "message", value: string) => {
    if (field === "name" && !value.trim()) return "Name is required";
    if (field === "email") {
      if (!value.trim()) return "Email is required";
      if (!/\S+@\S+\.\S+/.test(value)) return "Please enter a valid email";
    }
    if (field === "message" && !value.trim()) return "Message is required";
    return "";
  };

  const handleFieldChange = (field: "name" | "email" | "message", value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextError = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  };

  const handleFieldBlur = (field: "name" | "email" | "message") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    const nameErr = validateField("name", form.name);
    const emailErr = validateField("email", form.email);
    const msgErr = validateField("message", form.message);
    if (nameErr) next.name = nameErr;
    if (emailErr) next.email = emailErr;
    if (msgErr) next.message = msgErr;
    setErrors(next);

    if (nameErr) nameRef.current?.focus();
    else if (emailErr) emailRef.current?.focus();
    else if (msgErr) messageRef.current?.focus();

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
        const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
        window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTouched({});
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
        minHeight: "65vh",
        gap: 20,
      }}
    >
      <Glass
        variant="regular"
        className="glisse-card-surface"
        style={{ width: "100%", maxWidth: 520 }}
        aria-labelledby="contact-heading"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <Magnetic>
            <Link href="/" className="glisse-link-cta" aria-label="Back to home">
              <Glass
                interactive
                style={{
                  borderRadius: 999,
                  padding: "7px 14px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back</span>
              </Glass>
            </Link>
          </Magnetic>
          <span className="label" style={{ marginBottom: 0 }}>Get in touch</span>
        </div>

        <h1 id="contact-heading" style={{ fontSize: "clamp(26px, 4vw, 40px)", marginBottom: 8 }}>
          Let&rsquo;s design together.
        </h1>
        <p style={{ marginBottom: 4 }}>
          Drop a line with your ideas, requirements, or availability queries.
        </p>

        {status === "success" ? (
          <div className="formSuccess fadeIn" aria-live="polite" role="status">
            <Glass
              variant="clear"
              tint="#30d158"
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                color: "var(--green)",
              }}
            >
              <Check size={28} aria-hidden="true" />
            </Glass>
            <h3>Message sent</h3>
            <p>I&apos;ll review and reply within 12 hours.</p>
            <Button onClick={() => setStatus("idle")}>Send another</Button>
          </div>
        ) : (
          <form className="contactForm" onSubmit={handleSubmit} noValidate aria-label="Contact form">
            {status === "error" && (
              <Glass
                variant="clear"
                tint="#ff453a"
                role="alert"
                style={{
                  padding: "12px 16px",
                  borderRadius: 12,
                  color: "var(--red)",
                  fontSize: 14,
                }}
              >
                Something went wrong. Please email me directly at{" "}
                <a href={`mailto:${profile.contact.email}`} style={{ color: "var(--red)", textDecoration: "underline" }}>
                  {profile.contact.email}
                </a>
              </Glass>
            )}

            <div className="formField">
              <label className="formLabel" htmlFor="contact-name">Name</label>
              <Input
                ref={nameRef}
                id="contact-name"
                type="text"
                name="name"
                size="lg"
                value={form.name}
                onValueChange={(v) => handleFieldChange("name", v)}
                onBlur={() => handleFieldBlur("name")}
                placeholder="Your name"
                disabled={status === "sending"}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-err" : undefined}
                autoComplete="name"
                clearable
              />
              {errors.name && (touched.name || status !== "idle" || errors.name) && (
                <span id="name-err" className="errorMsg" role="alert">{errors.name}</span>
              )}
            </div>

            <div className="formField">
              <label className="formLabel" htmlFor="contact-email">Email</label>
              <Input
                ref={emailRef}
                id="contact-email"
                type="email"
                name="email"
                size="lg"
                value={form.email}
                onValueChange={(v) => handleFieldChange("email", v)}
                onBlur={() => handleFieldBlur("email")}
                placeholder="you@example.com"
                disabled={status === "sending"}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-err" : undefined}
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                clearable
              />
              {errors.email && (
                <span id="email-err" className="errorMsg" role="alert">{errors.email}</span>
              )}
            </div>

            <div className="formField">
              <label className="formLabel" htmlFor="contact-message">Message</label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                value={form.message}
                onChange={(e) => handleFieldChange("message", e.target.value)}
                onBlur={() => handleFieldBlur("message")}
                placeholder="How can I help?"
                rows={5}
                className={`textarea-glass${errors.message ? " error" : ""}`}
                disabled={status === "sending"}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-err" : undefined}
              />
              {errors.message && (
                <span id="message-err" className="errorMsg" role="alert">{errors.message}</span>
              )}
            </div>

            <Magnetic>
              <Button
                variant="filled"
                size="lg"
                loading={status === "sending"}
                icon={<Send stroke="currentColor" />}
                style={{ alignSelf: "flex-start" }}
                type="submit"
                aria-live="polite"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </Button>
            </Magnetic>
          </form>
        )}
      </Glass>

      <Glass
        variant="regular"
        style={{
          display: "inline-flex",
          gap: 16,
          color: "var(--muted)",
          fontSize: 14,
          alignItems: "center",
          borderRadius: 999,
          padding: "10px 20px",
        }}
      >
        <a href={`mailto:${profile.contact.email}`} className="backLink">
          <Mail size={14} aria-hidden="true" />
          {profile.contact.email}
        </a>
        <span aria-hidden="true">·</span>
        <span>Kyiv, Ukraine</span>
      </Glass>
    </main>
  );
}
