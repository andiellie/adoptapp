import type { Metadata } from "next";
import { Contacto } from "@/features/info/contacto";

export const metadata: Metadata = { title: "Contacto" };

export default function Page() {
  return <Contacto />;
}
