import type { Metadata } from "next";
import { DondeComprarContenido } from "@/components/donde-comprar/DondeComprarContenido";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { Nav } from "@/components/Nav";
import { contacto } from "@/lib/data";
import { enlaceMaps, puntosVenta } from "@/lib/puntos-venta";

const descripcion =
  "Puntos de venta de Chilango en Managua: Carnes San Martín, Bavaria, Mi Pancito, aeropuerto y más. Salsas picantes 100% naturales. Pedí por WhatsApp si no te queda cerca.";

export const metadata: Metadata = {
  title: "Dónde comprar Chilango en Managua · Puntos de venta",
  description: descripcion,
  keywords: [
    "donde comprar Chilango",
    "salsa picante Managua",
    "Chilango puntos de venta",
    "productos picantes Nicaragua tiendas",
    "Carnes San Martín Chilango",
    "Bavaria salsa picante",
  ],
  alternates: {
    canonical: "/donde-estamos",
  },
  openGraph: {
    title: "Dónde comprar Chilango · Managua",
    description: descripcion,
    url: "/donde-estamos",
    type: "website",
    locale: "es_NI",
    siteName: "Chilango",
  },
};

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: "https://chilangopeppers.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Dónde comprar",
            item: "https://chilangopeppers.com/donde-estamos",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Puntos de venta Chilango en Managua",
        numberOfItems: puntosVenta.length,
        itemListElement: puntosVenta.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Store",
            name: `${p.comercio} — Chilango`,
            description: p.direccion,
            address: {
              "@type": "PostalAddress",
              streetAddress: p.direccion,
              addressLocality: "Managua",
              addressCountry: "NI",
            },
            url: enlaceMaps(p),
            parentOrganization: {
              "@type": "Organization",
              name: "Chilango",
              url: "https://chilangopeppers.com",
            },
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function DondeEstamosPage() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main className="bg-ink min-h-screen pt-28">
        <DondeComprarContenido />
      </main>

      <div className="bg-verde text-ink border-ink border-y-4 py-3">
        <Marquee
          items={[
            "Managua",
            "Pedí por WhatsApp",
            contacto.telefono,
            "100% natural",
          ]}
          speed={28}
          reverse
        />
      </div>

      <Footer />
    </>
  );
}
