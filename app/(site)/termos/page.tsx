import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/pages/LegalPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...legalMeta("pt", "termos"), alternates: alternates("terms") };

export default function Page() {
  return <LegalPage locale="pt" id="termos" />;
}
