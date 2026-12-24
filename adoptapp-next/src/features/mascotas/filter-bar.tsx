"use client";

import { useState } from "react";
import { ChevronDown, Mars, SlidersHorizontal, Venus } from "lucide-react";
import type { Pet } from "@/features/mascotas/data";

const iconoPerro = "/assets/2fc3c1efa4e539863af4bd12082661f70c271920.webp";
const iconoGato = "/assets/cat-silhouette.svg";

export interface FilterState {
  gender: Pet["gender"] | null;
  ageCategory: Pet["ageCategory"] | null;
  size: "chico" | "mediano" | "grande" | null;
  temperaments: string[];
}

export const sinFiltros: FilterState = { gender: null, ageCategory: null, size: null, temperaments: [] };

// La raíz cubre masculino y femenino: "cariñoso" y "cariñosa".
const temperamentos = [
  { texto: "Sociable", raiz: "sociable" },
  { texto: "Juguetón", raiz: "juguet" },
  { texto: "Tranquilo", raiz: "tranquil" },
  { texto: "Serio", raiz: "seri" },
  { texto: "Cariñoso", raiz: "cariños" },
];

export function cumpleFiltros(pet: Pet, filtros: FilterState) {
  const rasgos = [pet.personalityType, pet.temperament, ...pet.personality].join(" ").toLowerCase();
  // El tamaño "mini" entra en "chico".
  const talla = pet.size === "mini" ? "chico" : pet.size;
  return (
    (!filtros.gender || pet.gender === filtros.gender) &&
    (!filtros.ageCategory || pet.ageCategory === filtros.ageCategory) &&
    (!filtros.size || talla === filtros.size) &&
    (filtros.temperaments.length === 0 || filtros.temperaments.some((raiz) => rasgos.includes(raiz)))
  );
}

const generos = [
  { valor: "macho", Icono: Mars, texto: "Macho" },
  { valor: "hembra", Icono: Venus, texto: "Hembra" },
] as const;

const edades = [
  { valor: "cachorro", texto: "Cachorro" },
  { valor: "adulto", texto: "Adulto" },
  { valor: "senior", texto: "Anciano" },
] as const;

const tallas = [
  { valor: "chico", texto: "Chico", clase: "h-5" },
  { valor: "mediano", texto: "Mediano", clase: "h-7" },
  { valor: "grande", texto: "Grande", clase: "h-9" },
] as const;

const titulo = "mb-4 text-center font-heading text-[18px] font-semibold text-[#191919]";
const foco = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#191919]";

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  selectedSpecies: "perro" | "gato";
}

export function FilterBar({ filters, onFilterChange, selectedSpecies }: FilterBarProps) {
  const [abierto, setAbierto] = useState(false);
  const activos =
    [filters.gender, filters.ageCategory, filters.size].filter(Boolean).length + filters.temperaments.length;

  // Volver a tocar una opción activa la quita.
  const alternar = <K extends "gender" | "ageCategory" | "size">(clave: K, valor: FilterState[K]) =>
    onFilterChange({ ...filters, [clave]: filters[clave] === valor ? null : valor });

  const alternarTemperamento = (raiz: string) =>
    onFilterChange({
      ...filters,
      temperaments: filters.temperaments.includes(raiz)
        ? filters.temperaments.filter((t) => t !== raiz)
        : [...filters.temperaments, raiz],
    });

  const icono = selectedSpecies === "perro" ? iconoPerro : iconoGato;

  return (
    <aside aria-label="Filtros" className="rounded-[6px] bg-[#dedede] font-body text-[#191919] lg:sticky lg:top-[110px] lg:max-h-[calc(100svh-130px)] lg:w-[260px] lg:overflow-y-auto">
      <div className="flex min-h-[52px] items-center justify-between gap-3 px-5 lg:hidden">
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="panel-filtros"
          onClick={() => setAbierto(!abierto)}
          className={`flex min-h-[44px] flex-1 items-center gap-2 rounded-[6px] text-left font-heading text-[18px] font-semibold ${foco}`}
        >
          <SlidersHorizontal aria-hidden="true" className="h-5 w-5" />
          Filtros{activos > 0 && ` (${activos})`}
          <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform ${abierto ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div id="panel-filtros" className={`${abierto ? "flex" : "hidden"} flex-col items-center gap-8 px-4 py-6 lg:flex`}>
        <div role="group" aria-labelledby="filtro-genero">
          <p id="filtro-genero" className={titulo}>Género</p>
          <div className="flex justify-center gap-6">
            {generos.map(({ valor, Icono, texto }) => (
              <button
                key={valor}
                type="button"
                aria-label={texto}
                title={texto}
                aria-pressed={filters.gender === valor}
                onClick={() => alternar("gender", valor)}
                className={`flex h-[60px] w-[60px] items-center justify-center rounded-full transition-colors ${foco} ${filters.gender === valor ? "bg-[#191919] text-white" : "hover:bg-white/60"}`}
              >
                <Icono aria-hidden="true" className="h-11 w-11" />
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-labelledby="filtro-edad">
          <p id="filtro-edad" className={titulo}>Edad</p>
          <div className="relative flex flex-col">
            {/* Riel vertical; la perilla marca la edad elegida */}
            <span aria-hidden="true" className="absolute bottom-[22px] left-[11px] top-[22px] w-[5px] rounded-full bg-white" />
            {edades.map(({ valor, texto }) => (
              <button
                key={valor}
                type="button"
                aria-pressed={filters.ageCategory === valor}
                onClick={() => alternar("ageCategory", valor)}
                className={`relative flex min-h-[52px] items-center gap-5 rounded-[6px] pr-3 text-left text-[16px] ${foco} ${filters.ageCategory === valor ? "font-bold" : ""}`}
              >
                <span aria-hidden="true" className={`h-[27px] w-[27px] shrink-0 rounded-full transition-colors ${filters.ageCategory === valor ? "border-[6px] border-white bg-[#191919] shadow" : ""}`} />
                {texto}
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-labelledby="filtro-talla">
          <p id="filtro-talla" className={titulo}>Tamaño</p>
          <div className="flex items-end justify-center gap-2">
            {tallas.map(({ valor, texto, clase }) => (
              <button
                key={valor}
                type="button"
                aria-label={texto}
                title={texto}
                aria-pressed={filters.size === valor}
                onClick={() => alternar("size", valor)}
                className={`flex h-[60px] w-[68px] items-end justify-center rounded-[6px] pb-2 transition-colors ${foco} ${filters.size === valor ? "bg-white shadow" : "hover:bg-white/60"}`}
              >
                <img src={icono} alt="" className={`w-auto max-w-full object-contain brightness-0 ${clase}`} />
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-labelledby="filtro-temperamento">
          <p id="filtro-temperamento" className={titulo}>Temperamento</p>
          <div className="flex flex-wrap justify-center gap-2">
            {temperamentos.map(({ texto, raiz }) => (
              <button
                key={raiz}
                type="button"
                aria-pressed={filters.temperaments.includes(raiz)}
                onClick={() => alternarTemperamento(raiz)}
                className={`min-h-[36px] rounded-full px-4 text-[14px] transition-colors ${foco} ${filters.temperaments.includes(raiz) ? "bg-[#191919] text-white" : "bg-white hover:bg-[#f2f2f2]"}`}
              >
                {texto.toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {activos > 0 && (
          <button
            type="button"
            onClick={() => onFilterChange(sinFiltros)}
            className={`min-h-[44px] rounded-[6px] text-[14px] underline underline-offset-4 ${foco}`}
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </aside>
  );
}
