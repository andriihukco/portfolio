"use client";

import React, { useEffect, useRef, useState } from "react";

interface MagneticProps {
  children: React.ReactElement<{ ref?: React.Ref<HTMLElement>; style?: React.CSSProperties }>;
  range?: number; // How far the effect reaches
  strength?: number; // How strongly it pulls (0 to 1)
}

export default function Magnetic({ children, range = 50, strength = 0.35 }: MagneticProps) {
  const [isMounted, setIsMounted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    // Find the actual child element to animate, or fall back to container
    const target = el.firstElementChild as HTMLElement || el;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = target.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < range) {
        // Pull towards cursor
        const x = dx * strength;
        const y = dy * strength;
        target.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        target.style.transition = "transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)";
      } else {
        // Reset position
        target.style.transform = "translate3d(0px, 0px, 0)";
        target.style.transition = "transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)";
      }
    };

    const handleMouseLeave = () => {
      target.style.transform = "translate3d(0px, 0px, 0)";
      target.style.transition = "transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)";
    };

    window.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [range, strength, isMounted]);

  // Clone children to wrap and attach ref
  return React.cloneElement(children, {
    ref,
    style: {
      ...children.props.style,
      display: "inline-flex",
    },
  });
}
