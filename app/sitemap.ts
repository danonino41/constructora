import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { PROGRAMAS_DETALLE } from "@/data/programas";
import { SERVICIOS_DETALLE } from "@/data/servicios";
import { PROYECTOS_MODELOS } from "@/data/proyectos";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/programas", changeFrequency: "monthly", priority: 0.9 },
  { path: "/requisitos", changeFrequency: "monthly", priority: 0.9 },
  { path: "/proyectos", changeFrequency: "monthly", priority: 0.9 },
  { path: "/servicios", changeFrequency: "monthly", priority: 0.9 },
  { path: "/nosotros", changeFrequency: "yearly", priority: 0.7 },
  { path: "/galeria", changeFrequency: "weekly", priority: 0.7 },
  { path: "/faqs", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contacto", changeFrequency: "yearly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const programEntries: MetadataRoute.Sitemap = Object.keys(PROGRAMAS_DETALLE).map((slug) => ({
    url: absoluteUrl(`/programas/${slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = Object.keys(SERVICIOS_DETALLE).map((slug) => ({
    url: absoluteUrl(`/servicios/${slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectEntries: MetadataRoute.Sitemap = PROYECTOS_MODELOS.map((modelo) => ({
    url: absoluteUrl(`/proyectos/${modelo.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...programEntries, ...serviceEntries, ...projectEntries];
}
