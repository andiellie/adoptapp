import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Noticias } from "@/features/noticias/noticias";

export const metadata: Metadata = { title: "Noticias" };

export default function Page() {
  // Oculto por ahora: noticias solo existe en desarrollo.
  if (process.env.NODE_ENV === "production") notFound();

  return <Noticias />;
}
