import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Historia } from "@/components/Historia";
import { Maridajes } from "@/components/Maridajes";
import { Marquee } from "@/components/Marquee";
import { Natural } from "@/components/Natural";
import { Nav } from "@/components/Nav";
import { Sabores } from "@/components/Sabores";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        {/* Marquesina de identidad */}
        <div className="bg-amarillo text-ink border-ink border-y-4 py-3">
          <Marquee items={["Arte", "Misterio", "Sabor", "Picardía"]} speed={24} />
        </div>

        <Sabores />

        {/* Marquesina de origen */}
        <div className="bg-verde text-ink border-ink border-y-4 py-3">
          <Marquee
            items={[
              "Chile natural",
              "Hecho en Nicaragua",
              "Sin preservantes",
              "Desde 2013",
            ]}
            speed={34}
            reverse
          />
        </div>

        <Natural />
        <Maridajes />

        {/* Marquesina de folclore */}
        <div className="bg-ink text-hueso border-rojo border-y-4 py-3">
          <Marquee
            items={["El Güegüense", "El Macho Ratón", "Orgullo pinolero"]}
            speed={28}
            separator="✷"
          />
        </div>

        <Historia />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
