"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { COLOR_SABOR } from "@/lib/catalogo";
import { enlaceWhatsapp, ENTREGAS, PAGOS, type Entrega, type Pago } from "@/lib/whatsapp";
import { useCarrito } from "./CarritoContext";

export function CarritoDrawer() {
  const { abierto, cerrar, items, totalUnidades, cambiarCantidad, quitar, vaciar } =
    useCarrito();

  const [pago, setPago] = useState<Pago | null>(null);
  const [entrega, setEntrega] = useState<Entrega>("Entrega a domicilio");
  const [nombre, setNombre] = useState("");
  const [nota, setNota] = useState("");
  const [intento, setIntento] = useState(false);

  const vacio = items.length === 0;

  return (
    <AnimatePresence>
      {abierto && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cerrar}
            className="fixed inset-0 z-[70] bg-black/70"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Tu pedido"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="bg-ink border-rojo fixed top-0 right-0 z-[80] flex h-full w-full max-w-md flex-col border-l-4"
          >
            {/* Cabecera */}
            <div className="border-hueso/15 flex items-center justify-between border-b-4 px-5 py-4">
              <div>
                <h2 className="font-display text-hueso text-3xl uppercase">
                  Tu pedido
                </h2>
                <p className="font-stamp text-hueso/45 mt-1 text-[0.6rem] tracking-[0.2em] uppercase">
                  {totalUnidades} {totalUnidades === 1 ? "unidad" : "unidades"}
                </p>
              </div>
              <button
                onClick={cerrar}
                aria-label="Cerrar el carrito"
                className="bg-hueso text-ink hover:bg-amarillo flex h-10 w-10 items-center justify-center text-2xl leading-none transition-colors"
              >
                ×
              </button>
            </div>

            {vacio ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <p className="font-display text-hueso/70 text-2xl uppercase">
                  Todavía no hay
                  <br />
                  nada picante aquí
                </p>
                <Link
                  href="/productos"
                  onClick={cerrar}
                  className="font-display bg-amarillo text-ink border-ink hard-sm border-4 px-6 py-3 text-lg tracking-widest uppercase"
                >
                  Ver productos
                </Link>
              </div>
            ) : (
              <>
                {/* Lista */}
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <ul className="space-y-3">
                    {items.map(({ producto, cantidad }) => (
                      <li
                        key={producto.slug}
                        className="border-hueso/15 flex gap-3 border-2 p-3"
                      >
                        <div
                          className="relative h-20 w-16 shrink-0 border-2"
                          style={{ borderColor: COLOR_SABOR[producto.sabores[0]] }}
                        >
                          <Image
                            src={producto.img}
                            alt={producto.nombre}
                            fill
                            sizes="64px"
                            className="object-contain"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <Link
                            href={`/productos/${producto.slug}`}
                            onClick={cerrar}
                            className="font-display text-hueso hover:text-amarillo text-base leading-tight uppercase transition-colors"
                          >
                            {producto.nombre}
                          </Link>

                          <div className="flex items-center justify-between gap-2">
                            <div className="border-hueso/25 flex items-center border-2">
                              <button
                                onClick={() =>
                                  cambiarCantidad(producto.slug, cantidad - 1)
                                }
                                aria-label={`Quitar una unidad de ${producto.nombre}`}
                                className="text-hueso hover:bg-hueso hover:text-ink h-7 w-7 text-lg leading-none transition-colors"
                              >
                                −
                              </button>
                              <span className="font-stamp text-hueso w-8 text-center text-sm">
                                {cantidad}
                              </span>
                              <button
                                onClick={() =>
                                  cambiarCantidad(producto.slug, cantidad + 1)
                                }
                                aria-label={`Agregar una unidad de ${producto.nombre}`}
                                className="text-hueso hover:bg-hueso hover:text-ink h-7 w-7 text-lg leading-none transition-colors"
                              >
                                +
                              </button>
                            </div>

                            <button
                              onClick={() => quitar(producto.slug)}
                              className="font-stamp text-hueso/40 hover:text-rojo text-[0.6rem] tracking-[0.15em] uppercase transition-colors"
                            >
                              Quitar
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={vaciar}
                    className="font-stamp text-hueso/35 hover:text-rojo mt-4 text-[0.6rem] tracking-[0.2em] uppercase transition-colors"
                  >
                    Vaciar carrito
                  </button>

                  {/* Forma de pago: obligatoria antes de mandar */}
                  <fieldset className="mt-7">
                    <legend className="font-stamp text-amarillo mb-3 text-[0.65rem] tracking-[0.25em] uppercase">
                      ¿Cómo querés pagar? *
                    </legend>
                    <div className="grid grid-cols-2 gap-2">
                      {PAGOS.map((opcion) => (
                        <button
                          key={opcion}
                          type="button"
                          aria-pressed={pago === opcion}
                          onClick={() => {
                            setPago(opcion);
                            setIntento(false);
                          }}
                          className={`font-display border-4 px-3 py-3 text-base tracking-wider uppercase transition-colors ${
                            pago === opcion
                              ? "bg-amarillo text-ink border-amarillo"
                              : "text-hueso/70 hover:border-hueso border-hueso/25"
                          }`}
                        >
                          {opcion}
                        </button>
                      ))}
                    </div>
                    {intento && !pago && (
                      <p className="font-stamp text-rojo mt-2 text-[0.6rem] tracking-[0.15em] uppercase">
                        Elegí una forma de pago para continuar
                      </p>
                    )}
                  </fieldset>

                  {/* Entrega */}
                  <fieldset className="mt-6">
                    <legend className="font-stamp text-amarillo mb-3 text-[0.65rem] tracking-[0.25em] uppercase">
                      ¿Cómo lo recibís?
                    </legend>
                    <div className="grid grid-cols-2 gap-2">
                      {ENTREGAS.map((opcion) => (
                        <button
                          key={opcion}
                          type="button"
                          aria-pressed={entrega === opcion}
                          onClick={() => setEntrega(opcion)}
                          className={`font-stamp border-2 px-3 py-2 text-[0.6rem] tracking-[0.12em] uppercase transition-colors ${
                            entrega === opcion
                              ? "bg-hueso text-ink border-hueso"
                              : "text-hueso/60 hover:border-hueso border-hueso/25"
                          }`}
                        >
                          {opcion}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  {/* Datos opcionales */}
                  <div className="mt-6 space-y-3">
                    <label className="block">
                      <span className="font-stamp text-hueso/45 mb-2 block text-[0.6rem] tracking-[0.2em] uppercase">
                        Tu nombre (opcional)
                      </span>
                      <input
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej. María López"
                        className="border-hueso/25 text-hueso placeholder:text-hueso/25 focus:border-amarillo w-full border-2 bg-transparent px-3 py-2 text-sm outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="font-stamp text-hueso/45 mb-2 block text-[0.6rem] tracking-[0.2em] uppercase">
                        Nota (opcional)
                      </span>
                      <input
                        value={nota}
                        onChange={(e) => setNota(e.target.value)}
                        placeholder="Dirección, hora, referencia…"
                        className="border-hueso/25 text-hueso placeholder:text-hueso/25 focus:border-amarillo w-full border-2 bg-transparent px-3 py-2 text-sm outline-none"
                      />
                    </label>
                  </div>
                </div>

                {/* Checkout */}
                <div className="border-hueso/15 border-t-4 p-5">
                  {/* Con pago elegido es un enlace real a WhatsApp; sin él, un botón que
                      explica qué falta (nunca un enlace deshabilitado que igual hay que clickear). */}
                  {pago ? (
                    <a
                      href={enlaceWhatsapp({ items, pago, entrega, nombre, nota })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display bg-verde text-ink border-ink hard-sm flex w-full items-center justify-center gap-3 border-4 px-6 py-4 text-lg tracking-widest uppercase transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                    >
                      Pedir por WhatsApp →
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIntento(true)}
                      className="font-display bg-hueso/15 text-hueso/45 border-hueso/20 flex w-full items-center justify-center gap-3 border-4 px-6 py-4 text-lg tracking-widest uppercase transition-colors hover:bg-hueso/25"
                    >
                      Pedir por WhatsApp →
                    </button>
                  )}
                  <p className="font-stamp text-hueso/35 mt-3 text-center text-[0.55rem] leading-relaxed tracking-[0.12em] uppercase">
                    Te abrimos WhatsApp con tu lista lista para enviar.
                    <br />
                    El total te lo confirmamos por ahí.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
