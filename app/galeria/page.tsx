import Gallery from "@/sections/Gallery";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Galería",
  description: "Galería de obras, modelos y evidencia de nuestros proyectos de construcción.",
  path: "/galeria",
});

export default function Galeria() {
  return (
    <div className="pt-32">
      <h1 className="sr-only">Galería de obras y proyectos de Consorcio Constructor</h1>
      <Gallery />
    </div>
  );
}
