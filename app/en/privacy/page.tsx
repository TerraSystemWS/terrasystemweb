import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/pages/LegalPage";
import { alternatesEn } from "@/lib/i18n";

export const metadata: Metadata = { ...legalMeta("en", "privacidade"), alternates: alternatesEn("privacy") };

export default function Page() {
  return <LegalPage locale="en" id="privacidade" />;
}
