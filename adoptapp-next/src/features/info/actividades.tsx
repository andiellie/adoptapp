import Link from "next/link";
import { TarjetasApiladas } from "@/components/tarjetas-apiladas";
const imgVet = "/assets/c48c81a06075cd7d12914cab41acd036ae7c937b.webp";
const imgOnline = "/assets/5b5af9cdc921622fc1edcad93ae6384825dd318a.webp";
const imgHappy = "/assets/221edcdb03ae00a663354bac64fa175dd1eb622a.webp";

export function Actividades() {
  const steps = [
    {
      title: "Rescate y Rehabilitación",
      description: "Somos una asociación que trabaja de la mano de los refugios de la comunidad. Se rescatan animales en situación de calle para rehabilitarlos y posteriormente buscarles un hogar.",
      image: imgVet
    },
    {
      title: "Alta en Plataforma",
      description: "Cuando las mascotas están preparadas para ser adoptadas se dan de alta en la plataforma para que las personas llenen el formulario de adopción.",
      image: imgOnline,
      badge: "adoptapp",
      perro: "/assets/52076419c5d96c187d275f5c3aa780395fc3c0b9.webp",
      adorno: "/assets/d0de88836205faa65de4e6694d3c313eb906537f.webp"
    },
    {
      title: "Nueva Familia",
      description: "Si calificaste con todos los requerimientos: ¡Tendrás un nuevo compañero de vida!",
      image: imgHappy
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-[70px] sm:pt-[80px] lg:pt-[90px]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-[112px] py-12">
        {/* Header */}
        <h1 className="font-heading font-normal text-[48px] text-[#1e1e1e] text-center mb-16">
          Pasos para adoptar
        </h1>

        <TarjetasApiladas pasos={steps} className="mb-16" />

        {/* Additional Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="bg-[#f9fcf3] rounded-[30px] p-8">
            <h2 className="font-heading font-medium text-[36px] text-[#1e1e1e] mb-6">
              ¿Por qué adoptar?
            </h2>
            <ul className="space-y-4 font-body text-[18px] text-[#1e1e1e]">
              <li className="flex items-start">
                <span className="text-[#4074d4] text-[24px] mr-3">•</span>
                <span>Salvas una vida y le das una segunda oportunidad</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#4074d4] text-[24px] mr-3">•</span>
                <span>Combates el comercio ilegal de mascotas</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#4074d4] text-[24px] mr-3">•</span>
                <span>Ganas un compañero fiel y amoroso</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#4074d4] text-[24px] mr-3">•</span>
                <span>Apoyas el trabajo de refugios locales</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#4074d4] text-[24px] mr-3">•</span>
                <span>Contribuyes a reducir el abandono animal</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#e6faff] rounded-[30px] p-8">
            <h2 className="font-heading font-medium text-[36px] text-[#1e1e1e] mb-6">
              Después de la adopción
            </h2>
            <ul className="space-y-4 font-body text-[18px] text-[#1e1e1e]">
              <li className="flex items-start">
                <span className="text-[#c8566e] text-[24px] mr-3">•</span>
                <span>Seguimiento mensual durante los primeros 3 meses</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#c8566e] text-[24px] mr-3">•</span>
                <span>Asesoría veterinaria gratuita por 6 meses</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#c8566e] text-[24px] mr-3">•</span>
                <span>Acceso a nuestra comunidad de adoptantes</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#c8566e] text-[24px] mr-3">•</span>
                <span>Descuentos en tiendas y servicios para mascotas</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#c8566e] text-[24px] mr-3">•</span>
                <span>Talleres de entrenamiento y socialización</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-[#4074d4] to-[#7db7d9] rounded-[30px] py-12 px-8">
          <h2 className="font-heading font-medium text-[36px] text-white mb-4">
            ¿Listo para adoptar?
          </h2>
          <p className="font-body text-[20px] text-white mb-8 max-w-2xl mx-auto">
            Miles de mascotas están esperando por ti. Encuentra a tu compañero perfecto hoy.
          </p>
          <Link
            href="/adopta"
            className="inline-block bg-white text-[#4074d4] font-body font-bold text-[24px] px-12 py-4 rounded-[20px] hover:shadow-xl transition-shadow"
          >
            Ver mascotas disponibles
          </Link>
        </div>
      </div>
    </div>
  );
}