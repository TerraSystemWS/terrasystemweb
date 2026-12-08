import type { Metadata } from "next";
import { AboutPage, aboutMeta } from "@/components/pages/AboutPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...aboutMeta.pt, alternates: alternates("about") };

export default function Page() {
  return <AboutPage locale="pt" />;
}
