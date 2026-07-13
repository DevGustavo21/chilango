"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  CATEGORIAS,
  ETIQUETA_PICOR,
  productos,
  SABORES,
  type Categoria,
  type Sabor,
} from "@/lib/catalogo";
import { TarjetaProducto } from "./TarjetaProducto";

type Tipo = "todos" | "individual" | "set";
type GrupoFiltroId = "categoria" | "sabor" | "picor" | "tipo";

const NIVELES = [1, 2, 3, 4, 5];

const GRUPOS: { id: GrupoFiltroId; label: string }[] = [
  { id: "categoria", label: "Categoría" },
  { id: "sabor", label: "Sabor" },
  { id: "picor", label: "Picor" },
  { id: "tipo", label: "Tipo" },
];

function Chip({
  activo,
  onClick,
  children,
  color,
  compacto,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
  color?: string;
  compacto?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className={`font-stamp border-2 tracking-[0.12em] uppercase transition-all duration-150 ${
        compacto
          ? "px-2 py-1 text-[0.55rem]"
          : "px-2.5 py-1.5 text-[0.58rem]"
      } ${
        activo
          ? "text-ink border-ink hard-sm"
          : "text-hueso/60 border-hueso/25 hover:border-hueso hover:text-hueso"
      }`}
      style={activo ? { backgroundColor: color ?? "var(--color-amarillo)" } : undefined}
    >
      {children}
    </button>
  );
}

