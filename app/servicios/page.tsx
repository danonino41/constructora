import Services from "@/sections/Services";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Servicios",
  description:
    "Construimos tu vivienda de principio a fin: evaluación, expediente, bono y obra con supervisión técnica hasta la entrega de llaves.",
  path: "/servicios",
});

export default function Servicios() {
  return <Services />;
}
