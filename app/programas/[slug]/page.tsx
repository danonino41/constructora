import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Download,
  ExternalLink,
  HandCoins,
  HelpCircle,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { PROGRAMAS_DETALLE } from "@/data/programas";
import { PROGRAMA_VISUAL_POR_SLUG, PROGRAMAS_VISUAL } from "@/data/programas-visual";
import { createMetadata } from "@/lib/site";
import SectionNav from "@/sections/SectionNav";

const FONT = '"Myriad Pro", "Segoe UI", sans-serif';

const SECTIONS = [
  { id: "resumen", label: "El programa" },
  { id: "beneficios", label: "Beneficios" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "requisitos", label: "Requisitos" },
  { id: "faq", label: "Preguntas frecuentes" },
];

const BENEFIT_ICONS: LucideIcon[] = [BadgeCheck, HandCoins, ShieldCheck, KeyRound];

const NAV_OFFSET = 140;

export function generateStaticParams() {
  return Object.keys(PROGRAMAS_DETALLE).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const programa = PROGRAMAS_DETALLE[slug];
  if (!programa) return { title: "Programa no encontrado" };
  return createMetadata({
    title: programa.heroTitle,
    description: programa.heroSub,
    path: `/programas/${slug}`,
  });
}

export default async function ProgramaDetalle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programa = PROGRAMAS_DETALLE[slug];
  const visual = PROGRAMA_VISUAL_POR_SLUG[slug];

  if (!programa || !visual) notFound();

  const Icon = visual.icon;
  const otros = PROGRAMAS_VISUAL.filter((item) => item.slug !== slug);

  return (
    <div className="pt-[var(--header-h)]">
      <section className="relative overflow-hidden" style={{ background: "#0d0f14" }}>
        <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
          <div className="relative z-10 flex items-center px-6 py-14 md:py-20">
            <div className="w-full max-w-2xl mx-auto lg:ml-auto lg:mr-0 lg:pr-12">
              <Link
                href="/programas"
                className="inline-flex items-center gap-2 transition-colors hover:opacity-80"
                style={{ fontFamily: FONT, fontSize: "0.8rem", color: "#f5b700", letterSpacing: "0.08em" }}
              >
                <ArrowLeft size={14} /> VOLVER A PROGRAMAS
              </Link>

              <span
                className="inline-flex items-center gap-2 mt-7 px-3 py-1.5"
                style={{ background: "rgba(245,183,0,0.14)", color: "#f5b700", fontFamily: FONT, fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.16em", borderRadius: "999px", border: "1px solid rgba(245,183,0,0.35)" }}
              >
                <Icon size={14} /> PROGRAMA {visual.order} · {visual.tag}
              </span>

              <h1
                className="mt-4 text-white"
                style={{ fontFamily: FONT, fontWeight: 700, fontSize: "clamp(2.2rem, 4.4vw, 3.5rem)", lineHeight: 1.01, letterSpacing: "0.01em" }}
              >
                {programa.heroTitle}
              </h1>

              <p className="mt-4" style={{ fontFamily: FONT, fontWeight: 600, fontSize: "1.1rem", lineHeight: 1.55, color: "#f5b700" }}>
                {visual.tagline}
              </p>

              <p className="mt-5 max-w-2xl" style={{ fontFamily: FONT, fontSize: "1rem", lineHeight: 1.8, color: "#dfe6f0" }}>
                {programa.heroSub}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 px-6 py-3.5 font-bold transition-all hover:-translate-y-0.5"
                  style={{ fontFamily: FONT, fontSize: "0.9rem", letterSpacing: "0.08em", background: "#f5b700", color: "#0d0f14", borderRadius: "6px" }}
                >
                  SOLICITA INFORMACIÓN <ArrowRight size={16} />
                </Link>
                <a
                  href="https://wa.me/51993611523"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 font-bold transition-all hover:bg-white/10"
                  style={{ fontFamily: FONT, fontSize: "0.9rem", letterSpacing: "0.08em", color: "#ffffff", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.55)" }}
                >
                  <WhatsAppIcon size={16} /> WHATSAPP
                </a>
              </div>

              <div className="mt-9 grid sm:grid-cols-3 gap-3">
                {visual.facts.map((fact) => (
                  <div key={fact.label} className="p-4" style={{ borderRadius: "10px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)" }}>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: "0.98rem", lineHeight: 1.2, color: "#ffffff" }}>
                      {fact.value}
                    </div>
                    <div className="mt-1.5" style={{ fontFamily: FONT, fontSize: "0.72rem", lineHeight: 1.45, color: "#b9c6d8" }}>
                      {fact.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative min-h-[340px] lg:min-h-[660px]">
            <img
              src={visual.image}
              alt={visual.imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: visual.imagePosition ?? "center" }}
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "linear-gradient(90deg, #0d0f14 0%, rgba(13,15,20,0.55) 32%, rgba(13,15,20,0.08) 70%)" }}
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-40 lg:hidden"
              style={{ background: "linear-gradient(0deg, rgba(13,15,20,0.8) 0%, rgba(13,15,20,0) 100%)" }}
            />

            <span
              className="absolute top-5 right-5 inline-flex items-center gap-2 px-3 py-1.5"
              style={{ background: "rgba(13,15,20,0.62)", backdropFilter: "blur(8px)", color: "#ffffff", fontFamily: FONT, fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              <BadgeCheck size={14} style={{ color: "#f5b700" }} /> {visual.badge.toUpperCase()}
            </span>

            <span
              className="absolute bottom-6 right-6"
              style={{ fontFamily: FONT, fontWeight: 800, fontSize: "clamp(3.4rem, 7vw, 6rem)", lineHeight: 0.9, color: "rgba(255,255,255,0.2)" }}
            >
              {visual.order}
            </span>
          </div>
        </div>
      </section>

      <SectionNav sections={SECTIONS} offset={NAV_OFFSET} top="var(--header-h)" />

      <section id="resumen" className="py-16 md:py-20 bg-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-start">
          <div>
            <span style={{ fontFamily: FONT, fontSize: "0.72rem", fontWeight: 700, color: "#b58900", letterSpacing: "0.2em" }}>
              ¿QUÉ ES?
            </span>
            <h2 className="mt-2" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", color: "#3d3d3c", lineHeight: 1.05 }}>
              EN POCAS PALABRAS
            </h2>

            {programa.intro.map((parrafo, index) => (
              <p key={index} className="mt-5" style={{ fontFamily: FONT, fontSize: "1rem", lineHeight: 1.85, color: "#4a4a49" }}>
                {parrafo}
              </p>
            ))}

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {programa.beneficios.slice(0, 2).map((beneficio) => (
                <div key={beneficio.title} className="p-5" style={{ borderRadius: "10px", background: "#f8f8f8", border: "1px solid #eceae4" }}>
                  <b style={{ fontFamily: FONT, fontSize: "0.95rem", color: "#173B66" }}>{beneficio.title}</b>
                  <p className="mt-1.5" style={{ fontFamily: FONT, fontSize: "0.86rem", lineHeight: 1.6, color: "#5c5c5a" }}>
                    {beneficio.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="p-7 md:p-8 h-fit lg:sticky lg:top-40" style={{ borderRadius: "14px", background: "#173B66" }}>
            <div className="flex items-center gap-3">
              <span className="grid place-items-center" style={{ width: 42, height: 42, borderRadius: "10px", background: "rgba(245,183,0,0.16)", border: "1px solid rgba(245,183,0,0.35)" }}>
                <Icon size={20} style={{ color: "#f5b700" }} />
              </span>
              <h3 className="text-white" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "1.1rem", letterSpacing: "0.03em" }}>
                ¿PARA QUIÉN ES?
              </h3>
            </div>

            <div className="mt-5 flex flex-col gap-3.5">
              {programa.paraQuien.map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2 size={17} style={{ color: "#f5b700", flexShrink: 0, marginTop: "3px" }} />
                  <span style={{ fontFamily: FONT, fontSize: "0.92rem", lineHeight: 1.6, color: "#dfe6f0" }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.16)" }}>
              <Link
                href="/requisitos"
                className="inline-flex items-center gap-2 font-bold transition-all hover:gap-3"
                style={{ fontFamily: FONT, fontSize: "0.85rem", color: "#f5b700", letterSpacing: "0.04em" }}
              >
                VER TODOS LOS REQUISITOS <ArrowRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section id="beneficios" className="py-16 md:py-20 scroll-mt-36" style={{ background: "#f8f8f8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <span style={{ fontFamily: FONT, fontSize: "0.72rem", fontWeight: 700, color: "#b58900", letterSpacing: "0.2em" }}>
              LO QUE OBTIENES
            </span>
            <h2 className="mt-2" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", color: "#3d3d3c", lineHeight: 1.05 }}>
              BENEFICIOS DEL PROGRAMA
            </h2>
            <p className="mt-4" style={{ fontFamily: FONT, fontSize: "1rem", lineHeight: 1.8, color: "#5c5c5a" }}>
              Esto es lo que el programa pone a tu favor y lo que nosotros complementamos con gestión y obra.
            </p>
          </div>

          <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {programa.beneficios.map((beneficio, index) => {
              const BenefitIcon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
              return (
                <div
                  key={beneficio.title}
                  className="relative p-6 flex flex-col overflow-hidden"
                  style={{ borderRadius: "12px", background: "#ffffff", border: "1px solid #eceae4" }}
                >
                  <span aria-hidden className="absolute left-0 top-0 h-1 w-full" style={{ background: index === 0 ? "#f5b700" : "rgba(23,59,102,0.16)" }} />
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid place-items-center" style={{ width: 44, height: 44, borderRadius: "10px", background: "rgba(245,183,0,0.14)", border: "1px solid rgba(245,183,0,0.35)" }}>
                      <BenefitIcon size={20} style={{ color: "#173B66" }} />
                    </span>
                    <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: "1.5rem", color: "#eef0f3" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "1.02rem", color: "#3d3d3c", lineHeight: 1.3 }}>
                    {beneficio.title}
                  </h3>
                  <p className="mt-2" style={{ fontFamily: FONT, fontSize: "0.88rem", lineHeight: 1.65, color: "#5c5c5a" }}>
                    {beneficio.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-16 md:py-20 bg-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="max-w-3xl">
              <span style={{ fontFamily: FONT, fontSize: "0.72rem", fontWeight: 700, color: "#b58900", letterSpacing: "0.2em" }}>
                PASO A PASO
              </span>
              <h2 className="mt-2" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", color: "#3d3d3c", lineHeight: 1.05 }}>
                CÓMO FUNCIONA
              </h2>
            </div>
            <p className="max-w-md" style={{ fontFamily: FONT, fontSize: "0.94rem", lineHeight: 1.7, color: "#6b6b69" }}>
              Tú no tienes que resolver el trámite solo. Nosotros coordinamos con el MVCS y con la entidad financiera según el programa.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {programa.pasos.map((paso, index) => {
              const PasoIcon = paso.icon;
              return (
                <div key={paso.title} className="relative p-7" style={{ borderRadius: "12px", border: "1px solid #eceae4", background: "#ffffff" }}>
                  <span aria-hidden className="absolute left-7 right-7 top-0 h-1" style={{ background: index === 0 ? "#f5b700" : "#e4e7ec", borderRadius: "0 0 4px 4px" }} />
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid place-items-center" style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(245,183,0,0.14)", border: "1px solid rgba(245,183,0,0.35)" }}>
                      <PasoIcon size={21} style={{ color: "#173B66" }} />
                    </span>
                    <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: "2.1rem", lineHeight: 1, color: "#eef0f3" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "1.08rem", color: "#3d3d3c" }}>
                    {paso.title}
                  </h3>
                  <p className="mt-2" style={{ fontFamily: FONT, fontSize: "0.9rem", lineHeight: 1.65, color: "#5c5c5a" }}>
                    {paso.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 p-5" style={{ borderRadius: "10px", background: "#f8f8f8", borderLeft: "4px solid #f5b700" }}>
            <HelpCircle size={18} style={{ color: "#f5b700", flexShrink: 0 }} />
            <p style={{ fontFamily: FONT, fontSize: "0.9rem", lineHeight: 1.65, color: "#4a4a49" }}>
              <b>¿Tienes dudas sobre tu caso?</b> Revisamos tus documentos y te decimos qué falta antes de iniciar la postulación.
            </p>
          </div>
        </div>
      </section>

      <section id="requisitos" className="py-16 md:py-20 scroll-mt-36" style={{ background: "#173B66" }}>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <span className="inline-block px-3 py-1.5" style={{ background: "#f5b700", color: "#0d0f14", fontFamily: FONT, fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.16em", borderRadius: "3px" }}>
              REQUISITOS
            </span>
            <h2 className="mt-4 text-white" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", lineHeight: 1.05 }}>
              LO QUE TIENES QUE CUMPLIR
            </h2>
            <p className="mt-4" style={{ fontFamily: FONT, fontSize: "0.98rem", lineHeight: 1.8, color: "#dfe6f0" }}>
              Estos son los requisitos generales del programa. Antes de postular revisamos tu caso para confirmar que todo esté en orden.
            </p>

            <div className="mt-7 flex flex-col gap-3.5">
              {programa.requisitos.map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2 size={18} style={{ color: "#f5b700", flexShrink: 0, marginTop: "3px" }} />
                  <span style={{ fontFamily: FONT, fontSize: "0.98rem", lineHeight: 1.6, color: "#eef1f5" }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://wa.me/51993611523"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 font-bold transition-all hover:opacity-90"
                style={{ fontFamily: FONT, fontSize: "0.88rem", letterSpacing: "0.06em", background: "#f5b700", color: "#0d0f14", borderRadius: "6px" }}
              >
                <Download size={15} /> SOLICITA LA LISTA
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 px-6 py-3.5 font-bold transition-all hover:bg-white/10"
                style={{ fontFamily: FONT, fontSize: "0.88rem", letterSpacing: "0.06em", color: "#ffffff", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.55)" }}
              >
                SOLICITA INFORMACIÓN
              </Link>
            </div>
          </div>

          <aside className="p-7 md:p-8" style={{ borderRadius: "14px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.16)" }}>
            <h3 className="text-white" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "1.15rem" }}>
              ¿NO SABES SI CALIFICAS?
            </h3>
            <p className="mt-3" style={{ fontFamily: FONT, fontSize: "0.94rem", lineHeight: 1.75, color: "#dfe6f0" }}>
              No te preocupes por memorizar las reglas. Cuéntanos si tienes terreno, si buscas comprar, cuántos ingresos tiene tu familia y qué documentos tienes. Un asesor revisa tu caso con la normativa vigente.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              {["Revisión de tu situación", "Lista de documentos actualizada", "Orientación sin compromiso"].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <BadgeCheck size={16} style={{ color: "#f5b700", flexShrink: 0 }} />
                  <span style={{ fontFamily: FONT, fontSize: "0.88rem", color: "#eef1f5" }}>{item}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/51993611523?text=Hola%2C%20quiero%20saber%20si%20califico%20para%20el%20programa."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 font-bold hover:opacity-80"
              style={{ fontFamily: FONT, fontSize: "0.88rem", color: "#f5b700", letterSpacing: "0.04em" }}
            >
              <WhatsAppIcon size={16} /> ESCRÍBENOS POR WHATSAPP
            </a>
          </aside>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-20 bg-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-40">
            <span style={{ fontFamily: FONT, fontSize: "0.72rem", fontWeight: 700, color: "#b58900", letterSpacing: "0.2em" }}>
              RESUELVE TUS DUDAS
            </span>
            <h2 className="mt-2" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", color: "#3d3d3c", lineHeight: 1.05 }}>
              PREGUNTAS FRECUENTES
            </h2>
            <p className="mt-4" style={{ fontFamily: FONT, fontSize: "0.96rem", lineHeight: 1.75, color: "#5c5c5a" }}>
              Las dudas que más recibimos sobre este programa, respondidas en simple.
            </p>

            <div className="mt-6 p-5" style={{ borderRadius: "12px", background: "#f8f8f8", border: "1px solid #eceae4" }}>
              <b style={{ fontFamily: FONT, fontSize: "0.95rem", color: "#3d3d3c" }}>¿Tu pregunta no está aquí?</b>
              <p className="mt-1.5" style={{ fontFamily: FONT, fontSize: "0.86rem", lineHeight: 1.6, color: "#6b6b69" }}>
                Escríbenos y un asesor te responde según tu caso.
              </p>
              <a
                href="https://wa.me/51993611523"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-bold transition-all hover:gap-3"
                style={{ fontFamily: FONT, fontSize: "0.84rem", color: "#173B66" }}
              >
                <WhatsAppIcon size={15} style={{ color: "#f5b700" }} /> HABLAR CON UN ASESOR
              </a>
            </div>
          </div>

          <div>
            <div className="divide-y" style={{ borderTop: "1px solid #eceae4", borderBottom: "1px solid #eceae4" }}>
              {programa.faq.map((item) => (
                <details key={item.q} className="group">
                  <summary
                    className="flex items-center justify-between gap-4 py-4 px-4 cursor-pointer list-none transition-colors hover:bg-[#f8f8f8]"
                    style={{ fontFamily: FONT, fontWeight: 600, fontSize: "0.98rem", color: "#3d3d3c" }}
                  >
                    {item.q}
                    <span className="shrink-0 transition-transform duration-300 group-open:rotate-180" style={{ color: "#f5b700" }}>▾</span>
                  </summary>
                  <p className="px-4 pb-5" style={{ fontFamily: FONT, fontSize: "0.95rem", lineHeight: 1.75, color: "#5c5c5a" }}>
                    {item.a}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span style={{ fontFamily: FONT, fontSize: "0.8rem", color: "#8a9199" }}>
                Fuentes oficiales:
              </span>
              <div className="flex flex-wrap gap-3">
                {programa.fuentes.map((fuente) => (
                  <a
                    key={fuente.label}
                    href={fuente.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:opacity-80"
                    style={{ fontFamily: FONT, fontSize: "0.84rem", color: "#173B66", fontWeight: 600 }}
                  >
                    {fuente.label} <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16" style={{ background: "#f8f8f8" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-7">
            <div>
              <span style={{ fontFamily: FONT, fontSize: "0.72rem", fontWeight: 700, color: "#b58900", letterSpacing: "0.2em" }}>
                SIGUE EXPLORANDO
              </span>
              <h2 className="mt-2" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)", color: "#3d3d3c", lineHeight: 1.05 }}>
                OTROS PROGRAMAS
              </h2>
            </div>
            <Link
              href="/programas"
              className="inline-flex items-center gap-2 font-bold transition-all hover:gap-3"
              style={{ fontFamily: FONT, fontSize: "0.84rem", color: "#173B66" }}
            >
              VER TODOS <ArrowRight size={15} style={{ color: "#f5b700" }} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {otros.map((otro) => {
              const OtroIcon = otro.icon;
              const detalle = PROGRAMAS_DETALLE[otro.slug];
              return (
                <Link
                  key={otro.slug}
                  href={`/programas/${otro.slug}`}
                  className="group flex flex-col sm:flex-row overflow-hidden"
                  style={{ borderRadius: "12px", background: "#ffffff", border: "1px solid #eceae4" }}
                >
                  <div className="relative sm:w-2/5 shrink-0 overflow-hidden" style={{ minHeight: 170 }}>
                    <img
                      src={otro.image}
                      alt={otro.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(13,15,20,0.55) 0%, rgba(13,15,20,0.05) 70%)" }} />
                    <span
                      className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1"
                      style={{ background: "rgba(13,15,20,0.62)", color: "#ffffff", fontFamily: FONT, fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", borderRadius: "999px" }}
                    >
                      <OtroIcon size={12} style={{ color: "#f5b700" }} /> {otro.order}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <span style={{ fontFamily: FONT, fontSize: "0.64rem", fontWeight: 700, color: "#b58900", letterSpacing: "0.14em" }}>
                      {otro.tag}
                    </span>
                    <h3 className="mt-1.5" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "1.1rem", color: "#3d3d3c", lineHeight: 1.2 }}>
                      {detalle.heroTitle}
                    </h3>
                    <p className="mt-1.5" style={{ fontFamily: FONT, fontSize: "0.84rem", lineHeight: 1.55, color: "#6b6b69" }}>
                      {otro.tagline}
                    </p>
                    <span className="mt-auto pt-4 inline-flex items-center gap-2 font-bold transition-all group-hover:gap-3" style={{ fontFamily: FONT, fontSize: "0.8rem", color: "#173B66" }}>
                      VER PROGRAMA <ArrowRight size={14} style={{ color: "#f5b700" }} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "#173B66" }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span style={{ fontFamily: FONT, fontSize: "0.72rem", fontWeight: 700, color: "#f5b700", letterSpacing: "0.2em" }}>
            DA EL PRIMER PASO
          </span>
          <h2 className="mt-3 text-white" style={{ fontFamily: FONT, fontWeight: 700, fontSize: "clamp(1.9rem, 3.6vw, 2.7rem)", lineHeight: 1.05 }}>
            TU CASA PROPIA EMPIEZA CON UNA CONVERSACIÓN
          </h2>
          <p className="mt-4" style={{ fontFamily: FONT, fontSize: "1rem", lineHeight: 1.75, color: "#dfe6f0" }}>
            Cuéntanos tu situación y te orientamos sin compromiso: qué programa te corresponde, qué necesitas y cuáles son los siguientes pasos.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-8 py-3.5 font-bold transition-all hover:opacity-90"
              style={{ fontFamily: FONT, fontSize: "0.92rem", letterSpacing: "0.08em", background: "#f5b700", color: "#0d0f14", borderRadius: "6px" }}
            >
              SOLICITA INFORMACIÓN <ArrowRight size={16} />
            </Link>
            <a
              href="https://wa.me/51993611523"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 font-bold transition-all hover:bg-white/10"
              style={{ fontFamily: FONT, fontSize: "0.92rem", letterSpacing: "0.08em", color: "#ffffff", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.6)" }}
            >
              <WhatsAppIcon size={16} /> WHATSAPP
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
