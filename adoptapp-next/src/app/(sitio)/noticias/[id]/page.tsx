import { Suspense } from "react";
import { NewsDetail } from "@/features/noticias/news-detail";

export default function Page() {
  return (
    <Suspense fallback={<p className="p-8">Cargando…</p>}>
      <NewsDetail />
    </Suspense>
  );
}
