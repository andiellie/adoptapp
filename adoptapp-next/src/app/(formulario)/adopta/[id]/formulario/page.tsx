import { Suspense } from "react";
import { AdoptionForm } from "@/features/adopcion/adoption-form";

export default function Page() {
  return (
    <Suspense fallback={<p className="p-8">Cargando…</p>}>
      <AdoptionForm />
    </Suspense>
  );
}
