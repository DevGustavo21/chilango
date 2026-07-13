import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  tono?: "amarillo" | "rojo" | "hueso" | "verde";
  className?: string;
};

const tonos = {
  amarillo: "bg-amarillo text-ink shadow-[6px_6px_0_0_var(--color-ink)]",
  rojo: "bg-rojo text-hueso shadow-[6px_6px_0_0_var(--color-ink)]",
  hueso: "bg-hueso text-ink shadow-[6px_6px_0_0_var(--color-rojo)]",
  verde: "bg-verde text-ink shadow-[6px_6px_0_0_var(--color-ink)]",
};

/** Botón "estampado": se hunde al presionar, como un sello sobre el papel. */
export function Boton({ href, children, tono = "amarillo", className = "" }: Props) {
  return (
    <a
      href={href}
      className={`font-display border-ink inline-flex items-center gap-3 border-4 px-7 py-4 text-lg tracking-widest uppercase transition-all duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_0_var(--color-ink)] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none sm:text-xl ${tonos[tono]} ${className}`}
    >
      {children}
    </a>
  );
}
