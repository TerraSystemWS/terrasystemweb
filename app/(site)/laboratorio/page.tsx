import type { Metadata } from "next";
import { LabPage, labMeta } from "@/components/pages/LabPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...labMeta.pt, alternates: alternates("lab") };

export default function Page() {
  return <LabPage locale="pt" />;
}
