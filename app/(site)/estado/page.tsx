import type { Metadata } from "next";
import { StatusPage } from "@/components/pages/StatusPage";
import { alternates } from "@/lib/i18n";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Estado dos sistemas", description: "Disponibilidade dos sistemas alojados e mantidos pela TerraSystem.", alternates: alternates("status") };

export default function Page() {
  return <StatusPage locale="pt" />;
}
