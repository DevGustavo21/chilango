import Image from "next/image";
import { Sello } from "./Art";
import { Reveal } from "./Reveal";

const origenes = [
  { pais: "India", chile: "Bhut Jolokia", color: "var(--color-rojo-hondo)" },
  { pais: "México", chile: "Habanero Chocolate", color: "var(--color-cacao)" },
  { pais: "Italia", chile: "Pepperoncino", color: "var(--color-amarillo)" },
  {
    pais: "Centroamérica",
    chile: "Congo · Cabro · Diente de Perro",
    color: "var(--color-verde)",
  },
];

const nunca = [
  "Preservantes",
  "Colorantes",
  "Saborizantes",
  "Rellenos",
  "Atajos",
];

export function Natural() {
  return (
    <section
      id="natural"
      className="grain bg-carbon text-hueso relative overflow-hidden py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-[1500px] px-4 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* Foto real — maridaje con Jolokia */}
          <Reveal className="relative">
            <div className="relative">
              <div
                aria-hidden
                className="bg-rojo border-ink absolute -right-3 -bottom-3 h-full w-full border-4"
              />
              <div className="border-ink relative overflow-hidden border-4 shadow-[12px_12px_0_0_var(--color-amarillo)]">
                <Image
                  src="/natural/maridaje-carne-jolokia.jpg"
                  alt="Carne a la parrilla con salsa Jolokia Chilango, arroz con frijoles y plátanos"
                  width={878}
                  height={874}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-square h-auto w-full object-cover"
                />
              </div>
            </div>

            <p className="font-stamp text-hueso/60 mt-5 text-center text-[0.65rem] tracking-[0.25em] uppercase">
              Chile · Vinagre · Sal · Especias
            </p>

            <div className="bg-hueso text-ink border-ink absolute -right-3 -bottom-10 h-32 w-32 rotate-[-12deg] border-4 p-2 sm:-right-8 sm:h-40 sm:w-40">
              <Sello
                texto="SIN PRESERVANTES ✦ SIN ADITIVOS ✦ "
                className="h-full w-full"
              />
            </div>
          </Reveal>

          {/* Texto */}
          <div>
            <Reveal>
              <span className="font-stamp bg-amarillo text-ink inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
                La receta corta
              </span>
              <h2 className="font-display mt-5 text-[clamp(2.6rem,7vw,6rem)] leading-[0.85] uppercase">
                100%
                <br />
                <span className="text-verde">natural</span>,<br />
                <span className="stencil">cero cuento</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-hueso/80 mt-7 max-w-xl text-base leading-relaxed sm:text-lg">
                No usamos preservantes ni aditivos. Punto. Lo que entra al frasco
                es chile de verdad, vinagre, sal y especias —trabajado en lotes
                pequeños en Managua, como se hacía antes de que existieran los
                laboratorios.
              </p>
              <p className="text-hueso/60 mt-4 max-w-xl text-sm leading-relaxed">
                Por eso el color cambia un poquito entre lote y lote. Eso no es un
                defecto: es la prueba de que adentro hay comida, no química.
              </p>
            </Reveal>

            {/* Lo que NUNCA lleva — legible, sin tachones cruzados */}
            <Reveal delay={0.15} className="mt-8">
              <h3 className="font-stamp text-hueso/50 mb-3 text-[0.65rem] tracking-[0.25em] uppercase">
                Cero en el frasco
              </h3>
              <ul className="border-ink bg-ink/50 grid gap-2 border-4 p-4 sm:grid-cols-2">
                {nunca.map((n) => (
                  <li key={n} className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="bg-rojo text-hueso font-display flex h-7 w-7 shrink-0 items-center justify-center text-base leading-none"
                    >
                      ✕
                    </span>
                    <span className="font-display text-lg tracking-wide uppercase">
                      {n}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Orígenes */}
            <Reveal delay={0.2} className="mt-10">
              <h3 className="font-stamp text-hueso/50 mb-4 text-[0.65rem] tracking-[0.25em] uppercase">
                De dónde vienen los chiles
              </h3>
              <ul className="border-hueso/20 border-t-2">
                {origenes.map((o) => (
                  <li
                    key={o.pais}
                    className="border-hueso/20 group flex items-center gap-4 border-b-2 py-3 transition-colors"
                  >
                    <span
                      className="border-ink h-5 w-5 shrink-0 border-2"
                      style={{ backgroundColor: o.color }}
                    />
                    <span className="font-display w-40 shrink-0 text-xl tracking-wide uppercase">
                      {o.pais}
                    </span>
                    <span className="text-hueso/65 text-sm">{o.chile}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
