"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useCarrito } from "./carrito/CarritoContext";
import { LogoLink } from "./Logo";

const enlaces = [
  { href: "/", label: "Inicio" },
  { href: "/productos", label: "Productos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/donde-estamos", label: "Dónde comprar" },
  { href: "/contacto", label: "Contacto" },
];

const easeOut = [0.16, 1, 0.3, 1] as const;
const easeIn = [0.4, 0, 1, 1] as const;

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease: easeOut } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: easeIn } },
};

const panelVariants = {
  hidden: { clipPath: "inset(0 0 100% 0 round 0px)" },
  visible: {
    clipPath: "inset(0 0 0% 0 round 0px)",
    transition: { duration: 0.65, ease: easeOut },
  },
  exit: {
    clipPath: "inset(0 0 100% 0 round 0px)",
    transition: { duration: 0.45, ease: easeIn },
  },
};

const listaVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.22 },
  },
  exit: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 48, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: -24,
    filter: "blur(6px)",
    transition: { duration: 0.28, ease: easeIn },
  },
};

const footerVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.55, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: 16,
    transition: { duration: 0.25, ease: easeIn },
  },
};

export function Nav() {
  const [pegado, setPegado] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { totalUnidades, abrir } = useCarrito();

  const cerrarMenu = useCallback(() => setMenuAbierto(false), []);

  useEffect(() => {
    const onScroll = () => setPegado(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuAbierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuAbierto]);

  useEffect(() => {
    if (!menuAbierto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrarMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuAbierto, cerrarMenu]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-colors duration-200 [transform:translateZ(0)] ${
          pegado || menuAbierto
            ? "bg-ink/95 border-rojo border-b-4 backdrop-blur-sm"
            : ""
        }`}
      >
        {(pegado || menuAbierto) && (
          <span
            aria-hidden
            className="bg-ink/95 pointer-events-none absolute inset-x-0 bottom-full h-[50vh]"
          />
        )}
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <LogoLink priority logoClassName="h-14 w-auto sm:h-16 lg:h-[4.5rem]" />

          <ul className="font-stamp hidden items-center gap-7 text-xs tracking-[0.18em] uppercase lg:flex">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  className="text-hueso/75 hover:text-amarillo transition-colors"
                >
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMenuAbierto((v) => !v)}
              aria-expanded={menuAbierto}
              aria-controls="menu-mobile"
              aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
              className="font-stamp text-hueso border-hueso/40 hover:border-amarillo hover:text-amarillo relative flex h-11 w-11 flex-col items-center justify-center gap-[5px] border-2 transition-colors lg:hidden"
            >
              <motion.span
                animate={
                  menuAbierto
                    ? { rotate: 45, y: 6, width: 22 }
                    : { rotate: 0, y: 0, width: 20 }
                }
                transition={{ duration: 0.35, ease: easeOut }}
                className="bg-hueso block h-0.5 origin-center"
              />
              <motion.span
                animate={menuAbierto ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
                className="bg-hueso block h-0.5 w-5 origin-center"
              />
              <motion.span
                animate={
                  menuAbierto
                    ? { rotate: -45, y: -6, width: 22 }
                    : { rotate: 0, y: 0, width: 20 }
                }
                transition={{ duration: 0.35, ease: easeOut }}
                className="bg-hueso block h-0.5 origin-center"
              />
            </button>

            <button
              onClick={abrir}
              aria-label={`Abrir el pedido (${totalUnidades} ${totalUnidades === 1 ? "unidad" : "unidades"})`}
              className="font-display bg-amarillo text-ink border-ink hard-sm relative flex items-center gap-2 border-2 px-3 py-2 text-sm tracking-widest uppercase transition-colors hover:bg-hueso sm:px-5 sm:text-base"
            >
              Pedido
              {totalUnidades > 0 && (
                <span className="bg-rojo text-hueso font-stamp absolute -top-2.5 -right-2.5 flex h-6 w-6 items-center justify-center border-2 border-ink text-[0.65rem] font-bold">
                  {totalUnidades}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence mode="wait">
        {menuAbierto && (
          <>
            <motion.button
              type="button"
              aria-label="Cerrar menú"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={cerrarMenu}
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-[2px] lg:hidden"
            />

            <motion.nav
              id="menu-mobile"
              aria-label="Menú principal"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grain bg-ink fixed inset-0 z-[56] flex h-[100dvh] w-full flex-col overflow-hidden lg:hidden"
            >
              {/* Acentos decorativos */}
              <div
                aria-hidden
                className="bg-rojo absolute top-0 right-0 h-[38%] w-[42%] opacity-90"
              />
              <div
                aria-hidden
                className="bg-amarillo absolute bottom-[18%] left-0 h-24 w-20 opacity-90"
              />
              <div
                aria-hidden
                className="rayado absolute right-[8%] bottom-8 h-20 w-36 opacity-30"
              />

              <div className="relative z-10 flex flex-1 flex-col px-5 pt-6 pb-8 sm:px-8">
                {/* Cabecera del menú */}
                <div className="flex items-center justify-between gap-4 border-b-4 border-hueso/15 pb-5">
                  <LogoLink
                    logoClassName="h-12 w-auto"
                    onClick={cerrarMenu}
                  />
                  <button
                    type="button"
                    onClick={cerrarMenu}
                    aria-label="Cerrar menú"
                    className="bg-hueso text-ink hover:bg-amarillo flex h-11 w-11 items-center justify-center text-2xl leading-none transition-colors"
                  >
                    ×
                  </button>
                </div>

                {/* Enlaces */}
                <motion.ul
                  variants={listaVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mt-8 flex flex-1 flex-col justify-center gap-2"
                >
                  {enlaces.map((e, i) => (
                    <motion.li key={e.href} variants={itemVariants}>
                      <Link
                        href={e.href}
                        onClick={cerrarMenu}
                        className="group flex items-baseline gap-4 py-3 sm:py-4"
                      >
                        <span className="font-stamp text-hueso/35 text-[0.65rem] tracking-[0.2em]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-hueso group-hover:text-amarillo text-[clamp(2.4rem,10vw,4rem)] leading-[0.9] uppercase transition-colors duration-200">
                          {e.label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Pie */}
                <motion.div
                  variants={footerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mt-auto space-y-4 border-t-4 border-hueso/15 pt-6"
                >
                  <Link
                    href="/productos"
                    onClick={cerrarMenu}
                    className="font-display bg-amarillo text-ink border-ink hard block w-full border-4 py-4 text-center text-xl tracking-widest uppercase transition-transform duration-150 active:translate-x-[2px] active:translate-y-[2px]"
                  >
                    Ver productos
                  </Link>
                  <p className="font-stamp text-hueso/40 text-center text-[0.6rem] tracking-[0.2em] uppercase">
                    Arte · Misterio · Sabor · Picardía
                  </p>
                </motion.div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
