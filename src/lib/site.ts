import type { Metadata } from "next";

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//i, "").replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Consorcio Constructor";
export const SITE_DESCRIPTION =
  "Consorcio Constructor: construimos tu vivienda a llave, gestionamos tu Bono Techo Propio y te acompañamos en todo el proceso.";
export const DEFAULT_OG_IMAGE = "/PublicacionesFB/banner.jpeg";
export const DEFAULT_OG_IMAGE_WIDTH = 1600;
export const DEFAULT_OG_IMAGE_HEIGHT = 591;
export const DEFAULT_OG_IMAGE_ALT =
  "Familias peruanas celebrando la entrega de viviendas construidas por Consorcio Constructor";

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type CreateMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

/**
 * Genera metadatos completos (canonical, Open Graph y Twitter Cards) para una página.
 * El título se renderiza como "<title> | Consorcio Constructor" gracias al template del layout.
 */
export function createMetadata({
  title,
  description,
  path,
  type = "website",
}: CreateMetadataInput): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const url = absoluteUrl(canonical);
  const fullTitle = `${title} | ${SITE_NAME}`;
  const image = absoluteUrl(DEFAULT_OG_IMAGE);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      locale: "es_PE",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: DEFAULT_OG_IMAGE_WIDTH,
          height: DEFAULT_OG_IMAGE_HEIGHT,
          alt: DEFAULT_OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
