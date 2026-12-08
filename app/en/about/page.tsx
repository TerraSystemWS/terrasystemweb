import type { Metadata } from "next";
import { AboutPage, aboutMeta } from "@/components/pages/AboutPage";
import { alternatesEn } from "@/lib/i18n";

export const metadata: Metadata = { ...aboutMeta.en, alternates: alternatesEn("about") };

export default function Page() {
  return <AboutPage locale="en" />;
}
