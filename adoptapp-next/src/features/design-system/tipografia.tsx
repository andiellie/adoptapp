const fuentes = [
  { nombre: "PolySans Median", uso: "Títulos", clase: "font-heading", token: "--font-heading" },
  { nombre: "Helvetica Roman", uso: "Texto e interfaz", clase: "font-body", token: "--font-body" },
];

const escala = [
  { nombre: "H1", clase: "font-heading font-semibold text-[48px] leading-[48px]", spec: "48 / 48 px · 600", estado: "Definido", muestra: "Conecta con tu nuevo compañero de vida" },
  { nombre: "H2", clase: "font-heading font-semibold text-[36px] leading-[40px]", spec: "36 / 40 px · 600", estado: "Definido (tamaño)", muestra: "Perros y gatos en adopción" },
  { nombre: "H3", clase: "font-heading font-semibold text-[24px] leading-[32px]", spec: "24 / 32 px · 600", estado: "Propuesto", muestra: "Requisitos para adoptar" },
  { nombre: "Texto grande", clase: "font-body text-[20px] leading-[30px]", spec: "20 / 30 px · 400", estado: "Propuesto", muestra: "Encontrá a tu compañero ideal. ¿Perro o gato?" },
  { nombre: "Texto", clase: "font-body text-[16px] leading-[24px]", spec: "16 / 24 px · 400", estado: "Propuesto", muestra: "Cada mascota está vacunada y lista para ir a su nuevo hogar." },
  { nombre: "Texto chico", clase: "font-body text-[14px] leading-[20px]", spec: "14 / 20 px · 400", estado: "Propuesto", muestra: "Adulto · Mediano · a 3 km" },
];

export function Tipografia() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-[110px] pb-20 text-[#191919] sm:px-6">
      <h1 className="font-heading font-semibold text-[48px] leading-[48px] mb-10">Tipografía</h1>

      <section className="grid gap-6 sm:grid-cols-2 mb-16">
        {fuentes.map((f) => (
          <article key={f.nombre} className="rounded-[6px] border border-[var(--color-border)] p-6">
            <p className={`${f.clase} text-[72px] leading-none mb-4`}>Aa</p>
            <h2 className="font-heading font-semibold text-[24px] mb-1">{f.nombre}</h2>
            <p className="font-body text-[16px]">{f.uso}</p>
            <code className="text-[14px]">{f.token}</code>
            <p className={`${f.clase} text-[16px] mt-4 break-words`}>
              ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 áéíóú ñ ¿? ¡!
            </p>
          </article>
        ))}
      </section>

      <section>
        {escala.map((e) => (
          <div key={e.nombre} className="grid gap-2 border-t border-[var(--color-border)] py-6 sm:grid-cols-[180px_1fr]">
            <div className="font-body text-[14px]">
              <p className="font-bold">{e.nombre}</p>
              <p>{e.spec}</p>
              <p>{e.estado}</p>
            </div>
            <p className={e.clase}>{e.muestra}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
