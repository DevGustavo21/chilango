import Link from "next/link";
import { productos } from "@/lib/catalogo";
import { TarjetaProducto } from "./producto/TarjetaProducto";
import { Reveal } from "./Reveal";

/** Los seis chiles con nombre propio: una salsa por sabor. */
const DESTACADOS = [
  "salsa-picante-jolokia",
  "salsas-picante-congo",
  "salsa-picante-cabro-costeno-150-ml",
  "salsa-picante-pepperoncino-piccante",
  "salsa-picante-habanero-chocolate",
  "salsas-picante-diente-de-perro",
];

export function Sabores() {
  const destacados = DESTACADOS.flatMap((slug) => {
    const p = productos.find((x) => x.slug === slug);
    return p ? [p] : [];
  });

  return (
    <section id="sabores" className="bg-hueso text-ink relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
        <Reveal className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-stamp bg-ink text-hueso inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              Los seis bravos
            </span>
            <h2 className="font-display mt-5 text-[clamp(2.8rem,8vw,7rem)] leading-[0.85] uppercase">
              Sabores que <br />
              <span className="text-rojo">no se olvidan</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed md:text-right">
            Cada frasco es una historia distinta. Elegí con quién te vas a meter
            hoy —y acordate que aquí nadie te obligó a nada.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destacados.map((p, i) => (
            <TarjetaProducto key={p.slug} p={p} index={i} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <Link
            href="/productos"
            className="font-display bg-ink text-hueso border-ink hover:bg-rojo inline-flex items-center gap-3 border-4 px-8 py-4 text-lg tracking-widest uppercase shadow-[8px_8px_0_0_var(--color-rojo)] transition-all duration-150 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none sm:text-xl"
          >
            Ver los 20 productos →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
