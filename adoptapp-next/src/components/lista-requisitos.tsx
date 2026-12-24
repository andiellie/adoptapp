"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Camera01Icon, Home01Icon, SignatureIcon, UserCheck01Icon, VaccineIcon, Wallet01Icon } from "@hugeicons/core-free-icons";
import AnimatedList from "@/components/animated-list";

const requisitos = [
  { title: "Ser mayor de edad.", icono: UserCheck01Icon },
  { title: "Firmar una carta compromiso.", icono: SignatureIcon },
  { title: "Contar con solvencia económica.", icono: Wallet01Icon },
  { title: "Brindar seguimiento.", icono: Home01Icon },
  { title: "Copia de INE y comprobante de domicilio.", icono: Camera01Icon },
  { title: "Compromiso de vacunar y esterilizar si es cachorro.", icono: VaccineIcon },
];

// Lista de requisitos, sin animación por ahora.
export function ListaRequisitos() {
  return (
    <AnimatedList
      label="Requisitos para adoptar"
      items={requisitos}
      // Fila propia para que el texto largo baje de línea en vez de cortarse.
      renderItem={(item: (typeof requisitos)[number]) => (
        <>
          <span className="grid h-10 w-10 flex-none place-items-center rounded-[10px] bg-[#fdeef1] text-[#c8566e] [[role=option]:hover_&]:bg-white">
            <HugeiconsIcon icon={item.icono} size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1 font-body text-[18px] leading-snug">{item.title}</span>
        </>
      )}
      animation="none"
      selectOnHover={false}
      enableArrowNavigation={false}
      itemClassName="!cursor-default transition-colors hover:![background:#fdeef1] hover:![filter:none]"
      theme="light"
      width={1000}
      maxHeight={1200}
      showGradients={false}
      displayScrollbar={false}
      // Sin relleno lateral: las filas miden 1000px, igual que las tarjetas y el menú.
      className="mx-auto [&>[role=listbox]]:!px-0"
      // Sin el contenedor gris que envuelve los elementos.
      frame={false}
    />
  );
}
