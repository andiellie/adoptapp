"use client";

import { useState } from "react";
import Link from "next/link";
import { pets } from "@/features/mascotas/data";
import { PetCard } from "@/features/mascotas/pet-card";
import { SpeciesTabs } from "@/features/mascotas/species-tabs";

// Con `limite` se usa dentro de la landing: sin margen de página y con un máximo de tarjetas.
export function Adopta({ limite }: { limite?: number } = {}) {
  const [selectedSpecies, setSelectedSpecies] = useState<"perro" | "gato">("perro");

  const filteredPets = pets.filter((pet) => pet.species === selectedSpecies);

  return (
    <div className={limite ? "bg-white" : "min-h-screen bg-white pt-[70px] sm:pt-[80px] lg:pt-[90px]"}>
      {/* Species Tabs */}
      <SpeciesTabs
        selectedSpecies={selectedSpecies}
        onSelectSpecies={setSelectedSpecies}
      />

      {/* Contenido Principal */}
      <div className={limite ? "mx-auto max-w-[1200px] py-8" : "max-w-[1728px] mx-auto px-4 sm:px-6 lg:px-[112px] py-8"}>
        <div>
          <div>
        {/* El conteo no se ve; solo lo anuncia el lector de pantalla al cambiar de pestaña. */}
        <p role="status" className="sr-only">
          {filteredPets.length} {selectedSpecies === "perro" ? "perros" : "gatos"} en adopción
        </p>
        {/* Pets Grid */}
        <div className="grid grid-cols-2 gap-4 mb-12 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {filteredPets.slice(0, limite).map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>

        {limite && (
          <div className="text-center">
            <Link href="/adopta" className="inline-flex min-h-[48px] items-center rounded-[25px] bg-[#c8566e] px-8 font-body text-[16px] font-bold text-white hover:bg-[#b0445c]">
              Ver todas las mascotas
            </Link>
          </div>
        )}

          </div>
        </div>
      </div>
    </div>
  );
}