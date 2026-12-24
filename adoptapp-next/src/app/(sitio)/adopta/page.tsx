import type { Metadata } from "next";
import { Adopta } from "@/features/mascotas/adopta";

export const metadata: Metadata = { title: "Adopta" };

export default function Page() {
  return <Adopta />;
}
