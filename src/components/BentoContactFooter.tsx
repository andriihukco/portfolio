"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Github, Linkedin, Loader2, Mail } from "lucide-react";
import Magnetic from "./Magnetic";

type Profile = typeof import("@/content/profile.json");

export default function BentoContactFooter({ profile }: { profile: Profile }) {
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  // Live Kyiv clock updating every second
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Europe/Kyiv",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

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
    if (!form.message.trim()) nextErrors.message = "Message cannot be empty";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    }, 1800);
  };

  return (
    <footer className="bentoFooter" id="contact" aria-label={profile.sections.contactEyebrow}>
      <div className="bentoFooterGrid">
        
        {/* Contact Form Bento Block */}
        <div className="bentoCard formCard span-2">
          <p className="kicker">{profile.sections.contactEyebrow}</p>
          <h3>{profile.contact.cta}</h3>
          
          {status === "success" ? (
            <div className="formSuccess" aria-live="polite">
              <div className="successIcon">
                <Check size={32} />
              </div>
              <h4>Message Received!</h4>
              <p>Thanks for reaching out, Andrii will get back to you shortly.</p>
              <button className="button" onClick={() => setStatus("idle")} type="button">
                Send another message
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
                  placeholder="Your Name"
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
                  placeholder="Your Email"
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
                  placeholder="Your Project Details..."
                  rows={4}
                  className={errors.message ? "error" : ""}
                  disabled={status === "sending"}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && <span id="message-error" className="errorMsg">{errors.message}</span>}
              </div>

              <Magnetic>
                <button className="button primary formSubmit" disabled={status === "sending"} type="submit">
                  {status === "sending" ? (
                    <>
                      <Loader2 className="spinner" size={18} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </Magnetic>
            </form>
          )}
        </div>

        {/* Info Bento Block (Time, Availability, Socials) */}
        <div className="bentoColumn">
          
          {/* Time Card */}
          <div className="bentoCard timeCard">
            <span className="kicker">Local Time (Kyiv)</span>
            <div className="clockDisplay">{time || "12:00:00"}</div>
            <p className="cardDesc">{profile.person.location}</p>
          </div>

          {/* Availability Card */}
          <div className="bentoCard availabilityCard">
            <span className="kicker">{profile.microcopy.workLabel}</span>
            <div className="statusIndicator">
              <span className="statusDot" />
              <h4>Active Contract Availability</h4>
            </div>
            <p className="cardDesc">{profile.person.availability}</p>
          </div>
        </div>

        <div className="bentoColumn">
          
          {/* Direct Email Card */}
          <div className="bentoCard emailCard">
            <span className="kicker">Direct Contact</span>
            <a href={`mailto:${profile.contact.email}`} className="emailLink">
              <Mail size={22} />
              <span>{profile.contact.email}</span>
            </a>
            <p className="cardDesc">Average response time: &lt; 12 hours</p>
          </div>

          {/* Social Links Card */}
          <div className="bentoCard socialCard">
            <span className="kicker">Channels</span>
            <div className="socialLinksList">
              {profile.contact.socials.map((social) => (
                <Magnetic key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="socialPill"
                    aria-label={`Visit Andrii's ${social.name} profile`}
                  >
                    {social.name === "GitHub" && <Github size={16} />}
                    {social.name === "LinkedIn" && <Linkedin size={16} />}
                    {social.name !== "GitHub" && social.name !== "LinkedIn" && <Mail size={16} />}
                    <span>{social.name}</span>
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
