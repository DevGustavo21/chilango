"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { faqs } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Faq() {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-amarillo text-ink relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <span className="font-stamp bg-ink text-amarillo inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
              Sin misterio (bueno, un poco)
            </span>
            <h2 className="font-display mt-5 text-[clamp(2.8rem,7vw,6rem)] leading-[0.85] uppercase">
              Preguntas
              <br />
              <span className="stencil">que pican</span>
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed">
              Si tu duda no está aquí, escribinos. Contestamos rápido —sobre todo
              si es para pedir.
            </p>
          </Reveal>

          <div className="border-ink border-t-4">
            {faqs.map((f, i) => {
              const activa = abierta === i;
              return (
                <div key={f.p} className="border-ink border-b-4">
                  <h3>
                    <button
                      onClick={() => setAbierta(activa ? null : i)}
                      aria-expanded={activa}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span
                        className={`font-display text-xl leading-tight uppercase transition-colors sm:text-2xl md:text-3xl ${
                          activa ? "text-rojo-hondo" : "group-hover:text-rojo"
                        }`}
                      >
                        {f.p}
                      </span>
                      <span className="bg-ink text-amarillo flex h-9 w-9 shrink-0 items-center justify-center text-2xl leading-none">
                        <motion.span
                          animate={{ rotate: activa ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="block leading-none"
                        >
                          +
                        </motion.span>
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {activa && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-ink max-w-2xl border-l-4 pb-6 pl-5 text-sm leading-relaxed sm:text-base">
                          {f.r}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
