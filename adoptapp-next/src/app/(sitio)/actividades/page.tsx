import type { Metadata } from "next";
import { Actividades } from "@/features/info/actividades";

export const metadata: Metadata = { title: "Actividades" };

export default function Page() {
  return <Actividades />;
}
