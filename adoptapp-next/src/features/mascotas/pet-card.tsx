import Link from "next/link";
import type { Pet } from "@/features/mascotas/data";

export function PetCard({ pet }: { pet: Pet }) {
  return (
    <Link
      href={`/adopta/${pet.id}`}
      className="group"
    >
      <div className="bg-white rounded-[50px] overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 relative">
        {/* Distance Badge */}
        <div className="absolute top-3 right-3 bg-[#4074d4] text-white rounded-full px-3 py-1 text-[12px] font-body tracking-[-0.02em] font-bold z-10 shadow-md">
          📍 {pet.distance}km
        </div>
        
        <div className="aspect-square overflow-hidden">
          <img
            loading="lazy"
            src={pet.image}
            alt={pet.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <div className="text-center mb-3">
            <h3 className="font-heading font-semibold text-[16px] text-[#1e1e1e] mb-1">
              {pet.name}
            </h3>
            <p className="font-body tracking-[-0.02em] text-[14px] text-[#666]">
              {pet.breed}
            </p>
          </div>
          
          {/* Quick Info Tags */}
          <div className="flex gap-2 justify-center flex-wrap">
            <span className="bg-[#f9fcf3] rounded-full px-2 py-1 text-[10px] font-body tracking-[-0.02em] font-medium text-[#1e1e1e]">
              {pet.ageCategory === "cachorro" ? "🐾 Cachorro" : pet.ageCategory === "senior" ? "👴 Senior" : "🐕 Adulto"}
            </span>
            <span className="bg-[#fff5f0] rounded-full px-2 py-1 text-[10px] font-body tracking-[-0.02em] font-medium text-[#1e1e1e]">
              {pet.size === "mini" ? "Mini" : pet.size === "chico" ? "Chico" : pet.size === "mediano" ? "Med" : "Grande"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
