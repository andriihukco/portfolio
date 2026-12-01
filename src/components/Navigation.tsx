"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Download,
  ExternalLink,
  Home,
  Layers,
  Mail,
  Sliders,
  User,
  Wrench,
} from "lucide-react";
import { Glass, Menu, TabBar, Toolbar, ToolbarTitle } from "glisse";
import ThemeToggle from "./ThemeToggle";

type Profile = typeof import("@/content/profile.json");

const navIcons: Record<string, React.ReactNode> = {
  "/": <Home stroke="currentColor" />,
  "/work": <Briefcase stroke="currentColor" />,
  "/case-studies": <Layers stroke="currentColor" />,
  "/playground": <Sliders stroke="currentColor" />,
  "/about": <User stroke="currentColor" />,
  "/contact": <Mail stroke="currentColor" />,
};

export default function Navigation({ profile }: { profile: Profile }) {
  const pathname = usePathname();
  const router = useRouter();

  const activeItem =
    profile.navigation.find(
      (item) =>
        pathname === item.path ||
        (item.path !== "/" && pathname.startsWith(item.path))
    ) ?? null;

  const activeValue = activeItem?.path ?? null;

  const tabItems = profile.navigation.map((item) => ({
    value: item.path,
    label: item.label,
    icon: navIcons[item.path],
    href: item.path,
  }));

  const quickMenuItems = [
    {
      label: "Download CV",
      icon: <Download stroke="currentColor" />,
      onSelect: () => {
        window.open(profile.contact.cvPath, "_blank", "noopener,noreferrer");
      },
    },
    {
      label: "Email Andrii",
      icon: <Mail stroke="currentColor" />,
      onSelect: () => {
        window.location.href = `mailto:${profile.contact.email}`;
      },
    },
    "separator" as const,
    ...profile.contact.socials.map((social) => ({
      label: social.name,
      icon: <ExternalLink stroke="currentColor" />,
      onSelect: () => {
        window.open(social.url, "_blank", "noopener,noreferrer");
      },
    })),
    "separator" as const,
    {
      label: "Admin Console",
      icon: <Wrench stroke="currentColor" />,
      onSelect: () => {
        router.push("/admin");
      },
    },
  ];

  return (
    <>
      <header className="glisse-nav-header glisse-menu-host">
        <div className="glisse-nav-inner">
          <Toolbar
            aria-label="Primary navigation"
            style={{ width: "100%" }}
            items={[
              <Link
                key="brand"
                href="/"
                className="glisse-nav-brand"
                aria-label={`${profile.person.name} — Home`}
              >
                <Glass
                  interactive
                  tint="#2997ff"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    display: "grid",
                    placeItems: "center",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "-0.02em",
                  }}
                >
                  AH
                </Glass>
              </Link>,
              <ToolbarTitle
                key="title"
                title={profile.person.name}
                subtitle={activeItem?.label ?? (pathname.startsWith("/admin") ? "Admin" : profile.person.role)}
              />,
              "spacer",
              <div key="desktop-tabs" className="glisse-nav-tabs-desktop">
                <TabBar
                  aria-label="Primary pages"
                  items={tabItems}
                  value={activeValue}
                  link={Link}
                />
              </div>,
              "spacer",
              <div key="actions" className="glisse-nav-actions glisse-menu-host">
                <ThemeToggle />
                <Menu aria-label="Quick actions" items={quickMenuItems} align="end" />
              </div>,
            ]}
          />
        </div>
      </header>

      <nav className="glisse-mobile-tabbar" aria-label="Mobile navigation">
        <TabBar
          aria-label="Mobile pages"
          items={tabItems}
          value={activeValue}
          link={Link}
        />
      </nav>
    </>
  );
}
