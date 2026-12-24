import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DesignSystem } from "@/features/info/design-system";

export const metadata: Metadata = { title: "Design system" };

export default function Page() {
  // Interno: el design system solo existe en desarrollo.
  if (process.env.NODE_ENV === "production") notFound();
  return <DesignSystem />;
}
