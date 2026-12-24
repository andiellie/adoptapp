import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Pet } from "@/features/mascotas/data";

const edades = { cachorro: "Cachorro", adulto: "Adulto", senior: "Senior" };
const tamanos = { mini: "Mini", chico: "Chico", mediano: "Mediano", grande: "Grande" };

export function PetCard({ pet }: { pet: Pet }) {
  const datos = [edades[pet.ageCategory], pet.gender === "macho" ? "Macho" : "Hembra", tamanos[pet.size]];

  return (
    <Link
      href={`/adopta/${pet.id}`}
      className="group flex h-full flex-col rounded-[24px] border border-[#ececec] bg-white p-2 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(24,24,27,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#191919] motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-[#f4f4f5]">
        <img
          loading="lazy"
          src={pet.image}
          alt={pet.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-body text-[12px] font-medium text-[#191919] backdrop-blur">
          <MapPin className="h-3 w-3 text-[#c8566e]" aria-hidden="true" />
          {pet.distance} km
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-2 pb-2 pt-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-heading text-[18px] font-semibold leading-tight text-[#191919] sm:text-[20px]">{pet.name}</h3>
            <p className="truncate font-body text-[14px] text-[#595959]">{pet.breed}</p>
          </div>
          <span aria-hidden="true" className="hidden h-9 w-9 flex-none place-items-center rounded-full bg-[#fdeef1] text-[#c8566e] transition-colors group-hover:bg-[#c8566e] group-hover:text-white sm:grid">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <ul className="mt-auto flex flex-wrap gap-1.5">
          {datos.map((dato) => (
            <li key={dato} className="rounded-full bg-[#f5f5f4] px-2.5 py-1 font-body text-[12px] text-[#3f3f46]">
              {dato}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
