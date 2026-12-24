import { Suspense } from "react";
import { Navigation } from "@/components/navigation";

export default function FormularioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense>
        <Navigation />
      </Suspense>
      <main className="flex-1">{children}</main>
    </>
  );
}
