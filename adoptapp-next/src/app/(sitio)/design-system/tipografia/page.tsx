import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Tipografia } from "@/features/design-system/tipografia";

export const metadata: Metadata = { title: "Design system: tipografía" };

export default function Page() {
  // Interno: el design system solo existe en desarrollo.
  if (process.env.NODE_ENV === "production") notFound();
  return <Tipografia />;
}
