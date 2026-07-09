"use client";

import { useEffect, useState, useRef } from "react";

/* ─── Lviv constants ─── */
const LVIV = {
  label: "Lviv, UA",
  code: "LWO",
  tz: "Europe/Kyiv",
  lat: 49.8397,
  lon: 24.0297,
};

/* ─── Helpers ─── */
function formatTime(date: Date, tz: string) {
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: tz,
    hour12: false,
  });
}

function formatTimezone(date: Date, tz: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    timeZoneName: "shortOffset",
  }).formatToParts(date);
  const gmt = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
  return gmt.replace("GMT", "UTC");
}

function getTimeDiff(date: Date, tz1: string, tz2: string) {
  const fmt = (t: string) =>
    new Date(
      date.toLocaleString("en-US", { timeZone: t })
    ).getTime();
  const diff = Math.round((fmt(tz1) - fmt(tz2)) / 3600000);
  if (diff === 0) return "Same time";
  const sign = diff > 0 ? "+" : "";
  return `${sign}${diff}h`;
}

function coordStr(val: number, posLabel: string, negLabel: string) {
  const dir = val >= 0 ? posLabel : negLabel;
  return `${Math.abs(val).toFixed(4)}° ${dir}`;
}

function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/* ─── Types ─── */
interface VisitorLocation {
  city: string;
  code: string;
  tz: string;
  lat: number;
  lon: number;
  country: string;
}

/* ─── Component ─── */
export default function LocationTimeWidget() {
  const [now, setNow] = useState(new Date());
  const [visitor, setVisitor] = useState<VisitorLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const tickRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  /* Tick clock every second */
  useEffect(() => {
    tickRef.current = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(tickRef.current);
  }, []);

  /* Geolocate visitor via free IP API */
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        if (!res.ok) throw new Error();
        const d = await res.json();
        setVisitor({
          city: d.city ?? "Unknown",
          code: (d.country_code ?? "??").toUpperCase(),
          tz: d.timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
          lat: d.latitude ?? 0,
          lon: d.longitude ?? 0,
          country: d.country_name ?? "",
        });
      } catch {
        /* Fallback to browser timezone */
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        setVisitor({
          city: "Your Location",
          code: "—",
          tz,
          lat: 0,
          lon: 0,
          country: "",
        });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const lvivTime = formatTime(now, LVIV.tz);
  const lvivOffset = formatTimezone(now, LVIV.tz);
  const visitorTime = visitor ? formatTime(now, visitor.tz) : "--:--:--";
  const visitorOffset = visitor ? formatTimezone(now, visitor.tz) : "";
  const diff = visitor ? getTimeDiff(now, LVIV.tz, visitor.tz) : "";
  const dist =
    visitor && visitor.lat !== 0
      ? Math.round(distanceKm(visitor.lat, visitor.lon, LVIV.lat, LVIV.lon))
      : null;

  return (
    <article className="ltw" id="location-time-widget">
      {/* ── Decorative background elements ── */}
      <div className="ltw-glow" aria-hidden="true" />
      <div className="ltw-grid-overlay" aria-hidden="true" />

      {/* ── Header row ── */}
      <div className="ltw-header">
        <div className="ltw-header-left">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
          </svg>
          <span>LOCATION · TIME</span>
        </div>
        <div className="ltw-live-badge">
          <span className="ltw-live-dot" />
          LIVE
        </div>
      </div>

      {/* ── Two-column board ── */}
      <div className="ltw-board">
        {/* Visitor side */}
        <div className="ltw-col">
          <div className="ltw-city-row">
            <span className="ltw-code">{loading ? "···" : visitor?.code ?? "—"}</span>
            <span className="ltw-city">{loading ? "Locating…" : visitor?.city ?? "Unknown"}</span>
          </div>
          <div className="ltw-time-display">
            {visitorTime.split("").map((char, i) => (
              <span key={i} className={char === ":" ? "ltw-colon" : "ltw-digit"}>
                {char}
              </span>
            ))}
          </div>
          <span className="ltw-offset">{visitorOffset}</span>
          {visitor && visitor.lat !== 0 && (
            <div className="ltw-coords">
              <span>{coordStr(visitor.lat, "N", "S")}</span>
              <span>{coordStr(visitor.lon, "E", "W")}</span>
            </div>
          )}
          <span className="ltw-label-you">YOU</span>
        </div>

        {/* Divider */}
        <div className="ltw-divider">
          <div className="ltw-divider-line" />
          <div className="ltw-divider-badge">
            {diff === "Same time" ? (
              <span className="ltw-diff-text">±0h</span>
            ) : (
              <span className="ltw-diff-text">{diff}</span>
            )}
          </div>
          {dist !== null && (
            <div className="ltw-distance-badge">
              {dist.toLocaleString()} km
            </div>
          )}
          <div className="ltw-divider-line" />
        </div>

        {/* Lviv side */}
        <div className="ltw-col">
          <div className="ltw-city-row">
            <span className="ltw-code">{LVIV.code}</span>
            <span className="ltw-city">{LVIV.label}</span>
          </div>
          <div className="ltw-time-display">
            {lvivTime.split("").map((char, i) => (
              <span key={i} className={char === ":" ? "ltw-colon" : "ltw-digit"}>
                {char}
              </span>
            ))}
          </div>
          <span className="ltw-offset">{lvivOffset}</span>
          <div className="ltw-coords">
            <span>{coordStr(LVIV.lat, "N", "S")}</span>
            <span>{coordStr(LVIV.lon, "E", "W")}</span>
          </div>
          <span className="ltw-label-me">ANDRII</span>
        </div>
      </div>

      {/* ── Footer status bar ── */}
      <div className="ltw-footer">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ opacity: 0.5 }}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span>
          {loading
            ? "Resolving location…"
            : visitor?.country
            ? `${visitor.city}, ${visitor.country}  →  Lviv, Ukraine`
            : `Your timezone  →  Lviv, Ukraine`}
        </span>
      </div>
    </article>
  );
}
