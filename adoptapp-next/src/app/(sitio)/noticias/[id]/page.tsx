import { notFound } from "next/navigation";
import { Suspense } from "react";
import { NewsDetail } from "@/features/noticias/news-detail";

export default function Page() {
  // Oculto por ahora: noticias solo existe en desarrollo.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <Suspense fallback={<p className="p-8">Cargando…</p>}>
      <NewsDetail />
    </Suspense>
  );
}
