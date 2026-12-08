import type { Metadata } from "next";
import { ContactPage, contactMeta } from "@/components/pages/ContactPage";
import { alternatesEn } from "@/lib/i18n";

export const metadata: Metadata = { ...contactMeta.en, alternates: alternatesEn("contact") };

export default function Page() {
  return <ContactPage locale="en" />;
}
