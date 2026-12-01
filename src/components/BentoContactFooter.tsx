"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowRight, Check, Github, Linkedin, Mail } from "lucide-react";
import { Button, Glass, Input, Toolbar } from "glisse";
import Magnetic from "./Magnetic";

type Profile = typeof import("@/content/profile.json");

export default function BentoContactFooter({ profile }: { profile: Profile }) {
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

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

  const handleFieldChange = (field: "name" | "email" | "message", value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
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

    if (next.name) nameRef.current?.focus();
    else if (next.email) emailRef.current?.focus();
    else if (next.message) messageRef.current?.focus();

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
        window.open(`mailto:${profile.contact.email}?subject=${subject}&body=${body}`);
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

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
          <Mail stroke="currentColor" />
        ),
    })),
  ];

  return (
    <footer id="contact" aria-label="Contact">
      <div className="contactGrid">
        {/* Form */}
        <Glass
          variant="regular"
          className="contactCard-wide"
          style={{ borderRadius: 24, padding: "28px 32px" }}
        >
          <p className="label" style={{ marginBottom: 8 }}>{profile.sections.contactEyebrow}</p>
          <h2 style={{ fontSize: 22, marginBottom: 2 }}>{profile.contact.cta}</h2>

          {status === "success" ? (
            <div className="formSuccess fadeIn" aria-live="polite" role="status">
              <Glass
                variant="clear"
                tint="#30d158"
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  color: "var(--green)",
                }}
              >
                <Check size={26} aria-hidden="true" />
              </Glass>
              <h3 style={{ fontSize: 18 }}>Message received</h3>
              <p>Andrii will get back to you within 12 hours.</p>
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
                  Couldn&apos;t send — email{" "}
                  <a href={`mailto:${profile.contact.email}`} style={{ color: "var(--red)", textDecoration: "underline" }}>
                    {profile.contact.email}
                  </a>{" "}
                  directly.
                </Glass>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="formField">
                  <label className="formLabel" htmlFor="footer-name">Name</label>
                  <Input
                    ref={nameRef}
                    id="footer-name"
                    type="text"
                    name="name"
                    size="lg"
                    value={form.name}
                    onValueChange={(v) => handleFieldChange("name", v)}
                    placeholder="Your name"
                    disabled={status === "sending"}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "footer-name-err" : undefined}
                    autoComplete="name"
                    clearable
                  />
                  {errors.name && (
                    <span id="footer-name-err" className="errorMsg" role="alert">{errors.name}</span>
                  )}
                </div>
                <div className="formField">
                  <label className="formLabel" htmlFor="footer-email">Email</label>
                  <Input
                    ref={emailRef}
                    id="footer-email"
                    type="email"
                    name="email"
                    size="lg"
                    value={form.email}
                    onValueChange={(v) => handleFieldChange("email", v)}
                    placeholder="you@example.com"
                    disabled={status === "sending"}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "footer-email-err" : undefined}
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    clearable
                  />
                  {errors.email && (
                    <span id="footer-email-err" className="errorMsg" role="alert">{errors.email}</span>
                  )}
                </div>
              </div>
              <div className="formField">
                <label className="formLabel" htmlFor="footer-message">Message</label>
                <textarea
                  ref={messageRef}
                  id="footer-message"
                  name="message"
                  value={form.message}
                  onChange={(e) => handleFieldChange("message", e.target.value)}
                  placeholder="Tell me about your project…"
                  rows={3}
                  className={`textarea-glass${errors.message ? " error" : ""}`}
                  disabled={status === "sending"}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "footer-message-err" : undefined}
                />
                {errors.message && (
                  <span id="footer-message-err" className="errorMsg" role="alert">{errors.message}</span>
                )}
              </div>
              <Magnetic>
                <Button
                  variant="filled"
                  size="lg"
                  loading={status === "sending"}
                  icon={<ArrowRight stroke="currentColor" />}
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

        {/* Time + availability */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Glass variant="regular" style={{ flex: 1, borderRadius: 24, padding: "24px 28px" }}>
            <p className="label" style={{ marginBottom: 6 }}>Local time — Kyiv</p>
            <div className="clockDisplay" aria-live="off" aria-label={`Current time in Kyiv: ${time}`}>
              {time || "00:00:00"}
            </div>
            <p style={{ fontSize: 13, marginTop: 4 }}>{profile.person.location}</p>
          </Glass>

          <Glass variant="regular" style={{ flex: 1, borderRadius: 24, padding: "24px 28px" }}>
            <p className="label" style={{ marginBottom: 10 }}>{profile.microcopy.workLabel}</p>
            <div className="statusRow">
              <span className="statusDot" aria-hidden="true" />
              <strong style={{ fontSize: 15 }}>Available for contracts</strong>
            </div>
            <p style={{ fontSize: 13, marginTop: 4 }}>{profile.person.availability.replace("🟢 ", "")}</p>
          </Glass>

          <Glass variant="regular" style={{ borderRadius: 24, padding: "24px 28px" }}>
            <p className="label" style={{ marginBottom: 8 }}>Direct contact</p>
            <a href={`mailto:${profile.contact.email}`} className="emailLink" style={{ fontSize: 15 }}>
              <Mail size={17} aria-hidden="true" />
              {profile.contact.email}
            </a>
            <p style={{ fontSize: 12, marginTop: 4 }}>Avg. reply under 12 hours</p>

            <div style={{ marginTop: 16 }}>
              <Toolbar aria-label="Social links" items={socialToolbarItems} />
            </div>
          </Glass>
        </div>
      </div>
    </footer>
  );
}
