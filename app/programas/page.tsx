import Programs from "@/sections/Programs";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Programas de vivienda",
  description: "Programas de vivienda: Bono Techo Propio, crédito MiVivienda y reforzamiento estructural.",
  path: "/programas",
});

export default function Programas() {
  return (
    <div className="pt-[var(--header-h)]">
      <Programs />
    </div>
  );
}
