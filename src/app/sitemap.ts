import type { MetadataRoute } from "next";
import { PRODUCTION_CANONICAL_ORIGIN } from "@/lib/site/canonical";

/**
 * Sitemap com rotas institucionais públicas.
 * Cursos, blog e mensagens demonstrativos ficam de fora até homologação.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/inauguracao",
    "/sobre",
    "/nossa-fe",
    "/cultos-e-encontros",
    "/comunidade",
    "/oracao",
    "/visite-nos",
    "/contato",
  ];

  return routes.map((path) => ({
    url: `${PRODUCTION_CANONICAL_ORIGIN}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" || path === "/inauguracao" ? "daily" : "weekly",
    priority: path === "/" ? 1 : path === "/inauguracao" ? 0.95 : 0.7,
  }));
}
