import type { Metadata } from "next";
import { StatusPage } from "@/components/pages/StatusPage";
import { alternatesEn } from "@/lib/i18n";

export const revalidate = 3600;
export const metadata: Metadata = { title: "System status", description: "Availability of the systems hosted and maintained by TerraSystem.", alternates: alternatesEn("status") };

export default function Page() {
  return <StatusPage locale="en" />;
}
