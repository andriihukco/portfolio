import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import InteractiveBackground from "@/components/InteractiveBackground";
import CustomCursor from "@/components/CustomCursor";
import profile from "@/content/profile.json";

export const metadata: Metadata = {
  title: `${profile.person.name} — ${profile.person.role}`,
  description: profile.person.headline,
  metadataBase: new URL("https://andriihuk.design"),
  openGraph: {
    title: `${profile.person.name} — Portfolio`,
    description: profile.person.headline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.person.name} — Product Design`,
    description: profile.person.headline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />
      </head>
      <body>
        {/* Skip to main content – WCAG 2.4.1 (CSS-only, no JS needed) */}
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
