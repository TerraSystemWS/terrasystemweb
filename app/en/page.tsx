import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { alternatesEn } from "@/lib/i18n";

export const metadata: Metadata = { title: { absolute: "TerraSystem — Software engineering in Cabo Verde" }, alternates: alternatesEn("home") };

export default function Page() {
  return <HomePage locale="en" />;
}
