import Link from "next/link";
const imgLogo = "/assets/cb9bec3edf1d487b63415af21583e520fe111544.webp";

const columnas = [
  {
    id: "pie-adopcion",
    titulo: "Adopción",
    enlaces: [
      { href: "/adopta", texto: "Perros y gatos en adopción" },
      { href: "/requisitos", texto: "Requisitos" },
      { href: "/actividades", texto: "Pasos para adoptar" },
    ],
  },
  {
    id: "pie-adoptapp",
    titulo: "AdoptApp",
    enlaces: [
      { href: "/", texto: "Inicio" },
      { href: "/contacto", texto: "Contacto" },
    ],
  },
];

// Área táctil de 44px y foco visible (WCAG 2.5.5 y 2.4.7).
const enlace =
  "inline-flex min-h-[44px] min-w-[44px] items-center rounded-[6px] text-[16px] text-[#191919] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#191919]";

export function Footer() {
  return (
    <footer id="pie" className="relative mt-12 overflow-hidden bg-[#FAF8F5] font-body text-[#191919] lg:mt-20">
      <div className="mx-auto max-w-[1600px] px-4 pt-12 sm:px-6 lg:px-[112px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <Link href="/" className="inline-block rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191919]">
              <img src={imgLogo} alt="AdoptApp, ir al inicio" width={1600} height={372} className="h-auto w-[180px]" />
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columnas.map((columna) => (
              <nav key={columna.id} aria-labelledby={columna.id}>
                <h3 id={columna.id} className="font-heading mb-2 text-[16px] text-[#595959]">
                  {columna.titulo}
                </h3>
                <ul>
                  {columna.enlaces.map(({ href, texto }) => (
                    <li key={href}>
                      <Link href={href} className={enlace}>
                        {texto}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <h3 className="font-heading mb-2 text-[16px] text-[#595959]">Créditos</h3>
              <a href="https://andiesgn.framer.website/" target="_blank" rel="noopener noreferrer" className={enlace}>
                Diseñado por Andiesgn
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_2fr]">
          <p className="text-[14px] text-[#595959]">© 2026 AdoptApp. Todos los derechos reservados.</p>
          {/* Logo gigante, cortado por el borde inferior. Decorativo: el nombre ya está arriba. */}
          <img src={imgLogo} alt="" width={1600} height={372} className="-mb-[6%] h-auto w-full lg:-mb-[5%]" />
        </div>
      </div>
    </footer>
  );
}
