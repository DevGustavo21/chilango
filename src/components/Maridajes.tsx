"use client";

import { motion } from "motion/react";
import { maridajes } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Maridajes() {
  return (
    <section
      id="maridajes"
      className="bg-papel text-ink relative overflow-hidden py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-[1500px] px-4 sm:px-8">
        <Reveal className="mb-14 max-w-3xl">
          <span className="font-stamp bg-rojo text-hueso inline-block px-3 py-1 text-[0.65rem] tracking-[0.25em] uppercase">
            ¿Con qué lo comés?
          </span>
          <h2 className="font-display mt-5 text-[clamp(2.8rem,8vw,7rem)] leading-[0.85] uppercase">
            Todo sabe <span className="text-rojo">mejor</span>
            <br />
            <span className="text-verde-hondo">con Chilango</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed">
            Desde el gallo pinto del amanecer hasta la sopa del domingo. Aquí va
            nuestra guía —pero el mejor maridaje siempre es el que inventás vos.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {maridajes.map((m, i) => (
            <motion.div
              key={m.numero}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ rotate: i % 2 === 0 ? -0.8 : 0.8, scale: 1.015 }}
              className="border-ink hard-sm group relative flex gap-5 border-4 bg-white/60 p-5 sm:p-6"
            >
              <span
                className="font-display border-ink flex h-14 w-14 shrink-0 items-center justify-center border-4 text-2xl transition-transform duration-200 group-hover:-rotate-6"
                style={{ backgroundColor: m.color, color: m.tinta }}
              >
                {m.numero}
              </span>

              <div>
                <h3 className="font-display text-2xl leading-tight uppercase sm:text-3xl">
                  {m.plato}
                </h3>
                <p className="font-stamp mt-1 text-[0.65rem] tracking-[0.18em] uppercase">
                  <span className="opacity-55">con</span>{" "}
                  <span
                    className="border-ink border-b-2 px-1 font-bold"
                    style={{ backgroundColor: m.color, color: m.tinta }}
                  >
                    {m.con}
                  </span>
                </p>
                <p className="mt-3 text-sm leading-relaxed opacity-85">
                  {m.detalle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
