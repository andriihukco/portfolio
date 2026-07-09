import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

const BASE_URL = "https://andriihuk.design";

export const metadata: Metadata = {
  title: "About — Andrii Huk",
  description:
    "Product designer specialising in design systems, visual stability, and responsive engineering. 3+ years crafting accessible, high-performance interfaces at Metaverse Labs, Fintech Flow, and Creative Agency Space.",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: "About Andrii Huk — Product Designer & UI Engineer",
    description:
      "3+ years crafting accessible, high-performance interfaces. Download CV, view full work history, and get in touch.",
    url: `${BASE_URL}/about`,
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
