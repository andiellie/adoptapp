import Link from "next/link";
import { ListaRequisitos } from "@/components/lista-requisitos";
import { ChevronDown } from "lucide-react";
import { Adopta } from "@/features/mascotas/adopta";
import { TarjetasApiladas, type Paso } from "@/components/tarjetas-apiladas";

const titulo = "text-center font-heading text-[36px] font-semibold leading-[40px] text-[#191919]";

const enlace = "font-bold underline underline-offset-4";

const pasos: Paso[] = [
  {
    title: "Elige tu compañero",
    description: (
      <>
        Explora los <Link href="/adopta" className={enlace}>perros y gatos en adopción</Link> y filtra por tamaño, edad y energía.
      </>
    ),
    image: "/assets/221edcdb03ae00a663354bac64fa175dd1eb622a.webp",
  },
  {
    title: "Llena el formulario",
    description: "Desde la ficha de la mascota, cuéntanos sobre ti, tu hogar y tu experiencia con animales.",
    image: "/assets/5b5af9cdc921622fc1edcad93ae6384825dd318a.webp",
  },
  {
    title: "Verificamos tu solicitud",
    description: (
      <>
        La revisamos en 2 a 3 días hábiles. Si cumples los <Link href="/requisitos" className={enlace}>requisitos</Link>, coordinamos una visita a tu casa.
      </>
    ),
    image: "/assets/b7b6b324897c2722bf0b0c77114dc7669386e8a2.webp",
  },
  {
    title: "Bienvenido a casa",
    description: "Recibes a tu nueva mascota y te acompañamos con seguimiento después de la adopción.",
    image: "/assets/c48c81a06075cd7d12914cab41acd036ae7c937b.webp",
  },
];

export function Home() {
  return (
    <div className="min-h-screen bg-white pt-[70px] sm:pt-[80px] lg:pt-[90px]">
      <div className="max-w-[1728px] mx-auto px-4 sm:px-6 lg:px-[112px]">
        <div className="relative min-h-[calc(100svh-90px)] flex items-center justify-center text-center">
          {/* Left Content */}
          <div className="flex flex-col items-center">
            <h1 className="font-heading font-semibold text-[48px] leading-[48px] sm:text-[64px] sm:leading-[64px] lg:text-[80px] lg:leading-[80px] text-[#191919] mb-6 sm:mb-8">
              Conecta con
              <br />
              tu nuevo
              <br />
              compañero
              <br />
              de vida
            </h1>
            
            <p className="font-body tracking-[-0.02em] font-semibold text-[16px] sm:text-[20px] lg:text-[24px] text-[#1e1e1e] mb-6 sm:mb-8 max-w-[545px]">
              AdoptApp crea conciencia sobre el bienestar animal de la mano de los refugios de la comunidad local.
            </p>

            <a href="#requisitos" className="mt-4 flex flex-col items-center gap-2 font-body font-bold text-[16px] text-[#191919] hover:text-[#4074d4] transition-colors">
              Desliza y conoce el proceso
              <ChevronDown aria-hidden="true" className="w-8 h-8 motion-safe:animate-bounce" />
            </a>
          </div>
        </div>

        <section id="requisitos" aria-labelledby="requisitos-titulo" className="scroll-mt-[90px] py-16">
          <h2 id="requisitos-titulo" className={`mb-12 ${titulo}`}>
            Así adoptas con AdoptApp
          </h2>
          <TarjetasApiladas pasos={pasos} />

          <h3 className="mt-20 mb-8 text-center font-heading text-[24px] font-semibold text-[#191919]">
            Lo que necesitas
          </h3>
          <ListaRequisitos />
        </section>

        <section id="adopta" aria-labelledby="adopta-titulo" className="scroll-mt-[90px] py-16">
          <h2 id="adopta-titulo" className={`mb-12 ${titulo}`}>
            Perros y gatos que te esperan
          </h2>
          <Adopta limite={12} />
        </section>
      </div>
    </div>
  );
}