import type { Metadata } from "next";
import { AskPage } from "@/components/pages/AskPage";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { title: "Pergunte à TerraSystem", description: "Pergunte sobre os projetos, a tecnologia e os serviços da TerraSystem a um assistente com Claude.", alternates: alternates("ask") };

export default function Page() {
  return <AskPage locale="pt" />;
}
