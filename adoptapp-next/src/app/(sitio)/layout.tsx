import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense>
        <Navigation />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
