"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { contacto } from "@/lib/data";
import {
  armarMailtoContacto,
  ASUNTOS_CONTACTO,
  canalesContacto,
  type AsuntoContacto,
} from "@/lib/contacto-form";
import { enlaceWhatsappTexto } from "@/lib/whatsapp";

const inputClass =
  "font-body bg-ink text-hueso border-hueso/30 placeholder:text-hueso/35 focus:border-amarillo w-full border-2 px-4 py-3 text-sm outline-none transition-colors";

export function ContactoContenido() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [asunto, setAsunto] = useState<AsuntoContacto>("general");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState<string | null>(null);

  const whatsappRapido = enlaceWhatsappTexto(
    "¡Hola Chilango! 🌶️ Tengo una consulta y preferiría resolverla por WhatsApp.",
  );

  function enviar(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
      setError("Completá los campos marcados con *.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Ingresá un correo válido.");
      return;
    }

    window.location.href = armarMailtoContacto({
      nombre,
      email,
      asunto,
      mensaje,
    });
  }

  return (
    <>
      <section className="grain bg-ink relative overflow-hidden pb-12 sm:pb-16">
        <div className="bg-rojo absolute top-0 right-0 hidden h-full w-[26%] md:block" />
        <div className="relative z-10 mx-auto max-w-[1500px] px-4 sm:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="font-stamp text-hueso/45 mb-8 text-[0.6rem] tracking-[0.2em] uppercase"
          >
            <Link href="/" className="hover:text-amarillo transition-colors">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="text-hueso/70">Contacto</span>
          </nav>

          <Reveal>
            <span className="font-stamp bg-hueso text-ink inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              Hablemos
            </span>
            <h1 className="font-display text-hueso mt-5 max-w-3xl text-[clamp(2.6rem,7vw,6rem)] leading-[0.88] uppercase">
              Contác<span className="text-amarillo">tanos</span>
            </h1>
          </Reveal>

          <Reveal delay={0.08} className="mt-6 max-w-2xl">
            <p className="text-hueso/80 text-lg leading-relaxed">
              Pedidos, mayoreo, restaurantes, distribución o una simple duda
              sobre el picor: escribinos. Respondemos lo antes posible — sobre
              todo si huele a pedido.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-carbon text-hueso border-hueso/10 border-t-4 py-12 sm:py-16">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(280px,340px)_1fr] lg:gap-16">
            {/* Canales directos */}
            <aside className="space-y-4">
              <Reveal>
                <h2 className="font-stamp text-amarillo mb-4 text-[0.65rem] tracking-[0.25em] uppercase">
                  Datos de contacto
                </h2>
              </Reveal>

              {canalesContacto.map((c, i) => (
                <Reveal key={c.id} delay={0.05 * i}>
                  <a
                    href={c.href}
                    {...(c.externo
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="border-ink bg-ink hard-sm group block border-4 p-5 transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <span className="font-stamp text-hueso/45 text-[0.58rem] tracking-[0.2em] uppercase">
                      {c.titulo}
                    </span>
                    <p className="font-display group-hover:text-amarillo mt-2 text-xl uppercase transition-colors">
                      {c.valor}
                    </p>
                  </a>
                </Reveal>
              ))}

              <Reveal delay={0.2}>
                <div className="border-ink border-4 p-5">
                  <p className="font-stamp text-hueso/45 text-[0.58rem] tracking-[0.2em] uppercase">
                    Redes
                  </p>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li>
                      <a
                        href={contacto.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-hueso/70 hover:text-amarillo transition-colors"
                      >
                        Instagram {contacto.instagramHandle}
                      </a>
                    </li>
                    <li>
                      <a
                        href={contacto.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-hueso/70 hover:text-amarillo transition-colors"
                      >
                        TikTok {contacto.tiktokHandle}
                      </a>
                    </li>
                    <li>
                      <a
                        href={contacto.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-hueso/70 hover:text-amarillo transition-colors"
                      >
                        Facebook {contacto.facebookHandle}
                      </a>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <a
                  href={whatsappRapido}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display bg-verde text-ink border-ink hard-sm block border-4 px-5 py-4 text-center text-lg tracking-widest uppercase transition-transform hover:-translate-y-0.5"
                >
                  WhatsApp directo
                </a>
                <p className="font-stamp text-hueso/40 mt-3 text-[0.55rem] tracking-[0.12em] uppercase">
                  Más rápido para pedidos del día
                </p>
              </Reveal>
            </aside>

            {/* Formulario */}
            <Reveal delay={0.1}>
              <form
                onSubmit={enviar}
                className="border-ink bg-ink border-4 p-6 sm:p-8"
                noValidate
              >
                <h2 className="font-display text-3xl uppercase sm:text-4xl">
                  Enviá un mensaje
                </h2>
                <p className="text-hueso/55 mt-2 text-sm leading-relaxed">
                  Tu correo no se publica. Al enviar se abrirá tu app de email
                  con el mensaje listo para mandar a {contacto.email}.
                </p>

                <div className="mt-8 space-y-5">
                  <div>
                    <label
                      htmlFor="contacto-nombre"
                      className="font-stamp text-amarillo mb-2 block text-[0.6rem] tracking-[0.2em] uppercase"
                    >
                      Nombre *
                    </label>
                    <input
                      id="contacto-nombre"
                      type="text"
                      required
                      autoComplete="name"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contacto-email"
                      className="font-stamp text-amarillo mb-2 block text-[0.6rem] tracking-[0.2em] uppercase"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="contacto-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contacto-asunto"
                      className="font-stamp text-amarillo mb-2 block text-[0.6rem] tracking-[0.2em] uppercase"
                    >
                      Asunto *
                    </label>
                    <select
                      id="contacto-asunto"
                      required
                      value={asunto}
                      onChange={(e) =>
                        setAsunto(e.target.value as AsuntoContacto)
                      }
                      className={`${inputClass} cursor-pointer`}
                    >
                      {ASUNTOS_CONTACTO.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.label}
                        </option>
                      ))}
                    </select>
                    {asunto === "donde" && (
                      <p className="text-hueso/50 mt-2 text-xs">
                        También podés ver{" "}
                        <Link
                          href="/donde-estamos"
                          className="text-amarillo hover:underline"
                        >
                          todos los puntos de venta
                        </Link>{" "}
                        en Managua.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contacto-mensaje"
                      className="font-stamp text-amarillo mb-2 block text-[0.6rem] tracking-[0.2em] uppercase"
                    >
                      Mensaje *
                    </label>
                    <textarea
                      id="contacto-mensaje"
                      required
                      rows={6}
                      value={mensaje}
                      onChange={(e) => setMensaje(e.target.value)}
                      placeholder="Contanos en qué te podemos ayudar…"
                      className={`${inputClass} resize-y min-h-[140px]`}
                    />
                  </div>
                </div>

                {error && (
                  <p className="font-stamp text-rojo mt-4 text-[0.65rem] tracking-[0.15em] uppercase">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="font-display bg-amarillo text-ink border-ink hard mt-8 w-full border-4 px-6 py-4 text-xl tracking-widest uppercase transition-all duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_0_var(--color-ink)] sm:w-auto"
                >
                  Enviar mensaje
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grain bg-ink text-hueso py-14 sm:py-16">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <Reveal className="border-amarillo max-w-3xl border-l-4 pl-6">
            <p className="font-display text-hueso/90 text-xl leading-snug uppercase sm:text-2xl">
              Arte · Misterio · Sabor · Picardía
            </p>
            <p className="text-hueso/60 mt-4 leading-relaxed">
              Los productos Chilango, al igual que el Güegüense y el Macho Ratón,
              poseen cualidades únicas de la Nicaraguanidad. Más que chile es
              sabor — y estamos para escucharte.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
