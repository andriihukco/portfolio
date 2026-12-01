import type { Metadata } from "next";
import { Glass } from "glisse";
import DesignTokenSandbox from "@/components/DesignTokenSandbox";
import PlaygroundShowcase from "@/components/PlaygroundShowcase";
import profile from "@/content/profile.json";

export const metadata: Metadata = {
  title: "Design Playground | " + profile.person.name,
  description: "Interactive design system playground and live Glisse Liquid Glass component demos",
};

export default function PlaygroundPage() {
  return (
    <main style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <Glass variant="regular" className="glisse-card-surface">
        <p className="label" style={{ marginBottom: 8 }}>Interactive Playground</p>
        <h1>Design System Sandbox</h1>
        <p className="page-description">
          Experiment with design tokens in real-time. Modify colors, spacing, typography, and Liquid Glass properties to see instant updates across the interface.
        </p>
      </Glass>

      <DesignTokenSandbox />

      <PlaygroundShowcase />
    </main>
  );
}
