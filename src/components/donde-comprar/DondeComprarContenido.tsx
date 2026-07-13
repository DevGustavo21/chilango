"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Boton } from "@/components/Boton";
import { Reveal } from "@/components/Reveal";
import { contacto } from "@/lib/data";
import { RADIO_MAX_KM } from "@/lib/geo";
import {
  agruparPorComercio,
  colorComercio,
  enlaceMaps,
  puntosVenta,
  SECTORES,
  type Sector,
} from "@/lib/puntos-venta";
import { enlaceWhatsappTexto } from "@/lib/whatsapp";

type PuntoCercanoRespuesta = {
  id: string;
  comercio: string;
  direccion: string;
  zona: string;
  distanciaKm: number;
};

type EstadoCercano = "idle" | "cargando" | "ok" | "error";

function ChipSector({
  activo,
  onClick,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className={`font-stamp shrink-0 border-2 px-3 py-1.5 text-[0.58rem] tracking-[0.12em] uppercase transition-all duration-150 ${
        activo
          ? "bg-amarillo text-ink border-ink hard-sm"
          : "text-hueso/60 border-hueso/25 hover:border-hueso hover:text-hueso"
      }`}
    >
      {children}
    </button>
  );
}

export function DondeComprarContenido() {
  const [busqueda, setBusqueda] = useState("");
  const [sector, setSector] = useState<Sector>("todas");
  const [estadoCercano, setEstadoCercano] = useState<EstadoCercano>("idle");
  const [mensajeCercano, setMensajeCercano] = useState<string | null>(null);
  const [puntoCercano, setPuntoCercano] = useState<PuntoCercanoRespuesta | null>(
    null,
  );
  const tarjetaCercanaRef = useRef<HTMLElement | null>(null);

  const limpiarCercano = useCallback(() => {
    setEstadoCercano("idle");
    setMensajeCercano(null);
    setPuntoCercano(null);
  }, []);

  const buscarUbicacionCercana = useCallback(() => {
    if (!navigator.geolocation) {
      setEstadoCercano("error");
      setMensajeCercano("Tu navegador no soporta geolocalización.");
      return;
    }

    setEstadoCercano("cargando");
    setMensajeCercano(null);
    setPuntoCercano(null);
    setBusqueda("");
    setSector("todas");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch("/api/punto-cercano", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            }),
          });

          const data = (await res.json()) as {
            ok?: boolean;
            mensaje?: string;
            error?: string;
            punto?: PuntoCercanoRespuesta;
          };

          if (!res.ok) {
            setEstadoCercano("error");
            setMensajeCercano(data.error ?? "No pudimos procesar tu ubicación.");
            return;
          }

          if (data.ok && data.punto) {
            setEstadoCercano("ok");
            setPuntoCercano(data.punto);
            setMensajeCercano(null);
            return;
          }

          setEstadoCercano("error");
          setMensajeCercano(
            data.mensaje ??
              `No hay puntos Chilango a menos de ${RADIO_MAX_KM} km.`,
          );
        } catch {
          setEstadoCercano("error");
          setMensajeCercano("Error de conexión. Intentá de nuevo.");
        }
      },
      (err) => {
        setEstadoCercano("error");
        if (err.code === err.PERMISSION_DENIED) {
          setMensajeCercano(
            "Necesitamos permiso de ubicación para encontrar el punto más cercano.",
          );
        } else {
          setMensajeCercano(
            "No pudimos obtener tu ubicación. Revisá que el GPS esté activo.",
          );
        }
      },
      { enableHighAccuracy: true, timeout: 12_000, maximumAge: 60_000 },
    );
  }, []);

  useEffect(() => {
    if (estadoCercano === "ok" && puntoCercano && tarjetaCercanaRef.current) {
      tarjetaCercanaRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [estadoCercano, puntoCercano]);

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return puntosVenta.filter((p) => {
      if (sector !== "todas" && p.sector !== sector) return false;
      if (!q) return true;
      return (
        p.comercio.toLowerCase().includes(q) ||
        p.direccion.toLowerCase().includes(q) ||
        p.zona.toLowerCase().includes(q)
      );
    });
  }, [busqueda, sector]);

  const grupos = useMemo(() => agruparPorComercio(filtrados), [filtrados]);

  const whatsappUbicacion = enlaceWhatsappTexto(
    "¡Hola Chilango! 🌶️ Quiero saber dónde puedo comprar sus productos cerca de mi zona en Managua.",
  );

  return (
    <>
      {/* Hero */}
      <section className="grain bg-ink relative overflow-hidden pb-12 sm:pb-16">
        <div className="bg-verde absolute right-0 bottom-0 hidden h-32 w-[22%] md:block" />
        <div className="relative z-10 mx-auto max-w-[1500px] px-4 sm:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="font-stamp text-hueso/45 mb-8 text-[0.6rem] tracking-[0.2em] uppercase"
          >
            <Link href="/" className="hover:text-amarillo transition-colors">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="text-hueso/70">Dónde comprar</span>
          </nav>

          <Reveal>
            <span className="font-stamp bg-rojo text-hueso inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              {puntosVenta.length} puntos en Managua
            </span>
            <h1 className="font-display text-hueso mt-5 max-w-3xl text-[clamp(2.6rem,7vw,6rem)] leading-[0.88] uppercase">
              Dónde <span className="text-amarillo">comprar</span>
              <br />
              <span className="stencil">Chilango</span>
            </h1>
          </Reveal>

          <Reveal delay={0.08} className="mt-6 max-w-2xl">
            <p className="text-hueso/80 text-lg leading-relaxed">
              Encontrá salsas, aceites, jaleas y mostazas picantes en tiendas
              seleccionadas de Managua. Filtrá por zona o buscá el comercio más
              cercano.
            </p>
            <p className="text-hueso/55 mt-3 text-sm leading-relaxed">
              ¿No te queda cerca? Escribinos por WhatsApp al{" "}
              <a
                href={`tel:${contacto.telefonoHref}`}
                className="text-amarillo hover:underline"
              >
                {contacto.telefono}
              </a>{" "}
              y te orientamos — también hacemos pedidos directos y mayoreo.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filtros + listado */}
      <section className="bg-carbon text-hueso border-hueso/10 border-t-4 py-12 sm:py-16">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <div className="lg:grid lg:grid-cols-[minmax(260px,300px)_1fr] lg:items-start lg:gap-10">
            {/* Sidebar filtros */}
            <aside className="mb-8 space-y-5 lg:sticky lg:top-28 lg:mb-0">
              <Reveal>
                <label htmlFor="buscar-punto" className="font-stamp text-amarillo mb-2 block text-[0.6rem] tracking-[0.2em] uppercase">
                  Buscar
                </label>
                <input
                  id="buscar-punto"
                  type="search"
                  value={busqueda}
                  onChange={(e) => {
                    setBusqueda(e.target.value);
                    limpiarCercano();
                  }}
                  placeholder="Comercio o dirección…"
                  className="font-body bg-ink text-hueso border-hueso/30 placeholder:text-hueso/35 focus:border-amarillo w-full border-2 px-4 py-3 text-sm outline-none"
                />
              </Reveal>

              <Reveal delay={0.03}>
                <button
                  type="button"
                  onClick={buscarUbicacionCercana}
                  disabled={estadoCercano === "cargando"}
                  className="font-display bg-verde text-ink border-ink hard-sm hover:bg-amarillo w-full border-4 px-4 py-3.5 text-base tracking-widest uppercase transition-colors disabled:cursor-wait disabled:opacity-70"
                >
                  {estadoCercano === "cargando"
                    ? "Buscando…"
                    : "La ubicación más cercana"}
                </button>
                <p className="font-stamp text-hueso/40 mt-2 text-[0.55rem] tracking-[0.1em] uppercase">
                  Usamos tu GPS · radio máx. {RADIO_MAX_KM} km
                </p>
              </Reveal>

              {(estadoCercano === "ok" && puntoCercano) || mensajeCercano ? (
                <Reveal delay={0.04}>
                  <div
                    className={`border-4 p-4 ${
                      estadoCercano === "ok"
                        ? "border-verde bg-verde/10"
                        : "border-rojo bg-rojo/10"
                    }`}
                  >
                    {estadoCercano === "ok" && puntoCercano ? (
                      <>
                        <p className="font-stamp text-verde text-[0.58rem] tracking-[0.15em] uppercase">
                          Más cercano · {puntoCercano.distanciaKm} km
                        </p>
                        <p className="font-display mt-2 text-xl uppercase">
                          {puntoCercano.comercio}
                        </p>
                        <p className="text-hueso/80 mt-1 text-sm leading-relaxed">
                          {puntoCercano.direccion}
                        </p>
                        <button
                          type="button"
                          onClick={limpiarCercano}
                          className="font-stamp text-hueso/50 hover:text-hueso mt-3 text-[0.55rem] tracking-[0.12em] uppercase"
                        >
                          Quitar selección ×
                        </button>
                      </>
                    ) : (
                      <>
                        <p className="font-stamp text-rojo text-[0.58rem] tracking-[0.15em] uppercase">
                          Sin resultados cercanos
                        </p>
                        <p className="text-hueso/75 mt-2 text-sm leading-relaxed">
                          {mensajeCercano}
                        </p>
                      </>
                    )}
                  </div>
                </Reveal>
              ) : null}

              <Reveal delay={0.05}>
                <p className="font-stamp text-amarillo mb-2 text-[0.6rem] tracking-[0.2em] uppercase">
                  Zona
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SECTORES.map((s) => (
                    <ChipSector
                      key={s.id}
                      activo={sector === s.id}
                      onClick={() => {
                        setSector(s.id);
                        limpiarCercano();
                      }}
                    >
                      {s.label}
                    </ChipSector>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="border-ink bg-ink border-4 p-4">
                  <p className="font-stamp text-hueso/50 text-[0.6rem] tracking-[0.15em] uppercase">
                    Resultados
                  </p>
                  <p className="font-display text-amarillo mt-1 text-3xl">
                    {filtrados.length}
                  </p>
                  <a
                    href={whatsappUbicacion}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-stamp text-verde hover:text-amarillo mt-4 inline-block text-[0.6rem] tracking-[0.15em] uppercase transition-colors"
                  >
                    Preguntar por mi zona →
                  </a>
                </div>
              </Reveal>
            </aside>

            {/* Tarjetas agrupadas */}
            <div className="min-w-0 space-y-10">
              {filtrados.length === 0 ? (
                <div className="border-hueso/20 flex flex-col items-center gap-4 border-4 border-dashed py-16 text-center">
                  <p className="font-display text-hueso/70 text-2xl uppercase">
                    Nada en esa zona
                  </p>
                  <p className="text-hueso/50 max-w-sm text-sm">
                    Probá otro filtro o escribinos: te decimos el punto más
                    cercano con stock.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBusqueda("");
                      setSector("todas");
                    }}
                    className="font-display bg-amarillo text-ink border-ink hard-sm border-4 px-5 py-3 text-base tracking-widest uppercase"
                  >
                    Ver todos
                  </button>
                </div>
              ) : (
                grupos.map(([comercio, puntos], gi) => (
                  <Reveal key={comercio} delay={0.04 * gi}>
                    <div>
                      <div className="mb-4 flex items-center gap-3">
                        <span
                          className="border-ink h-4 w-4 shrink-0 border-2"
                          style={{ backgroundColor: colorComercio(comercio) }}
                          aria-hidden
                        />
                        <h2 className="font-display text-2xl uppercase sm:text-3xl">
                          {comercio}
                        </h2>
                        <span className="font-stamp text-hueso/40 text-[0.6rem] tracking-[0.15em] uppercase">
                          {puntos.length}{" "}
                          {puntos.length === 1 ? "sucursal" : "sucursales"}
                        </span>
                      </div>

                      <ul className="grid gap-3 sm:grid-cols-2">
                        {puntos.map((p) => {
                          const esCercano = puntoCercano?.id === p.id;
                          return (
                          <li key={p.id}>
                            <article
                              ref={esCercano ? tarjetaCercanaRef : undefined}
                              className={`group hard-sm flex h-full flex-col border-4 p-4 transition-transform duration-150 hover:-translate-y-0.5 ${
                                esCercano
                                  ? "border-verde bg-verde/15 ring-2 ring-verde ring-offset-2 ring-offset-carbon"
                                  : "border-ink bg-ink"
                              }`}
                            >
                              {esCercano && (
                                <span className="font-stamp bg-verde text-ink mb-2 inline-block w-fit px-2 py-0.5 text-[0.55rem] tracking-[0.12em] uppercase">
                                  Más cercano · {puntoCercano.distanciaKm} km
                                </span>
                              )}
                              <span className="font-stamp text-amarillo text-[0.58rem] tracking-[0.15em] uppercase">
                                {p.zona}
                              </span>
                              <p className="text-hueso/85 mt-2 flex-1 text-sm leading-relaxed">
                                {p.direccion}
                              </p>
                              <a
                                href={enlaceMaps(p)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-stamp text-rojo group-hover:text-amarillo mt-4 inline-flex items-center gap-1 text-[0.6rem] tracking-[0.15em] uppercase transition-colors"
                              >
                                Abrir en Google Maps ↗
                              </a>
                            </article>
                          </li>
                          );
                        })}
                      </ul>
                    </div>
                  </Reveal>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="grain bg-ink text-hueso py-16 sm:py-20">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
          <Reveal className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.9] uppercase">
                ¿Preferís que te lo
                <br />
                <span className="text-rojo">lleven</span> a casa?
              </h2>
              <p className="text-hueso/70 mt-4 max-w-lg leading-relaxed">
                Arma tu pedido en la web, cerralo por WhatsApp y coordinamos
                entrega o retiro. Restaurantes, hoteles y distribuidores:
                escribinos a {contacto.email}.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Boton href="/productos" tono="amarillo">
                Ver productos
              </Boton>
              <Boton href={whatsappUbicacion} tono="verde">
                WhatsApp
              </Boton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
