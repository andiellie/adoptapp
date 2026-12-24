import { Suspense } from "react";
import { PetDetail } from "@/features/mascotas/pet-detail";

export default function Page() {
  return (
    <Suspense fallback={<p className="p-8">Cargando…</p>}>
      <PetDetail />
    </Suspense>
  );
}
