import type { MetadataRoute } from "next";
import { PRODUCTION_CANONICAL_ORIGIN } from "@/lib/site/canonical";

/**
 * Sitemap com rotas institucionais públicas.
 * Cursos, blog e mensagens demonstrativos ficam de fora até homologação.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/sobre",
    "/nossa-fe",
    "/cultos-e-encontros",
    "/comunidade",
    "/oracao",
    "/visite-nos",
    "/contato",
    "/inauguracao",
  ];

  return routes.map((path) => ({
    url: `${PRODUCTION_CANONICAL_ORIGIN}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "daily" : path === "/inauguracao" ? "monthly" : "weekly",
    priority: path === "/" ? 1 : path === "/cultos-e-encontros" || path === "/visite-nos" ? 0.9 : path === "/inauguracao" ? 0.4 : 0.7,
  }));
}
