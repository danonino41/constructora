import type { LucideIcon } from "lucide-react";
import { House, Landmark, ShieldCheck } from "lucide-react";

import techoPropioImg from "@/imports/casa-terminada-amarillo-un-piso.jpeg";
import reforzamientoImg from "@/imports/evidencia-avance.jpg";
import miviviendaImg from "@/imports/casa de 2 pisos terminada.jpeg";

export type ProgramaVisual = {
  slug: string;
  order: string;
  tag: string;
  tagline: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  badge: string;
  icon: LucideIcon;
  facts: { value: string; label: string }[];
};

export const PROGRAMAS_VISUAL: ProgramaVisual[] = [
  {
    slug: "techo-propio",
    order: "01",
    tag: "BONO DEL ESTADO",
    tagline: "El bono que no se devuelve para tu primera vivienda.",
    image: techoPropioImg.src,
    imageAlt: "Vivienda terminada construida con el Bono Familiar Habitacional",
    imagePosition: "center",
    badge: "Bono Familiar Habitacional",
    icon: House,
    facts: [
      { value: "S/ 3,715", label: "Tope de ingreso para compra" },
      { value: "S/ 2,706", label: "Tope de ingreso para construcción" },
      { value: "No se devuelve", label: "Es un subsidio del Estado" },
    ],
  },
  {
    slug: "reforzamiento",
    order: "02",
    tag: "SUBSIDIO NO REEMBOLSABLE",
    tagline: "Protege tu casa y a tu familia frente a un sismo.",
    image: reforzamientoImg.src,
    imageAlt: "Obra de reforzamiento estructural con ingeniería certificada",
    imagePosition: "center",
    badge: "Refuerzo sísmico",
    icon: ShieldCheck,
    facts: [
      { value: "Subsidio", label: "Financia el refuerzo estructural" },
      { value: "No se devuelve", label: "No genera deuda" },
      { value: "MVCS", label: "Proyecto inscrito y coordinado" },
    ],
  },
  {
    slug: "credito-mivivienda",
    order: "03",
    tag: "CRÉDITO HIPOTECARIO",
    tagline: "Financia tu vivienda con el respaldo del Bono del Buen Pagador.",
    image: miviviendaImg.src,
    imageAlt: "Vivienda de dos pisos terminada con financiamiento MiVivienda",
    imagePosition: "center",
    badge: "Bono del Buen Pagador",
    icon: Landmark,
    facts: [
      { value: "Hasta 90 %", label: "De financiamiento de la vivienda" },
      { value: "Bono del Buen Pagador", label: "Reduce tu deuda si pagas puntual" },
      { value: "Compra o construcción", label: "Elige la modalidad que necesitas" },
    ],
  },
];

export const PROGRAMA_VISUAL_POR_SLUG: Record<string, ProgramaVisual> = Object.fromEntries(
  PROGRAMAS_VISUAL.map((programa) => [programa.slug, programa])
);
