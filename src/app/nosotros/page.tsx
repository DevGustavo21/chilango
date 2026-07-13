import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { Nav } from "@/components/Nav";
import { NosotrosContenido } from "@/components/nosotros/NosotrosContenido";
import { contacto } from "@/lib/data";

const descripcion =
  "Chilango es una marca nicaragüense de salsas, aceites, jaleas, mostazas y chile seco 100% naturales. Desde 2013 en Managua. Arte, Misterio, Sabor y Picardía.";

export const metadata: Metadata = {
  title: "Nosotros · Chilango — Marca nicaragüense de productos picantes desde 2013",
  description: descripcion,
  keywords: [
    "Chilango Nicaragua",
    "nosotros Chilango",
    "marca nicaragüense picante",
    "salsas picantes Managua",
    "productos naturales sin preservantes",
    "Güegüense Macho Ratón",
    "chile congo jolokia",
    "empresa picante Nicaragua",
  ],
  alternates: {
    canonical: "/nosotros",
  },
  openGraph: {
    title: "Nosotros · Chilango — Más que chile es sabor",
    description: descripcion,
    url: "/nosotros",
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
        "@type": "Organization",
        "@id": "https://chilangopeppers.com/#organization",
        name: "Chilango",
        url: "https://chilangopeppers.com",
        logo: "https://chilangopeppers.com/logo-chilango.png",
        description: descripcion,
        foundingDate: "2013",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Managua",
          addressCountry: "NI",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: contacto.telefono,
          email: contacto.email,
          contactType: "customer service",
          areaServed: "NI",
          availableLanguage: "Spanish",
        },
        sameAs: [contacto.instagram, contacto.facebook, contacto.tiktok],
      },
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
            name: "Nosotros",
            item: "https://chilangopeppers.com/nosotros",
          },
        ],
      },
      {
        "@type": "AboutPage",
        "@id": "https://chilangopeppers.com/nosotros",
        name: "Nosotros · Chilango",
        description: descripcion,
        isPartOf: { "@id": "https://chilangopeppers.com/#organization" },
        inLanguage: "es-NI",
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

export default function NosotrosPage() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main className="bg-ink min-h-screen pt-28">
        <NosotrosContenido />
      </main>

      <div className="bg-amarillo text-ink border-ink border-y-4 py-3">
        <Marquee
          items={[
            "Hecho en Managua",
            "100% natural",
            "Sin preservantes",
            "Desde 2013",
          ]}
          speed={26}
        />
      </div>

      <Footer />
    </>
  );
}
