"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Glass, Slider } from "glisse";

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeLabel = "Original Wireframe",
  afterLabel = "UX Redesign",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  }, []);

  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      handleMove(e.touches[0].clientX);
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMove]);

  const WireframeMock = () => (
    <svg viewBox="0 0 800 450" className="slider-svg wireframe-svg" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect width="800" height="450" fill="#f1f3f6" stroke="#cdd2db" strokeWidth="2" />
      <line x1="0" y1="0" x2="800" y2="450" stroke="#e3e6eb" strokeWidth="1" strokeDasharray="5,5" />
      <line x1="800" y1="0" x2="0" y2="450" stroke="#e3e6eb" strokeWidth="1" strokeDasharray="5,5" />

      <rect x="40" y="30" width="120" height="30" rx="4" fill="none" stroke="#a0a8b5" strokeWidth="2" strokeDasharray="4,4" />
      <circle cx="730" cy="45" r="15" fill="none" stroke="#a0a8b5" strokeWidth="2" strokeDasharray="4,4" />
      <line x1="650" y1="45" x2="700" y2="45" stroke="#a0a8b5" strokeWidth="2" />

      <rect x="40" y="90" width="720" height="320" rx="12" fill="none" stroke="#a0a8b5" strokeWidth="2" strokeDasharray="6,6" />

      <rect x="80" y="140" width="300" height="40" rx="6" fill="none" stroke="#b0b8c4" strokeWidth="2" />
      <line x1="95" y1="160" x2="220" y2="160" stroke="#b0b8c4" strokeWidth="2" />
      <rect x="80" y="200" width="300" height="40" rx="6" fill="none" stroke="#b0b8c4" strokeWidth="2" />
      <line x1="95" y1="220" x2="190" y2="220" stroke="#b0b8c4" strokeWidth="2" />

      <rect x="80" y="260" width="300" height="80" rx="6" fill="#e9ecf0" stroke="#b0b8c4" strokeWidth="2" />
      <line x1="100" y1="290" x2="260" y2="290" stroke="#909aa8" strokeWidth="2" />
      <line x1="100" y1="310" x2="200" y2="310" stroke="#909aa8" strokeWidth="2" />

      <rect x="420" y="140" width="300" height="200" rx="8" fill="none" stroke="#b0b8c4" strokeWidth="2" />
      <line x1="440" y1="170" x2="600" y2="170" stroke="#b0b8c4" strokeWidth="2" />
      <line x1="440" y1="200" x2="550" y2="200" stroke="#b0b8c4" strokeWidth="2" />
      <circle cx="680" cy="185" r="20" fill="none" stroke="#b0b8c4" strokeWidth="2" />

      <line x1="440" y1="250" x2="680" y2="250" stroke="#d5d9e0" strokeWidth="1" />
      <line x1="440" y1="280" x2="580" y2="280" stroke="#b0b8c4" strokeWidth="2" />
      <line x1="440" y1="310" x2="500" y2="310" stroke="#b0b8c4" strokeWidth="2" />

      <rect x="80" y="355" width="140" height="40" rx="20" fill="#cbd0d9" />
      <line x1="120" y1="375" x2="180" y2="375" stroke="#ffffff" strokeWidth="3" />
    </svg>
  );

  const RedesignMock = () => (
    <svg viewBox="0 0 800 450" className="slider-svg redesign-svg" style={{ width: "100%", height: "100%", display: "block" }}>
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a0a0c" />
          <stop offset="100%" stopColor="#1a1c24" />
        </linearGradient>
        <linearGradient id="blueCardGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3457ff" />
          <stop offset="100%" stopColor="#687aff" />
        </linearGradient>
        <linearGradient id="redCardGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff5a4f" />
          <stop offset="100%" stopColor="#ff857f" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <rect width="800" height="450" fill="url(#bgGrad)" />

      <text x="40" y="52" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="20" fontWeight="bold">FLOW</text>
      <circle cx="730" cy="45" r="16" fill="#3457ff" />
      <text x="724" y="51" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="bold">A</text>

      <rect x="40" y="90" width="720" height="320" rx="16" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

      <text x="80" y="135" fill="#8e929b" fontFamily="system-ui, sans-serif" fontSize="12" fontWeight="bold" letterSpacing="1">SECURE TRANSACTION</text>

      <rect x="80" y="150" width="300" height="44" rx="10" fill="rgba(0, 0, 0, 0.4)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
      <text x="96" y="176" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="14">andrii.huk@gmail.com</text>
      <circle cx="356" cy="172" r="6" fill="#1c9b68" filter="url(#glow)" />

      <rect x="80" y="210" width="300" height="44" rx="10" fill="rgba(0, 0, 0, 0.4)" stroke="#3457ff" strokeWidth="1.5" />
      <text x="96" y="236" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="500">••••••••••••</text>

      <rect x="80" y="270" width="300" height="66" rx="10" fill="rgba(52, 87, 255, 0.06)" stroke="rgba(52, 87, 255, 0.2)" strokeWidth="1" />
      <text x="96" y="295" fill="#a4b3ff" fontFamily="system-ui, sans-serif" fontSize="12" fontWeight="600">Smart Shield Active</text>
      <text x="96" y="315" fill="#8896c2" fontFamily="system-ui, sans-serif" fontSize="11">Your inputs are encrypted and tokenized locally.</text>

      <rect x="420" y="140" width="300" height="196" rx="12" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
      <text x="444" y="175" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="bold">Product Sprint Card</text>
      <text x="444" y="196" fill="#8e929b" fontFamily="system-ui, sans-serif" fontSize="12">Interactive design system module</text>

      <circle cx="660" cy="185" r="22" fill="url(#redCardGrad)" filter="url(#glow)" />

      <line x1="444" y1="240" x2="676" y2="240" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

      <text x="444" y="270" fill="#8e929b" fontFamily="system-ui, sans-serif" fontSize="12">ESTIMATED IMPACT</text>
      <text x="444" y="302" fill="#ff5a4f" fontFamily="system-ui, sans-serif" fontSize="28" fontWeight="bold" filter="url(#glow)">+12%</text>
      <text x="530" y="296" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="500">Checkout conversion increase</text>

      <rect x="80" y="352" width="160" height="42" rx="21" fill="url(#blueCardGrad)" filter="url(#glow)" />
      <text x="124" y="378" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="bold" letterSpacing="0.5">COMPLETE</text>
    </svg>
  );

  return (
    <Glass variant="regular" style={{ borderRadius: 24, padding: 16 }}>
      <div
        ref={containerRef}
        className="sliderContainer"
        style={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          borderRadius: 16,
          cursor: "ew-resize",
          userSelect: "none",
          aspectRatio: "16/9",
        }}
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* Before View (Base) */}
        <div data-glisse-backdrop="" style={{ width: "100%", height: "100%", position: "relative" }}>
          <WireframeMock />
          <Glass
            variant="clear"
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              borderRadius: 999,
              padding: "6px 12px",
              fontSize: 12,
              fontWeight: 600,
              color: "#111114",
            }}
          >
            {beforeLabel}
          </Glass>
        </div>

        {/* After View (Overlay / Clipped) */}
        <div
          data-glisse-backdrop=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            transition: isDragging ? "none" : "clip-path 0.1s ease-out",
          }}
        >
          <RedesignMock />
          <Glass
            variant="clear"
            style={{
              position: "absolute",
              top: 14,
              right: 14,
              borderRadius: 999,
              padding: "6px 12px",
              fontSize: 12,
              fontWeight: 600,
              color: "#ffffff",
            }}
          >
            {afterLabel}
          </Glass>
        </div>

        {/* Slider Bar & Lens Handle */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${sliderPosition}%`,
            width: 2,
            backgroundColor: "rgba(255, 255, 255, 0.85)",
            boxShadow: "0 0 12px rgba(0, 0, 0, 0.45)",
            cursor: "ew-resize",
            zIndex: 10,
            transform: "translateX(-50%)",
            transition: isDragging ? "none" : "left 0.1s ease-out",
          }}
          aria-hidden="true"
        >
          <Glass
            interactive
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 42,
              height: 42,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="m8 6-6 6 6 6M16 18l6-6-6-6" />
            </svg>
          </Glass>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14, padding: "0 4px" }}>
        <span className="label" style={{ whiteSpace: "nowrap" }}>Compare</span>
        <Slider
          aria-label="Before and after comparison position"
          min={0}
          max={100}
          value={Math.round(sliderPosition)}
          onValueChange={setSliderPosition}
          style={{ flex: 1 }}
        />
        <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)", minWidth: 38, textAlign: "right" }}>
          {Math.round(sliderPosition)}%
        </span>
      </div>
    </Glass>
  );
}
