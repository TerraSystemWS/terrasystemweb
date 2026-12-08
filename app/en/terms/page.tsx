import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/pages/LegalPage";
import { alternatesEn } from "@/lib/i18n";

export const metadata: Metadata = { ...legalMeta("en", "termos"), alternates: alternatesEn("terms") };

export default function Page() {
  return <LegalPage locale="en" id="termos" />;
}
