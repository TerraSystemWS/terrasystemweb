import type { Metadata } from "next";
import { ContactPage, contactMeta } from "@/components/pages/ContactPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { ...contactMeta.pt, alternates: alternates("contact") };

export default function Page() {
  return <ContactPage locale="pt" />;
}
