import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

const BASE_URL = "https://andriihuk.design";

export const metadata: Metadata = {
  title: "Contact — Let's Design Together",
  description:
    "Get in touch with Andrii Huk — Product Designer & UI Engineer. Available for selective contract roles. Average reply under 12 hours.",
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    title: "Contact Andrii Huk",
    description:
      "Available for contract and full-time roles. Drop a line and get a reply within 12 hours.",
    url: `${BASE_URL}/contact`,
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
