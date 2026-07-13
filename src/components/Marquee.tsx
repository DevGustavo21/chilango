import type { CSSProperties } from "react";

type Props = {
  items: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
  separator?: string;
};

/**
 * Marquesina en loop. Duplica la lista y desplaza -50%, así el ciclo es exacto.
 */
export function Marquee({
  items,
  speed = 32,
  reverse = false,
  className = "",
  separator = "✦",
}: Props) {
  const secuencia = [...items, ...items];

  return (
    <div
      className={`relative flex overflow-hidden select-none ${className}`}
      style={{ "--marquee-duration": `${speed}s` } as CSSProperties}
      aria-hidden="true"
    >
      <div
        className={`flex w-max shrink-0 items-center ${
          reverse ? "animate-marquee-rev" : "animate-marquee"
        }`}
      >
        {secuencia.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display px-5 text-[clamp(1.5rem,3.2vw,2.75rem)] tracking-wide uppercase">
              {item}
            </span>
            <span className="text-[clamp(1rem,2vw,1.6rem)] opacity-70">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
