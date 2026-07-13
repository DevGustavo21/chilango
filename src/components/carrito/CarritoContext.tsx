"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { getProducto, type Producto } from "@/lib/catalogo";

export type Linea = { slug: string; cantidad: number };
export type LineaResuelta = { producto: Producto; cantidad: number };

type CarritoCtx = {
  lineas: Linea[];
  items: LineaResuelta[];
  totalUnidades: number;
  abierto: boolean;
  abrir: () => void;
  cerrar: () => void;
  agregar: (slug: string, cantidad?: number) => void;
  quitar: (slug: string) => void;
  cambiarCantidad: (slug: string, cantidad: number) => void;
  vaciar: () => void;
};

const Ctx = createContext<CarritoCtx | null>(null);
const LLAVE = "chilango:carrito:v1";

/** Lee el carrito guardado. En el servidor no hay localStorage: devuelve vacío. */
function leerGuardado(): Linea[] {
  if (typeof window === "undefined") return [];
  try {
    const guardado = localStorage.getItem(LLAVE);
    if (!guardado) return [];
    const parsed: unknown = JSON.parse(guardado);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l): l is Linea =>
        typeof l?.slug === "string" &&
        typeof l?.cantidad === "number" &&
        l.cantidad > 0 &&
        // descarta slugs que ya no existan en el catálogo
        Boolean(getProducto(l.slug)),
    );
  } catch {
    // localStorage corrupto o bloqueado: arrancamos con carrito vacío
    return [];
  }
}

const sinSuscripcion = () => () => {};

export function CarritoProvider({ children }: { children: React.ReactNode }) {
  const [lineas, setLineas] = useState<Linea[]>(leerGuardado);
  const [abierto, setAbierto] = useState(false);

  /**
   * El HTML del servidor siempre sale con el carrito vacío. Para no romper la
   * hidratación, el contador arranca en 0 y solo muestra el valor real una vez
   * que React ya hidrató.
   */
  const hidratado = useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );

  useEffect(() => {
    try {
      localStorage.setItem(LLAVE, JSON.stringify(lineas));
    } catch {
      // sin persistencia (modo privado): el carrito sigue vivo en memoria
    }
  }, [lineas]);

  // Bloquea el scroll del fondo mientras el drawer está abierto.
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  const agregar = useCallback((slug: string, cantidad = 1) => {
    if (!getProducto(slug)) return;
    setLineas((prev) => {
      const existe = prev.find((l) => l.slug === slug);
      if (existe) {
        return prev.map((l) =>
          l.slug === slug
            ? { ...l, cantidad: Math.min(99, l.cantidad + cantidad) }
            : l,
        );
      }
      return [...prev, { slug, cantidad }];
    });
    setAbierto(true);
  }, []);

  const quitar = useCallback((slug: string) => {
    setLineas((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const cambiarCantidad = useCallback((slug: string, cantidad: number) => {
    setLineas((prev) =>
      cantidad <= 0
        ? prev.filter((l) => l.slug !== slug)
        : prev.map((l) =>
            l.slug === slug ? { ...l, cantidad: Math.min(99, cantidad) } : l,
          ),
    );
  }, []);

  const vaciar = useCallback(() => setLineas([]), []);

  const items = useMemo(
    () =>
      lineas.flatMap((l) => {
        const producto = getProducto(l.slug);
        return producto ? [{ producto, cantidad: l.cantidad }] : [];
      }),
    [lineas],
  );

  const totalUnidades = useMemo(
    () => lineas.reduce((n, l) => n + l.cantidad, 0),
    [lineas],
  );

  const valor: CarritoCtx = {
    lineas,
    items,
    totalUnidades: hidratado ? totalUnidades : 0,
    abierto,
    abrir: () => setAbierto(true),
    cerrar: () => setAbierto(false),
    agregar,
    quitar,
    cambiarCantidad,
    vaciar,
  };

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useCarrito() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
  return ctx;
}
