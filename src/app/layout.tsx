import type { Metadata } from "next";
import { Anton, Archivo, Space_Mono } from "next/font/google";
import { CarritoProvider } from "@/components/carrito/CarritoContext";
import { CarritoDrawer } from "@/components/carrito/CarritoDrawer";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-stamp",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chilangopeppers.com"),
  title: "Chilango · Más que chile es sabor",
  description:
    "Salsas, aceites, jaleas, mostazas y chile seco 100% naturales. Hechos en Managua, Nicaragua desde 2013. Arte, Misterio, Sabor y Picardía.",
  keywords: [
    "salsa picante Nicaragua",
    "Chilango",
    "chile congo",
    "jolokia",
    "aceite picante",
    "jalea picante",
    "productos naturales Nicaragua",
  ],
  openGraph: {
    title: "Chilango · Más que chile es sabor",
    description:
      "Productos picantes 100% naturales, hechos en Nicaragua desde 2013. Sin preservantes, sin aditivos, con toda la picardía.",
    locale: "es_NI",
    type: "website",
    siteName: "Chilango",
    images: [{ url: "/logo-chilango.png", width: 696, height: 374, alt: "Chilango" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-NI"
      className={`${anton.variable} ${archivo.variable} ${spaceMono.variable} h-full`}
    >
      <body className="grain-fixed min-h-full" suppressHydrationWarning>
        <CarritoProvider>
          {children}
          <CarritoDrawer />
        </CarritoProvider>
      </body>
    </html>
  );
}
