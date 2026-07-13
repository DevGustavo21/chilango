import Link from "next/link";
import { Boton } from "@/components/Boton";
import { Reveal } from "@/components/Reveal";
import { contacto } from "@/lib/data";
import {
  diferenciadores,
  hitos,
  lineasNosotros,
  origenesChiles,
  pilaresNicaraguanidad,
} from "@/lib/nosotros";

export function NosotrosContenido() {
  return (
    <>
      {/* Intro */}
      <section className="grain bg-ink relative overflow-hidden pb-16 sm:pb-20">
        <div className="bg-rojo absolute top-0 right-0 hidden h-full w-[28%] md:block" />
        <div className="relative z-10 mx-auto max-w-[1500px] px-4 sm:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="font-stamp text-hueso/45 mb-8 text-[0.6rem] tracking-[0.2em] uppercase"
          >
            <Link href="/" className="hover:text-amarillo transition-colors">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="text-hueso/70">Nosotros</span>
          </nav>

          <Reveal>
            <span className="font-stamp bg-hueso text-ink inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              Sobre Chilango
            </span>
            <h1 className="font-display text-hueso mt-5 max-w-4xl text-[clamp(2.8rem,8vw,7rem)] leading-[0.88] uppercase">
              Más que <span className="text-amarillo">chile</span>
              <br />
              <span className="stencil">es sabor</span>
            </h1>
          </Reveal>

          <Reveal delay={0.08} className="mt-8 max-w-3xl">
            <p className="text-hueso/85 text-lg leading-relaxed sm:text-xl">
              Chilango es una marca de origen nicaragüense que desde{" "}
              <strong className="text-hueso">2013</strong> desarrolla productos
              picantes innovadores en presentación y sabor, con imagen, calidad y
              autenticidad representativos de la gastronomía nicaragüense.
            </p>
            <p className="text-hueso/65 mt-5 leading-relaxed">
              Al igual que el <em>Güegüense</em> y el <em>Macho Ratón</em>, nuestros
              productos llevan las cualidades únicas de la Nicaraguanidad:{" "}
              <strong className="text-amarillo">Arte</strong>,{" "}
              <strong className="text-amarillo">Misterio</strong>,{" "}
              <strong className="text-amarillo">Sabor</strong> y{" "}
              <strong className="text-amarillo">Picardía</strong>. Trabajamos con
              chiles de India, México, Italia y Centroamérica —y los envasamos en
              Managua, en lotes pequeños, sin atajos de laboratorio.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {hitos.map((h) => (
              <div
                key={h.etiqueta}
                className="border-ink bg-carbon hard-sm border-4 p-4 sm:p-5"
              >
                <span className="font-display text-amarillo text-3xl leading-none sm:text-4xl">
                  {h.valor}
                </span>
                <p className="font-stamp text-hueso/55 mt-2 text-[0.58rem] leading-snug tracking-[0.12em] uppercase">
                  {h.etiqueta}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Pilares */}
      <section className="bg-carbon text-hueso border-hueso/10 border-y-4 py-16 sm:py-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <span className="font-stamp bg-rojo text-hueso inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              Nicaraguanidad
            </span>
            <h2 className="font-display mt-5 text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.9] uppercase">
              Arte, misterio,
              <br />
              <span className="text-verde">sabor y picardía</span>
            </h2>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pilaresNicaraguanidad.map((p, i) => (
              <Reveal key={p.titulo} delay={0.06 * i}>
                <div
                  className="border-ink hard-sm flex h-full flex-col gap-2 border-4 p-5"
                  style={{ backgroundColor: p.color, color: p.tinta }}
                >
                  <span className="font-display text-2xl leading-none uppercase sm:text-3xl">
                    {p.titulo}
                  </span>
                  <p className="text-sm leading-snug opacity-90">{p.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 100% natural + diferenciadores */}
      <section className="grain bg-ink text-hueso py-16 sm:py-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal>
              <span className="font-stamp bg-verde text-ink inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
                100% natural
              </span>
              <h2 className="font-display mt-5 text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.9] uppercase">
                Sin preservantes.
                <br />
                <span className="stencil">Con orgullo nica.</span>
              </h2>
              <p className="text-hueso/80 mt-6 leading-relaxed">
                Nuestros productos se elaboran orgullosamente en Nicaragua, con
                ingredientes 100% naturales — sin conservantes ni aditivos. Creemos
                en el sabor real, el picante auténtico y la cultura que nos define.
              </p>
              <p className="text-hueso/60 mt-4 leading-relaxed">
                Más que solo picante, cada frasco cuenta una historia de herencia,
                innovación y amor por los sabores de Nicaragua. Con cada gota sentís
                la pasión detrás de la marca.
              </p>
            </Reveal>

            <div className="space-y-4">
              {diferenciadores.map((d, i) => (
                <Reveal key={d.titulo} delay={0.08 * i}>
                  <article className="border-ink bg-carbon border-4 p-5 sm:p-6">
                    <span
                      className="font-stamp mb-3 block text-[0.6rem] tracking-[0.2em] uppercase"
                      style={{ color: d.acento }}
                    >
                      ¿Qué nos hace diferentes?
                    </span>
                    <h3 className="font-display text-2xl uppercase">{d.titulo}</h3>
                    <p className="text-hueso/70 mt-3 text-sm leading-relaxed sm:text-base">
                      {d.texto}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Orígenes */}
      <section className="bg-hueso text-ink py-16 sm:py-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <Reveal className="mb-10">
            <span className="font-stamp bg-ink text-hueso inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              Materia prima
            </span>
            <h2 className="font-display mt-5 text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.9] uppercase">
              Chiles del mundo,
              <br />
              <span className="text-rojo">corazón nica</span>
            </h2>
            <p className="text-ink/70 mt-5 max-w-2xl leading-relaxed">
              Seleccionamos los mejores chiles de cada región y los transformamos
              en Managua. Del Bhut Jolokia de la India al Congo de la finca
              nicaragüense: cada origen aporta un carácter distinto al catálogo
              Chilango.
            </p>
          </Reveal>

          <ul className="border-ink divide-ink/15 divide-y-2 border-t-2 border-b-2">
            {origenesChiles.map((o, i) => (
              <li key={o.region}>
                <Reveal delay={0.05 * i}>
                  <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-8">
                    <span
                      className="border-ink h-6 w-6 shrink-0 border-2"
                      style={{ backgroundColor: o.color }}
                      aria-hidden
                    />
                    <div className="sm:w-52">
                      <span className="font-display text-xl uppercase sm:text-2xl">
                        {o.region}
                      </span>
                      <p className="font-stamp text-ink/55 mt-1 text-[0.6rem] tracking-[0.15em] uppercase">
                        {o.chiles}
                      </p>
                    </div>
                    <p className="text-ink/70 flex-1 text-sm leading-relaxed sm:text-base">
                      {o.detalle}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Líneas de producto */}
      <section className="bg-carbon text-hueso py-16 sm:py-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <Reveal className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-stamp bg-amarillo text-ink inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
                Catálogo
              </span>
              <h2 className="font-display mt-5 text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.9] uppercase">
                Cinco líneas,
                <br />
                <span className="text-amarillo">un apellido</span>
              </h2>
            </div>
            <p className="text-hueso/65 max-w-md text-sm leading-relaxed md:text-right">
              Salsas, aceites, jaleas, mostazas y chile seco. Todos 100% naturales,
              con la misma exigencia de sabor que nos trajo hasta acá.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lineasNosotros.map((l, i) => (
              <Reveal key={l.nombre} delay={0.05 * i}>
                <Link
                  href="/productos"
                  className="group border-ink bg-ink hard-sm block h-full border-4 p-5 transition-transform duration-150 hover:-translate-y-1"
                >
                  <h3 className="font-display group-hover:text-amarillo text-2xl uppercase transition-colors">
                    {l.nombre}
                  </h3>
                  <p className="text-hueso/60 mt-2 text-sm leading-relaxed">
                    {l.detalle}
                  </p>
                  <span className="font-stamp text-rojo group-hover:text-amarillo mt-4 inline-block text-[0.6rem] tracking-[0.2em] uppercase transition-colors">
                    Ver productos →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="grain bg-ink text-hueso border-rojo border-t-4 py-16 sm:py-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <Reveal className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.9] uppercase">
                ¿Querés probar
                <br />
                <span className="stencil">la casa?</span>
              </h2>
              <p className="text-hueso/70 mt-5 max-w-lg leading-relaxed">
                Escribinos para pedidos, puntos de venta en Managua y Nicaragua, o
                propuestas de mayoreo para restaurantes y distribuidores.
              </p>
              <address className="font-stamp text-hueso/50 mt-4 not-italic text-[0.65rem] tracking-[0.15em] uppercase">
                {contacto.ciudad} · {contacto.telefono} · {contacto.email}
              </address>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Boton href="/productos" tono="amarillo">
                Ver productos
              </Boton>
              <Boton href={`mailto:${contacto.email}`} tono="hueso">
                Escribir un correo
              </Boton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