function GrupoFiltroDesktop({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2.5">
      <span className="font-stamp text-amarillo block text-[0.6rem] tracking-[0.2em] uppercase">
        {titulo}
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function ToggleGrupo({
  activo,
  conFiltro,
  onClick,
  label,
  valor,
}: {
  activo: boolean;
  conFiltro: boolean;
  onClick: () => void;
  label: string;
  valor: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={activo}
      className={`flex w-full items-center justify-between gap-3 border-4 px-4 py-3.5 text-left transition-all duration-150 ${
        activo
          ? "bg-amarillo text-ink border-ink hard-sm"
          : "bg-carbon text-hueso border-hueso/20 hover:border-hueso/40"
      }`}
    >
      <span className="min-w-0 flex-1">
        <span className="font-stamp block text-[0.58rem] tracking-[0.18em] uppercase opacity-70">
          {label}
        </span>
        <span
          className={`font-display mt-0.5 block truncate text-lg uppercase ${
            conFiltro && !activo ? "text-amarillo" : ""
          }`}
        >
          {valor}
        </span>
      </span>
      <span
        aria-hidden
        className={`font-display shrink-0 text-xl leading-none transition-transform duration-200 ${
          activo ? "rotate-180" : ""
        }`}
      >
        ▾
      </span>
    </button>
  );
}

export function Catalogo() {
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [sabor, setSabor] = useState<Sabor | null>(null);
  const [picor, setPicor] = useState<number | null>(null);
  const [tipo, setTipo] = useState<Tipo>("todos");
  const [grupoAbierto, setGrupoAbierto] = useState<GrupoFiltroId | null>(null);

  const filtrados = useMemo(
    () =>
      productos.filter((p) => {
        if (categoria && p.categoria !== categoria) return false;
        if (sabor && !p.sabores.includes(sabor)) return false;
        if (picor !== null && p.picor !== picor) return false;
        if (tipo === "set" && !p.esSet) return false;
        if (tipo === "individual" && p.esSet) return false;
        return true;
      }),
    [categoria, sabor, picor, tipo],
  );

  const hayFiltros = categoria || sabor || picor !== null || tipo !== "todos";

  const grupoConFiltro = (id: GrupoFiltroId) => {
    if (id === "categoria") return categoria !== null;
    if (id === "sabor") return sabor !== null;
    if (id === "picor") return picor !== null;
    return tipo !== "todos";
  };

  const limpiar = () => {
    setCategoria(null);
    setSabor(null);
    setPicor(null);
    setTipo("todos");
    setGrupoAbierto(null);
  };

  const toggleGrupo = (id: GrupoFiltroId) => {
    setGrupoAbierto((prev) => (prev === id ? null : id));
  };

  const valorGrupo = (id: GrupoFiltroId) => {
    if (id === "categoria") return categoria ?? "Todas";
    if (id === "sabor") return sabor ?? "Todos";
    if (id === "picor") return picor !== null ? ETIQUETA_PICOR[picor] : "Cualquiera";
    if (tipo === "individual") return "Individual";
    if (tipo === "set") return "Sets de regalo";
    return "Todos";
  };

  const chipsCategoria = (
    <>
      <Chip activo={!categoria} onClick={() => setCategoria(null)} compacto>
        Todas
      </Chip>
      {CATEGORIAS.map((c) => (
        <Chip
          key={c}
          compacto
          activo={categoria === c}
          onClick={() => setCategoria(categoria === c ? null : c)}
        >
          {c}
        </Chip>
      ))}
    </>
  );

  const chipsSabor = (
    <>
      <Chip activo={!sabor} onClick={() => setSabor(null)} compacto>
        Todos
      </Chip>
      {SABORES.filter((s) => s !== "Variado").map((s) => (
        <Chip
          key={s}
          compacto
          activo={sabor === s}
          onClick={() => setSabor(sabor === s ? null : s)}
        >
          {s}
        </Chip>
      ))}
    </>
  );

  const chipsPicor = (
    <>
      <Chip activo={picor === null} onClick={() => setPicor(null)} compacto>
        Cualquiera
      </Chip>
      {NIVELES.map((n) => (
        <Chip
          key={n}
          compacto
          activo={picor === n}
          onClick={() => setPicor(picor === n ? null : n)}
          color={
            n >= 5
              ? "var(--color-rojo)"
              : n >= 4
                ? "var(--color-naranja)"
                : n >= 3
                  ? "var(--color-amarillo)"
                  : "var(--color-verde)"
          }
        >
          {"🌶".repeat(n)} {ETIQUETA_PICOR[n]}
        </Chip>
      ))}
    </>
  );

  const chipsTipo = (
    <>
      {(
        [
          ["todos", "Todos"],
          ["individual", "Individual"],
          ["set", "Sets"],
        ] as [Tipo, string][]
      ).map(([valor, etiqueta]) => (
        <Chip
          key={valor}
          compacto
          activo={tipo === valor}
          onClick={() => setTipo(valor)}
        >
          {etiqueta}
        </Chip>
      ))}
    </>
  );

  const panelMobile = (id: GrupoFiltroId) => {
    if (id === "categoria") return chipsCategoria;
    if (id === "sabor") return chipsSabor;
    if (id === "picor") return chipsPicor;
    return chipsTipo;
  };

  const filtrosDesktop = (
    <>
      <GrupoFiltroDesktop titulo="Categoría">{chipsCategoria}</GrupoFiltroDesktop>
      <GrupoFiltroDesktop titulo="Sabor">{chipsSabor}</GrupoFiltroDesktop>
      <GrupoFiltroDesktop titulo="Picor">{chipsPicor}</GrupoFiltroDesktop>
      <GrupoFiltroDesktop titulo="Tipo">{chipsTipo}</GrupoFiltroDesktop>

      <div className="border-hueso/15 flex items-center justify-between gap-3 border-t-2 pt-4">
        <p className="font-stamp text-hueso/50 text-[0.6rem] tracking-[0.15em] uppercase">
          {filtrados.length} {filtrados.length === 1 ? "producto" : "productos"}
        </p>
        {hayFiltros && (
          <button
            type="button"
            onClick={limpiar}
            className="font-stamp text-rojo hover:text-amarillo text-[0.6rem] tracking-[0.15em] uppercase transition-colors"
          >
            Limpiar ×
          </button>
        )}
      </div>
    </>
  );

  return (
    <div className="lg:grid lg:grid-cols-[minmax(240px,280px)_1fr] lg:items-start lg:gap-10 xl:grid-cols-[300px_1fr] xl:gap-12">
      {/* Mobile — acordeón desplegable */}
      <div className="mb-8 lg:hidden">
        <div className="border-ink bg-ink/40 mb-4 border-4 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-stamp text-amarillo text-[0.65rem] tracking-[0.2em] uppercase">
                Filtrar productos
              </p>
              <p className="text-hueso/55 mt-1 text-xs leading-snug">
                Tocá cada fila para desplegar las opciones
              </p>
            </div>
            <p className="font-display text-hueso shrink-0 text-2xl leading-none">
              {filtrados.length}
            </p>
          </div>
          {hayFiltros && (
            <button
              type="button"
              onClick={limpiar}
              className="font-stamp text-rojo hover:text-amarillo mt-3 text-[0.6rem] tracking-[0.15em] uppercase transition-colors"
            >
              Limpiar filtros ×
            </button>
          )}
        </div>

        <div className="space-y-2">
          {GRUPOS.map((g) => (
            <div key={g.id}>
              <ToggleGrupo
                activo={grupoAbierto === g.id}
                conFiltro={grupoConFiltro(g.id)}
                onClick={() => toggleGrupo(g.id)}
                label={g.label}
                valor={valorGrupo(g.id)}
              />

              <AnimatePresence initial={false}>
                {grupoAbierto === g.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-ink bg-carbon flex flex-wrap gap-1.5 border-4 border-t-0 px-3 py-3">
                      <p className="font-stamp text-hueso/45 mb-1 w-full text-[0.55rem] tracking-[0.12em] uppercase">
                        Elegí una opción
                      </p>
                      {panelMobile(g.id)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop — sidebar */}
      <aside className="border-hueso/15 mb-10 hidden space-y-5 border-y-4 py-6 lg:sticky lg:top-28 lg:mb-0 lg:block lg:border-y-0 lg:border-r-4 lg:py-0 lg:pr-8">
        <p className="font-stamp text-hueso/40 text-[0.6rem] tracking-[0.25em] uppercase">
          Filtrar
        </p>
        {filtrosDesktop}
      </aside>

      {/* Productos */}
      <div className="min-w-0">
        {filtrados.length === 0 ? (
          <div className="border-hueso/20 flex flex-col items-center gap-4 border-4 border-dashed py-20 text-center">
            <p className="font-display text-hueso/70 text-3xl uppercase">
              Nada con esa combinación
            </p>
            <p className="text-hueso/50 max-w-sm text-sm">
              Ese picor y ese sabor no se cruzan en nuestro catálogo. Probá
              aflojar un filtro.
            </p>
            <button
              type="button"
              onClick={limpiar}
              className="font-display bg-amarillo text-ink border-ink hard-sm mt-2 border-4 px-5 py-3 text-base tracking-widest uppercase"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtrados.map((p, i) => (
                <motion.div layout key={p.slug}>
                  <TarjetaProducto p={p} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
