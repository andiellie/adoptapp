import type { Metadata } from "next";
import { Home } from "@/features/inicio/home";

export const metadata: Metadata = { title: "Inicio" };

export default function Page() {
  return <Home />;
}
