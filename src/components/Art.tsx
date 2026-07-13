type ChileProps = { className?: string; fill?: string; hoja?: string };

export function Chile({
  className = "",
  fill = "var(--color-rojo)",
  hoja = "var(--color-verde)",
}: ChileProps) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true">
      <g stroke="var(--color-ink)" strokeWidth="5" strokeLinejoin="round">
        {/* Cuerpo: hombro ancho arriba, punta curvada abajo a la izquierda */}
        <path
          d="M44 30 C30 42 25 72 29 96 C31 111 29 121 23 127 C42 127 67 112 73 86 C79 61 74 41 62 30 Z"
          fill={fill}
        />
        {/* Cáliz */}
        <path
          d="M38 34 C29 21 44 12 51 21 C59 11 73 20 66 34 C58 28 46 28 38 34 Z"
          fill={hoja}
        />
        {/* Tallo */}
        <path
          d="M53 20 C53 13 52 9 50 5"
          fill="none"
          strokeLinecap="round"
          strokeWidth="6"
        />
      </g>
    </svg>
  );
}

/** Sello circular tipo estampa de imprenta. */
export function Sello({
  texto,
  className = "",
}: {
  texto: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <path
          id="sello-circulo"
          d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"
          fill="none"
        />
      </defs>
      <circle
        cx="100"
        cy="100"
        r="94"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
      />
      <circle
        cx="100"
        cy="100"
        r="56"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <text
        fill="currentColor"
        fontFamily="var(--font-stamp)"
        fontSize="15"
        fontWeight="700"
        letterSpacing="4"
      >
        <textPath href="#sello-circulo" startOffset="0%">
          {texto}
        </textPath>
      </text>
      <text
        x="100"
        y="94"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-display)"
        fontSize="26"
      >
        100%
      </text>
      <text
        x="100"
        y="118"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-display)"
        fontSize="20"
      >
        NATURAL
      </text>
    </svg>
  );
}
