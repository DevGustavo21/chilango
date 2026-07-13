import Link from "next/link";
import { contacto, lineas } from "@/lib/data";
import { Boton } from "./Boton";
import { Logo } from "./Logo";
import { Marquee } from "./Marquee";
import { Reveal } from "./Reveal";

const redes = [
  { nombre: "Instagram", handle: contacto.instagramHandle, href: contacto.instagram },
  { nombre: "TikTok", handle: contacto.tiktokHandle, href: contacto.tiktok },
  { nombre: "Facebook", handle: contacto.facebookHandle, href: contacto.facebook },
];

export function Footer() {
  return (
    <footer id="contacto" className="bg-ink text-hueso relative">
      {/* Ticker final */}
      <div className="bg-rojo text-hueso border-ink border-y-4 py-3">
        <Marquee
          items={["Más que chile es sabor", "Hecho en Managua", "Pedí el tuyo"]}
          speed={26}
          reverse
        />
      </div>

      {/* CTA */}
      <div className="grain relative overflow-hidden py-20 sm:py-28">
        <div className="relative z-10 mx-auto max-w-[1500px] px-4 sm:px-8">
          <Reveal className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              {/* Anton monta los acentos de las mayúsculas muy alto: por debajo de 1.06 la tilde de MIRÁS invade la línea de arriba */}
              <h2 className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-[1.06] uppercase">
                ¿Te <span className="text-rojo">atrevés</span>
                <br />o solo <span className="stencil">mirás</span>?
              </h2>
              <p className="text-hueso/70 mt-6 max-w-md leading-relaxed">
                Escribinos por WhatsApp o mensaje directo y te decimos dónde
                conseguirlo. Mayoreo, restaurantes y distribución: también.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <Boton href={`tel:${contacto.telefonoHref}`} tono="amarillo">
                {contacto.telefono}
              </Boton>
              <Boton href={`mailto:${contacto.email}`} tono="hueso">
                Escribir un correo
              </Boton>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Datos */}
      <div className="border-hueso/15 mx-auto max-w-[1500px] border-t-2 px-4 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <Logo className="h-12 w-auto max-w-[260px] sm:h-[3.25rem] sm:max-w-[280px]" />
            <p className="font-stamp text-hueso/50 mt-3 text-[0.65rem] tracking-[0.2em] uppercase">
              Más que chile es sabor
            </p>
            <p className="text-hueso/45 mt-4 text-sm leading-relaxed">
              Productos picantes 100% naturales, hechos en Nicaragua desde 2013.
            </p>
          </div>

          <div>
            <h3 className="font-stamp text-amarillo mb-4 text-[0.65rem] tracking-[0.25em] uppercase">
              Empresa
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/nosotros"
                  className="text-hueso/65 hover:text-hueso text-sm transition-colors hover:underline"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/#historia"
                  className="text-hueso/65 hover:text-hueso text-sm transition-colors hover:underline"
                >
                  Historia
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-hueso/65 hover:text-hueso text-sm transition-colors hover:underline"
                >
                  Contacto
                </Link>
              </li>
              <li>
                <Link
                  href="/donde-estamos"
                  className="text-hueso/65 hover:text-hueso text-sm transition-colors hover:underline"
                >
                  Dónde comprar
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-hueso/65 hover:text-hueso text-sm transition-colors hover:underline"
                >
                  Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-stamp text-amarillo mb-4 text-[0.65rem] tracking-[0.25em] uppercase">
              Productos
            </h3>
            <ul className="space-y-2">
              {lineas.map((l) => (
                <li key={l}>
                  <Link
                    href="/productos"
                    className="text-hueso/65 hover:text-hueso text-sm transition-colors hover:underline"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-stamp text-amarillo mb-4 text-[0.65rem] tracking-[0.25em] uppercase">
              Seguinos
            </h3>
            <ul className="space-y-2">
              {redes.map((r) => (
                <li key={r.nombre}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group text-hueso/65 hover:text-hueso flex items-center gap-2 text-sm transition-colors"
                  >
                    <span className="font-bold">{r.nombre}</span>
                    <span className="text-hueso/40 group-hover:text-amarillo">
                      {r.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-stamp text-amarillo mb-4 text-[0.65rem] tracking-[0.25em] uppercase">
              Contacto
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${contacto.telefonoHref}`}
                  className="text-hueso/65 hover:text-hueso transition-colors"
                >
                  {contacto.telefono}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contacto.email}`}
                  className="text-hueso/65 hover:text-hueso transition-colors"
                >
                  {contacto.email}
                </a>
              </li>
              <li className="text-hueso/65">{contacto.ciudad}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-hueso/15 border-t-2">
        <div className="font-stamp text-hueso/35 mx-auto flex max-w-[1500px] flex-col gap-2 px-4 py-6 text-[0.6rem] tracking-[0.2em] uppercase sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} Chilango · Managua, Nicaragua</span>
          <span>Arte ✦ Misterio ✦ Sabor ✦ Picardía</span>
        </div>
      </div>
    </footer>
  );
}
