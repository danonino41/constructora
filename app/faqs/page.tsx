import Faq from "@/sections/Faq";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Preguntas frecuentes",
  description: "Resolvemos las dudas más frecuentes sobre nuestros programas y servicios.",
  path: "/faqs",
});

export default function Faqs() {
  return (
    <div className="pt-32">
      <Faq />
    </div>
  );
}
