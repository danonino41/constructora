import Contact from "@/sections/Contact";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Contacto",
  description: "Contáctanos y recibe orientación sin compromiso sobre tu proyecto de vivienda.",
  path: "/contacto",
});

export default function Contacto() {
  return (
    <div className="pt-32">
      <Contact />
    </div>
  );
}
