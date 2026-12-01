"use client";

import { useEffect, useRef, useState } from "react";

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    // Check user preference for motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -1000, y: -1000, radius: 140 };

    // Define particle structure
    interface Particle {
      x: number; // original X
      y: number; // original Y
      curX: number; // current X
      curY: number; // current Y
      vx: number;
      vy: number;
      size: number;
    }

    const particles: Particle[] = [];
    const spacing = 45; // grid spacing

    // Initialize particles on a grid
    const initParticles = () => {
      particles.length = 0;
      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          particles.push({
            x,
            y,
            curX: x,
            curY: y,
            vx: 0,
            vy: 0,
            size: Math.random() * 1.5 + 0.5,
          });
        }
      }
    };

    initParticles();

    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener("resize", handleResize);

    // Mouse movement handler
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Set particle style based on active theme
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      ctx.fillStyle = isLight ? "rgba(17, 17, 19, 0.085)" : "rgba(255, 255, 255, 0.09)";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Proximity calculation
        const dx = mouse.x - p.curX;
        const dy = mouse.y - p.curY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          // Push particles slightly away or pull them toward the cursor
          // Let's create a subtle pulling grid effect (magnetic mesh)
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          // Pull toward mouse
          const targetX = p.curX + Math.cos(angle) * force * 15;
          const targetY = p.curY + Math.sin(angle) * force * 15;

          // Elastic return physics
          p.vx += (targetX - p.curX) * 0.1;
          p.vy += (targetY - p.curY) * 0.1;
        }

        // Return to home position spring physics
        const homeDx = p.x - p.curX;
        const homeDy = p.y - p.curY;
        p.vx += homeDx * 0.04;
        p.vy += homeDy * 0.04;

        // Friction
        p.vx *= 0.85;
        p.vy *= 0.85;

        // Update positions
        p.curX += p.vx;
        p.curY += p.vy;

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.curX, p.curY, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMounted]);

  if (!isMounted) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}
