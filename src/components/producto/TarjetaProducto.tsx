"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { COLOR_SABOR, type Producto } from "@/lib/catalogo";
import { BotonAgregar } from "./BotonAgregar";
import { PicorMeter } from "./PicorMeter";

export function TarjetaProducto({
  p,
  index = 0,
}: {
  p: Producto;
  index?: number;
}) {
  const acento = COLOR_SABOR[p.sabores[0]];
  const inclina = index % 2 === 0 ? 1 : -1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 7) * 0.04 }}
      whileHover={{ rotate: inclina * 0.8, y: -6 }}
      className="group bg-carbon border-ink hard relative flex flex-col border-4"
    >
      {/* Franja de acento del sabor */}
      <span
        className="absolute top-0 left-0 z-10 h-1.5 w-full"
        style={{ backgroundColor: acento }}
      />

      {p.esSet && (
        <span className="font-stamp bg-hueso text-ink absolute top-4 right-0 z-10 px-2 py-1 text-[0.55rem] font-bold tracking-[0.15em] uppercase">
          Set
        </span>
      )}

      <Link
        href={`/productos/${p.slug}`}
        className="relative block aspect-square overflow-hidden bg-black"
      >
        <Image
          src={p.img}
          alt={p.nombre}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-stamp text-[0.55rem] font-bold tracking-[0.18em] uppercase"
            style={{ color: acento }}
          >
            {p.categoria}
          </span>
          <span className="font-stamp text-hueso/40 text-[0.55rem] tracking-[0.12em] uppercase">
            {p.origen}
          </span>
        </div>

        <Link href={`/productos/${p.slug}`}>
          <h3 className="font-display text-hueso hover:text-amarillo text-2xl leading-[0.95] uppercase transition-colors">
            {p.nombre}
          </h3>
        </Link>

        <PicorMeter nivel={p.picor} tinta={acento} />

        <p className="text-hueso/60 line-clamp-3 text-sm leading-relaxed">
          {p.descripcion}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
          <BotonAgregar slug={p.slug} tono="amarillo" className="flex-1" />
          <Link
            href={`/productos/${p.slug}`}
            className="font-stamp text-hueso/50 hover:text-amarillo border-b-2 border-transparent pb-0.5 text-[0.6rem] tracking-[0.15em] uppercase transition-colors hover:border-current"
          >
            Ver
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
