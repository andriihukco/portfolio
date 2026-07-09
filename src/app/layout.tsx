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
      <body>
        {/* Decorative canvas animation */}
        <InteractiveBackground />
        
        {/* Custom cursor tracking overlay */}
        <CustomCursor />
        
        <div className="shell">
          {/* Global navigation menu with progress bar */}
          <Navigation profile={profile} />
          
          {/* Main page content view */}
          {children}
        </div>
      </body>
    </html>
  );
}
