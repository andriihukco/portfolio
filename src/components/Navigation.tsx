"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Profile = typeof import("@/content/profile.json");

export default function Navigation({ profile }: { profile: Profile }) {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);

  // JS Fallback for scroll progress indicator if CSS scroll() is not supported
  useEffect(() => {
    // Check if browser supports animation-timeline
    const supportsCSSScrollTimeline =
      window.CSS && CSS.supports("animation-timeline", "scroll()");

    if (supportsCSSScrollTimeline) return;

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const progress = window.scrollY / docHeight;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar (announces itself to screen readers with proper layout fallback) */}
      <div
        id="scroll-progress"
        className="scrollProgressBar"
        aria-hidden="true"
        style={{
          transform: `scaleX(${scrollProgress})`,
        }}
      />

      <header className="topbar" aria-label="Primary Navigation">
        <nav className="navPill">
          {profile.navigation.map((item) => {
            const isActive =
              pathname === item.path ||
              (item.path !== "/" && pathname.startsWith(item.path));

            return (
              <Link
                href={item.path}
                key={item.label}
                className={isActive ? "active" : ""}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
    </>
  );
}
