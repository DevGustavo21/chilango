"use client";

import { useState } from "react";
import { useCarrito } from "@/components/carrito/CarritoContext";

type Props = {
  slug: string;
  cantidad?: number;
  tono?: "amarillo" | "verde" | "hueso";
  className?: string;
  children?: React.ReactNode;
};

const tonos = {
  amarillo: "bg-amarillo text-ink",
  verde: "bg-verde text-ink",
  hueso: "bg-hueso text-ink",
};

export function BotonAgregar({
  slug,
  cantidad = 1,
  tono = "amarillo",
  className = "",
  children = "Agregar al pedido",
}: Props) {
  const { agregar } = useCarrito();
  const [pulsado, setPulsado] = useState(false);

  return (
    <button
      onClick={() => {
        agregar(slug, cantidad);
        setPulsado(true);
        setTimeout(() => setPulsado(false), 1200);
      }}
      className={`font-display border-ink hard-sm border-4 px-5 py-3 text-base tracking-widest uppercase transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[4px] active:translate-y-[4px] ${tonos[tono]} ${className}`}
    >
      {pulsado ? "¡Agregado! ✓" : children}
    </button>
  );
}
