import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { BotonAgregar } from "@/components/producto/BotonAgregar";
import { PicorMeter } from "@/components/producto/PicorMeter";
import { TarjetaProducto } from "@/components/producto/TarjetaProducto";
import {
  COLOR_SABOR,
  ETIQUETA_PICOR,
  getProducto,
  getSimilares,
  productos,
} from "@/lib/catalogo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return productos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProducto(slug);
  if (!p) return { title: "Producto no encontrado · Chilango" };

  return {
    title: `${p.nombre} · Chilango`,
    description: p.descripcion.slice(0, 160),
    openGraph: {
      title: `${p.nombre} · Chilango`,
      description: p.descripcion,
      images: [{ url: p.img }],
    },
  };
}

export default async function ProductoPage({ params }: Props) {
  const { slug } = await params;
  const p = getProducto(slug);
  if (!p) notFound();

  const acento = COLOR_SABOR[p.sabores[0]];
  const similares = getSimilares(p);

  return (
    <>
      <Nav />

      <main className="bg-ink pt-28 pb-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          {/* Migas */}
          <nav aria-label="Migas de pan" className="mb-8">
            <ol className="font-stamp text-hueso/40 flex flex-wrap items-center gap-2 text-[0.6rem] tracking-[0.15em] uppercase">
              <li>
                <Link href="/" className="hover:text-amarillo transition-colors">
                  Inicio
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href="/productos"
                  className="hover:text-amarillo transition-colors"
                >
                  Productos
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-hueso/70">{p.categoria}</li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Imagen */}
            <div
              className="border-ink hard relative aspect-square border-4 bg-black"
              style={{ borderColor: acento }}
            >
              <Image
                src={p.img}
                alt={p.nombre}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4"
              />
              {p.esSet && (
                <span className="font-stamp bg-hueso text-ink absolute top-5 left-5 px-3 py-1 text-[0.6rem] font-bold tracking-[0.2em] uppercase">
                  Set de regalo
                </span>
              )}
            </div>

            {/* Ficha */}
            <div className="flex flex-col">
              <span
                className="font-stamp text-[0.65rem] font-bold tracking-[0.25em] uppercase"
                style={{ color: acento }}
              >
                {p.categoria}
              </span>

              <h1 className="font-display text-hueso mt-3 text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[0.9] uppercase">
                {p.nombre}
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <PicorMeter nivel={p.picor} tinta={acento} />
                {p.scoville && (
                  <span className="font-stamp text-hueso/50 text-[0.65rem] tracking-[0.15em] uppercase">
                    {p.scoville}
                  </span>
                )}
              </div>

              <p className="text-hueso/80 mt-7 leading-relaxed sm:text-lg">
                {p.descripcion}
              </p>

              {/* Ficha técnica */}
              <dl className="border-hueso/15 mt-8 grid grid-cols-2 gap-px border-2 bg-white/5">
                <div className="bg-ink p-4">
                  <dt className="font-stamp text-hueso/40 text-[0.55rem] tracking-[0.2em] uppercase">
                    Origen del chile
                  </dt>
                  <dd className="font-display text-hueso mt-2 text-lg uppercase">
                    {p.origen}
                  </dd>
                </div>
                <div className="bg-ink p-4">
                  <dt className="font-stamp text-hueso/40 text-[0.55rem] tracking-[0.2em] uppercase">
                    Nivel de picor
                  </dt>
                  <dd className="font-display text-hueso mt-2 text-lg uppercase">
                    {ETIQUETA_PICOR[p.picor]}
                  </dd>
                </div>
                <div className="bg-ink p-4">
                  <dt className="font-stamp text-hueso/40 text-[0.55rem] tracking-[0.2em] uppercase">
                    Sabor
                  </dt>
                  <dd className="font-display text-hueso mt-2 text-lg uppercase">
                    {p.sabores.join(" · ")}
                  </dd>
                </div>
                <div className="bg-ink p-4">
                  <dt className="font-stamp text-hueso/40 text-[0.55rem] tracking-[0.2em] uppercase">
                    Ingredientes
                  </dt>
                  <dd className="font-display text-hueso mt-2 text-lg uppercase">
                    100% natural
                  </dd>
                </div>
              </dl>

              {/* Qué trae el set */}
              {p.esSet && p.contiene && (
                <div className="border-hueso/15 mt-6 border-2 p-5">
                  <h2 className="font-stamp text-amarillo text-[0.6rem] tracking-[0.25em] uppercase">
                    Qué trae el set
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {p.contiene.map((c) => (
                      <li
                        key={c}
                        className="text-hueso/75 flex items-center gap-3 text-sm"
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0"
                          style={{ backgroundColor: acento }}
                        />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Con qué se come */}
              <div className="mt-6">
                <h2 className="font-stamp text-hueso/40 mb-3 text-[0.6rem] tracking-[0.25em] uppercase">
                  Con qué lo comés
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {p.usos.map((u) => (
                    <li
                      key={u}
                      className="font-stamp border-hueso/25 text-hueso/70 border-2 px-3 py-1.5 text-[0.6rem] tracking-[0.12em] uppercase"
                    >
                      {u}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compra */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <BotonAgregar
                  slug={p.slug}
                  tono="amarillo"
                  className="grow sm:grow-0"
                />
                <Link
                  href="/productos"
                  className="font-stamp text-hueso/50 hover:text-amarillo border-b-2 border-transparent pb-1 text-[0.65rem] tracking-[0.15em] uppercase transition-colors hover:border-current"
                >
                  ← Seguir viendo
                </Link>
              </div>

              <p className="font-stamp text-hueso/30 mt-4 text-[0.55rem] leading-relaxed tracking-[0.12em] uppercase">
                Sin preservantes ni aditivos · El total se confirma por WhatsApp
              </p>
            </div>
          </div>

          {/* Similares */}
          {similares.length > 0 && (
            <section className="mt-24">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-hueso text-[clamp(2rem,5vw,3.5rem)] leading-[0.9] uppercase">
                  También te va a <span className="text-rojo">picar</span>
                </h2>
                <Link
                  href="/productos"
                  className="font-stamp text-hueso/50 hover:text-amarillo text-[0.65rem] tracking-[0.15em] uppercase transition-colors"
                >
                  Ver los 20 →
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {similares.map((s, i) => (
                  <TarjetaProducto key={s.slug} p={s} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
