import type { Metadata } from "next";
import { AskPage } from "@/components/pages/AskPage";
import { alternatesEn } from "@/lib/i18n";

export const metadata: Metadata = { title: "Ask TerraSystem", description: "Ask a Claude-powered assistant about TerraSystem's projects, technology and services.", alternates: alternatesEn("ask") };

export default function Page() {
  return <AskPage locale="en" />;
}
