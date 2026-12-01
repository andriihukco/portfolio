"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [isMounted, setIsMounted] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [hoverText, setHoverText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    // Animation loop for smooth lagging follow effect
    let animId: number;
    const updateCursor = () => {
      const ease = 0.15; // spring rate
      cursorX += (mouseX - cursorX) * ease;
      cursorY += (mouseY - cursorY) * ease;

      if (cursor) {
        cursor.style.transform = `translate3d(${cursorX - 8}px, ${cursorY - 8}px, 0)`;
      }
      animId = requestAnimationFrame(updateCursor);
    };

    updateCursor();

    // Scan for elements to customize hover state
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const closestInteractive = target.closest("a, button, [role='button'], .projectItem, .timelineItem");
      if (closestInteractive) {
        setIsHovered(true);
        // Set custom text if hovering case study grid
        if (closestInteractive.classList.contains("projectItem")) {
          setHoverText("VIEW");
        } else if (closestInteractive.id === "cv-download") {
          setHoverText("GET");
        } else {
          setHoverText("");
        }
      } else {
        setIsHovered(false);
        setHoverText("");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      cancelAnimationFrame(animId);
    };
  }, [isVisible, isMounted]);

  if (!isMounted) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: isHovered ? (hoverText ? "56px" : "32px") : "16px",
        height: isHovered ? (hoverText ? "56px" : "32px") : "16px",
        borderRadius: "50%",
        backgroundColor: isHovered ? "rgba(17, 17, 19, 0.08)" : "rgba(17, 17, 19, 0.8)",
        border: isHovered ? "1px solid rgba(17, 17, 19, 0.15)" : "none",
        backdropFilter: isHovered ? "blur(4px)" : "none",
        pointerEvents: "none",
        zIndex: 9999,
        display: isVisible ? "flex" : "none",
        alignItems: "center",
        justifyContent: "center",
        transition: "width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border-color 0.2s ease",
        transform: "translate3d(-100px, -100px, 0)",
      }}
      aria-hidden="true"
    >
      {hoverText && (
        <span
          style={{
            color: "rgba(17, 17, 19, 0.9)",
            fontSize: "10px",
            fontWeight: "bold",
            letterSpacing: "1px",
            animation: "fadeIn 0.2s ease",
          }}
        >
          {hoverText}
        </span>
      )}
    </div>
  );
}
