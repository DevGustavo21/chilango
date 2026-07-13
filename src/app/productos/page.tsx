import type { Metadata } from "next";
import { Catalogo } from "@/components/producto/Catalogo";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Productos · Chilango",
  description:
    "Salsas, aceites, jaleas, mostazas y chile seco 100% naturales. Filtrá por categoría, sabor y nivel de picor. Hecho en Nicaragua.",
};

export default function ProductosPage() {
  return (
    <>
      <Nav />
      <main className="bg-ink min-h-screen pt-28 pb-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <header className="mb-10">
            <span className="font-stamp bg-rojo text-hueso inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              20 productos · 5 líneas
            </span>
            <h1 className="font-display text-hueso mt-5 text-[clamp(3rem,9vw,7.5rem)] leading-[0.85] uppercase">
              Todo el <span className="text-rojo">chile</span>
              <br />
              <span className="stencil">de la casa</span>
            </h1>
            <p className="text-hueso/65 mt-6 max-w-xl leading-relaxed">
              Elegí por línea, por sabor o por cuánto aguantás. Agregá lo que
              querrás al pedido y lo cerramos por WhatsApp.
            </p>
          </header>

          <Catalogo />
        </div>
      </main>

      <div className="bg-amarillo text-ink border-ink border-y-4 py-3">
        <Marquee items={["Arte", "Misterio", "Sabor", "Picardía"]} speed={24} />
      </div>

      <Footer />
    </>
  );
}
