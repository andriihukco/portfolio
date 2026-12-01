"use client";

import InteractiveBackground from "./InteractiveBackground";

export default function GlassBackdrop() {
  return (
    <div className="glass-backdrop" data-glisse-backdrop="" aria-hidden="true">
      <div className="glass-backdrop-orb glass-backdrop-orb-1" />
      <div className="glass-backdrop-orb glass-backdrop-orb-2" />
      <div className="glass-backdrop-orb glass-backdrop-orb-3" />
      <div className="glass-backdrop-grid" />
      <InteractiveBackground />
    </div>
  );
}
