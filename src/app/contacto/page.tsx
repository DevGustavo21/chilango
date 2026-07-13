import type { Metadata } from "next";
import { ContactoContenido } from "@/components/contacto/ContactoContenido";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { Nav } from "@/components/Nav";
import { contacto } from "@/lib/data";

const descripcion =
  "Contactá a Chilango en Managua, Nicaragua. Teléfono +505 8191-2204, info@chilangopeppers.com. Pedidos, mayoreo, restaurantes y consultas generales.";

export const metadata: Metadata = {
  title: "Contacto · Chilango — Managua, Nicaragua",
  description: descripcion,
  keywords: [
    "contacto Chilango",
    "Chilango WhatsApp",
    "mayoreo salsa picante Nicaragua",
    "info@chilangopeppers.com",
    "teléfono Chilango Managua",
  ],
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: "Contacto · Chilango",
    description: descripcion,
    url: "/contacto",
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
        "@type": "ContactPage",
        "@id": "https://chilangopeppers.com/contacto",
        name: "Contacto · Chilango",
        description: descripcion,
        url: "https://chilangopeppers.com/contacto",
        inLanguage: "es-NI",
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
            name: "Contacto",
            item: "https://chilangopeppers.com/contacto",
          },
        ],
      },
      {
        "@type": "Organization",
        name: "Chilango",
        url: "https://chilangopeppers.com",
        email: contacto.email,
        telephone: contacto.telefono,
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

export default function ContactoPage() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main className="bg-ink min-h-screen pt-28">
        <ContactoContenido />
      </main>

      <div className="bg-amarillo text-ink border-ink border-y-4 py-3">
        <Marquee
          items={[
            contacto.telefono,
            contacto.email,
            "Mayoreo y restaurantes",
            "Managua, Nicaragua",
          ]}
          speed={26}
        />
      </div>

      <Footer />
    </>
  );
}
