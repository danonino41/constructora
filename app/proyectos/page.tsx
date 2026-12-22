import Projects from "@/sections/Projects";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Proyectos",
  description: "Conoce los modelos de vivienda y proyectos que construimos a nivel nacional.",
  path: "/proyectos",
});

export default function Proyectos() {
  return (
    <div className="pt-[var(--header-h)]">
      <Projects />
    </div>
  );
}
