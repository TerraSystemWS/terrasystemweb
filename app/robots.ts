import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/i18n";

export default function robots(): MetadataRoute.Robots {
  return {
    // O arquivo não entra aqui de propósito: tem noindex nas próprias páginas, e listá-lo
    // no robots.txt anunciaria o caminho a quem o lê.
    rules: { userAgent: "*", allow: "/", disallow: ["/portal", "/entrar", "/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
