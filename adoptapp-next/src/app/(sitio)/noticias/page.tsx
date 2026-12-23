import type { Metadata } from "next";
import { Noticias } from "@/features/noticias/noticias";

export const metadata: Metadata = { title: "Noticias" };

export default function Page() {
  return <Noticias />;
}
