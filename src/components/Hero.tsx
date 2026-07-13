"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Boton } from "./Boton";

const HERO_PRODUCTO = {
  src: "/productos/salsa-picante-jolokia-hero.png",
  alt: "Salsa picante Jolokia Chilango",
  width: 269,
  height: 1024,
  aspectRatio: `${269} / ${1024}`,
};

const salida = {
  hidden: { opacity: 0, y: 60 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="grain bg-ink relative min-h-[100svh] overflow-hidden pt-24 pb-16 [&::after]:z-0"
    >
      {/* Bloques de color crudos, grid asimétrico de fondo */}
      <div className="bg-rojo absolute top-0 right-0 hidden h-full w-[34%] md:block" />
      <div className="bg-amarillo absolute right-[27%] bottom-[20%] hidden h-36 w-24 rotate-6 md:block" />
      <div className="bg-verde absolute bottom-0 left-0 h-14 w-full md:h-20" />
      <div className="rayado absolute right-[10%] bottom-16 hidden h-24 w-56 opacity-40 md:block" />

      {/* Producto protagonista — desktop, centrado en panel rojo */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-[34%] items-center justify-center pt-28 pb-24 md:flex">
        <motion.div
          initial={{ opacity: 0, y: 56, rotate: 2, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, rotate: 8, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <motion.div
            animate={{
              y: [0, -18, 0],
              rotate: [8, 5, 8],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative h-[clamp(400px,54svh,540px)] lg:h-[clamp(420px,58svh,580px)]"
            style={{ aspectRatio: HERO_PRODUCTO.aspectRatio }}
          >
            <Image
              src={HERO_PRODUCTO.src}
              alt={HERO_PRODUCTO.alt}
              fill
              priority
              sizes="(min-width: 1024px) 210px, 180px"
              className="object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.45)]"
            />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-[1500px] flex-col justify-center px-4 sm:px-8 md:max-w-none md:pr-[46%] lg:pr-[42%]">
        {/* Badge */}
        <motion.div
          custom={0}
          variants={salida}
          initial="hidden"
          animate="show"
          className="mb-8"
        >
          <span className="font-stamp bg-hueso text-ink border-ink hard-sm inline-block -rotate-2 border-4 px-4 py-2 text-[0.65rem] font-bold tracking-[0.25em] uppercase sm:text-xs">
            Hecho en Nicaragua ✦ desde 2013
          </span>
        </motion.div>

        {/* Titular: dos líneas, mezcla de pesos y tamaños */}
        <h1 className="font-display leading-[0.82] tracking-[-0.01em] uppercase">
          <motion.span
            custom={1}
            variants={salida}
            initial="hidden"
            animate="show"
            className="text-hueso block text-[clamp(3.4rem,13vw,11rem)]"
          >
            Más que{" "}
            <span className="text-rojo md:text-amarillo">chile</span>
          </motion.span>
          <motion.span
            custom={2}
            variants={salida}
            initial="hidden"
            animate="show"
            className="mt-1 flex flex-wrap items-baseline gap-x-4 sm:gap-x-6"
          >
            <span className="stencil text-hueso text-[clamp(2.6rem,9vw,7.5rem)]">
              es
            </span>
            <span className="text-verde md:text-hueso text-[clamp(4rem,16vw,13rem)] leading-[0.78]">
              sabor
            </span>
          </motion.span>
        </h1>

        {/* Producto protagonista — mobile */}
        <motion.div
          custom={2.5}
          variants={salida}
          initial="hidden"
          animate="show"
          className="relative z-20 mx-auto mt-6 md:hidden"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [-4, -7, -4],
            }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-[clamp(240px,34svh,320px)]"
            style={{ aspectRatio: HERO_PRODUCTO.aspectRatio }}
          >
            <Image
              src={HERO_PRODUCTO.src}
              alt={HERO_PRODUCTO.alt}
              fill
              priority
              sizes="160px"
              className="object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.5)]"
            />
          </motion.div>
        </motion.div>

        <motion.p
          custom={3}
          variants={salida}
          initial="hidden"
          animate="show"
          className="text-hueso/80 mt-8 max-w-lg text-base leading-relaxed sm:text-lg md:max-w-md"
        >
          Salsas, aceites, jaleas, mostazas y chile seco{" "}
          <strong className="text-hueso font-bold">100% naturales</strong>. Sin
          preservantes, sin aditivos y con toda la picardía que solo se cocina en
          Managua.
        </motion.p>

        <motion.div
          custom={4}
          variants={salida}
          initial="hidden"
          animate="show"
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <Boton href="/productos" tono="amarillo">
            Ver Productos
          </Boton>
          <a
            href="/nosotros"
            className="font-stamp text-hueso/70 hover:text-amarillo border-b-2 border-transparent pb-1 text-xs tracking-[0.2em] uppercase transition-colors hover:border-current"
          >
            Nuestra historia →
          </a>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <motion.a
        href="#sabores"
        aria-label="Bajar a los sabores"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 md:bottom-28"
      >
        <span className="font-stamp text-hueso/60 text-[0.6rem] tracking-[0.3em] uppercase">
          Bajá
        </span>
        <motion.span
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="bg-amarillo text-ink flex h-9 w-9 items-center justify-center text-lg font-bold"
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  );
}
