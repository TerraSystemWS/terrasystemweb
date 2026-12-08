import type { MetadataRoute } from "next";
import { routes, SITE_URL, type PageKey } from "@/lib/i18n";

const pages: { key: PageKey; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" | "daily" }[] = [
  { key: "home", priority: 1, changeFrequency: "monthly" },
  { key: "contact", priority: 0.8, changeFrequency: "yearly" },
  { key: "about", priority: 0.7, changeFrequency: "yearly" },
  { key: "lab", priority: 0.6, changeFrequency: "monthly" },
  { key: "ask", priority: 0.6, changeFrequency: "monthly" },
  { key: "status", priority: 0.4, changeFrequency: "daily" },
  { key: "privacy", priority: 0.2, changeFrequency: "yearly" },
  { key: "terms", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ key, priority, changeFrequency }) => {
    const languages = { "pt-CV": SITE_URL + routes.pt[key], en: SITE_URL + routes.en[key] };
    return (["pt", "en"] as const).map((l) => ({
      url: SITE_URL + routes[l][key],
      changeFrequency,
      priority: l === "pt" ? priority : priority * 0.9,
      alternates: { languages },
    }));
  });
}
