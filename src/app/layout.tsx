import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import InteractiveBackground from "@/components/InteractiveBackground";
import CustomCursor from "@/components/CustomCursor";
import profile from "@/content/profile.json";

const BASE_URL = "https://andriihuk.design";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${profile.person.name} — ${profile.person.role}`,
    template: `%s | ${profile.person.name}`,
  },
  description:
    "Andrii Huk is a Product Designer & UI Engineer crafting hyper-performant, accessible interfaces with calm structure, sharp visual systems, and measurable UX impact. Available for contract and full-time roles.",
  keywords: [
    "Product Designer",
    "UI Engineer",
    "UX Designer",
    "Design Systems",
    "Figma",
    "React",
    "Accessibility",
    "WCAG",
    "Portfolio",
    "Andrii Huk",
    "Interactive Prototyping",
    "Frontend Design",
    "Remote Designer",
    "Ukraine Designer",
  ],
  authors: [{ name: profile.person.name, url: BASE_URL }],
  creator: profile.person.name,
  publisher: profile.person.name,
  category: "portfolio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: `${profile.person.name} — Portfolio`,
    title: `${profile.person.name} — ${profile.person.role}`,
    description:
      "Product Designer & UI Engineer crafting hyper-performant, accessible interfaces with measurable UX impact.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profile.person.name} — Product Designer & UI Engineer`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@andriihuk",
    creator: "@andriihuk",
    title: `${profile.person.name} — ${profile.person.role}`,
    description:
      "Product Designer & UI Engineer crafting hyper-performant, accessible interfaces with measurable UX impact.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.json",
  verification: {
    // Add your Google Search Console verification token here when ready:
    // google: "your-google-site-verification-token",
  },
};

/* ─── Structured Data (JSON-LD) ─── */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.person.name,
  url: BASE_URL,
  jobTitle: profile.person.role,
  description:
    "Product Designer & UI Engineer specialising in design systems, visual stability, and accessible interfaces.",
  email: `mailto:${profile.contact.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kyiv",
    addressCountry: "UA",
  },
  sameAs: [
    "https://github.com/andriihukco",
    "https://www.linkedin.com/in/andrii-huk",
    "https://www.figma.com/@andrii",
  ],
  knowsAbout: profile.skills,
  alumniOf: profile.experience.map((exp) => ({
    "@type": "Organization",
    name: exp.company,
  })),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${profile.person.name} — Portfolio`,
  url: BASE_URL,
  description:
    "Portfolio of Andrii Huk — Product Designer & UI Engineer crafting performant, accessible interfaces.",
  author: {
    "@type": "Person",
    name: profile.person.name,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/work?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://ipapi.co" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        {/* Skip to main content – WCAG 2.4.1 */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <InteractiveBackground />
        <CustomCursor />

        <div className="shell">
          <Navigation profile={profile} />
          <div id="main-content">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
