import type { Metadata } from "next";
import { Requisitos } from "@/features/info/requisitos";

export const metadata: Metadata = { title: "Requisitos" };

export default function Page() {
  return <Requisitos />;
}
