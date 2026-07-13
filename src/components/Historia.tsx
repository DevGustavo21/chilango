import { Reveal } from "./Reveal";

const pilares = [
  {
    titulo: "Arte",
    texto: "Cada frasco es un lote pequeño. Se cuida, no se fabrica.",
    color: "var(--color-amarillo)",
    tinta: "var(--color-ink)",
  },
  {
    titulo: "Misterio",
    texto: "La receta no se cuenta. Se prueba y se entiende sola.",
    color: "var(--color-cacao)",
    tinta: "var(--color-hueso)",
  },
  {
    titulo: "Sabor",
    texto: "Primero se saborea, después pica. Ese es el orden.",
    color: "var(--color-verde)",
    tinta: "var(--color-ink)",
  },
  {
    titulo: "Picardía",
    texto: "El guiño del Güegüense: nunca se toma nada tan en serio.",
    color: "var(--color-rojo)",
    tinta: "var(--color-hueso)",
  },
];

export function Historia() {
  return (
    <section
      id="historia"
      className="grain bg-ink text-hueso relative overflow-hidden py-20 sm:py-28"
    >
      {/* Bloque de color asimétrico */}
      <div className="bg-rojo-hondo absolute top-0 left-0 hidden h-full w-[8%] lg:block" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-4 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <span className="font-stamp bg-hueso text-ink inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              Nicaraguanidad
            </span>
            {/* Anton monta los acentos de las mayúsculas muy alto: por debajo de 1.06 la diéresis de GÜEGÜENSE invade la línea de arriba */}
            <h2 className="font-display mt-5 text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[1.06] uppercase">
              Del <span className="text-amarillo">Güegüense</span>
              <br />
              <span className="stencil">al</span> frasco
            </h2>

            <div className="border-amarillo mt-8 border-l-4 pl-6">
              <p className="font-display text-hueso/90 text-2xl leading-tight uppercase sm:text-3xl">
                &ldquo;El que se ríe último no es el que menos pica&rdquo;
              </p>
              <p className="font-stamp text-hueso/45 mt-3 text-[0.65rem] tracking-[0.2em] uppercase">
                — Dicho de la casa, Managua
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="text-hueso/85 text-lg leading-relaxed sm:text-xl">
                Chilango nació en Managua en 2013, con una idea simple: que un
                picante también puede hablar de dónde viene.
              </p>
              <p className="text-hueso/65 mt-5 leading-relaxed">
                Nuestros productos llevan las cualidades que nos hacen nicas —
                <strong className="text-amarillo font-bold"> Arte</strong>,
                <strong className="text-amarillo font-bold"> Misterio</strong>,
                <strong className="text-amarillo font-bold"> Sabor</strong> y
                <strong className="text-amarillo font-bold"> Picardía</strong>.
                Las mismas que el <em>Güegüense</em> usaba para burlar a la
                autoridad sin levantar la voz, bailando y hablando en doble
                sentido.
              </p>
              <p className="text-hueso/65 mt-5 leading-relaxed">
                Como el <em>Macho Ratón</em>, nuestros chiles cargan más de lo que
                aparentan: se ven mansos, van con paso lento y, cuando menos lo
                esperás, te recuerdan quién manda. Eso es lo que metemos en cada
                frasco. Orgullo pinolero, embotellado.
              </p>
            </Reveal>

            {/* Los cuatro pilares */}
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {pilares.map((p, i) => (
                <Reveal
                  key={p.titulo}
                  delay={0.1 + i * 0.07}
                  className="h-full"
                >
                  <div
                    className="border-ink hard-sm flex h-full flex-col gap-2 border-4 p-4 transition-transform duration-200 hover:-translate-y-1 hover:rotate-1"
                    style={{ backgroundColor: p.color, color: p.tinta }}
                  >
                    <span className="font-display text-2xl leading-none uppercase sm:text-3xl">
                      {p.titulo}
                    </span>
                    <span className="text-xs leading-snug opacity-85">
                      {p.texto}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
