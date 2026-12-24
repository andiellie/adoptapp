import type { ReactNode } from "react";

export interface Paso {
  title: string;
  description: ReactNode;
  image: string;
  badge?: string;
  perro?: string;
  adorno?: string;
}

const colores = ["bg-[#ebe8d6]", "bg-[#e6faff]", "bg-[#f9fcf3]", "bg-[#fff1e2]"];

// Cada tarjeta queda fija al bajar y la siguiente la cubre. El scroll es el del navegador.
export function TarjetasApiladas({ pasos, className = "" }: { pasos: Paso[]; className?: string }) {
  return (
    <ol className={`mx-auto max-w-[1000px] ${className}`}>
      {pasos.map((paso, index) => (
        <li
          key={paso.title}
          style={{ top: `calc(var(--nav-offset) + ${index * 20}px)` }}
          className={`[--nav-offset:90px] lg:[--nav-offset:110px] [@media(min-height:600px)]:sticky mb-[18vh] last:mb-0 grid h-[min(520px,calc(100svh-170px))] min-h-[420px] grid-rows-[1fr_auto] items-center gap-4 rounded-[39px] p-6 text-center shadow-[0_-8px_30px_rgba(0,0,0,0.08)] md:grid-cols-2 md:grid-rows-1 md:gap-10 md:p-12 md:text-left ${colores[index % colores.length]}`}
        >
          <div className="relative flex h-full min-h-0 items-center justify-center">
            {paso.adorno && (
              <img src={paso.adorno} alt="" className="absolute top-0 h-20 w-20 object-contain opacity-50" />
            )}
            <img src={paso.image} alt="" className="absolute h-full max-h-[320px] w-full object-contain" />
            {paso.perro && <img src={paso.perro} alt="" className="absolute bottom-0 h-20 w-20 object-contain" />}
            {paso.badge && (
              <span className="absolute bottom-0 rounded-full bg-white px-3 py-1 font-body text-[12px] tracking-wider text-black shadow-md">
                {paso.badge}
              </span>
            )}
          </div>
          <div>
            <p className="mb-2 font-body text-[14px] font-bold text-[#1e1e1e]">
              Paso {index + 1} de {pasos.length}
            </p>
            <h3 className="mb-4 font-heading text-[28px] font-semibold leading-[32px] text-[#1e1e1e] md:text-[36px] md:leading-[40px]">
              {paso.title}
            </h3>
            <div className="font-body text-[16px] leading-relaxed text-[#1e1e1e] md:text-[18px]">{paso.description}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}
