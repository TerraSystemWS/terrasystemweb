import type { Metadata } from "next";
import { LabPage, labMeta } from "@/components/pages/LabPage";
import { alternatesEn } from "@/lib/i18n";

export const metadata: Metadata = { ...labMeta.en, alternates: alternatesEn("lab") };

export default function Page() {
  return <LabPage locale="en" />;
}
