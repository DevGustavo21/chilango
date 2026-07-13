import { ETIQUETA_PICOR } from "@/lib/catalogo";

type Props = {
  nivel: number;
  tinta?: string;
  conEtiqueta?: boolean;
  className?: string;
};

export function PicorMeter({
  nivel,
  tinta = "var(--color-hueso)",
  conEtiqueta = true,
  className = "",
}: Props) {
  // Los sets no declaran un picor único: mostramos la etiqueta sin barras.
  if (nivel === 0) {
    return (
      <span
        className={`font-stamp text-[0.6rem] tracking-[0.18em] uppercase opacity-70 ${className}`}
        style={{ color: tinta }}
      >
        Picor variado
      </span>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex gap-1" role="img" aria-label={`Picor ${nivel} de 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="h-3 w-4 border-2"
            style={{
              borderColor: tinta,
              backgroundColor: i < nivel ? tinta : "transparent",
              opacity: i < nivel ? 1 : 0.4,
            }}
          />
        ))}
      </div>
      {conEtiqueta && (
        <span
          className="font-stamp text-[0.6rem] tracking-[0.18em] uppercase opacity-70"
          style={{ color: tinta }}
        >
          {ETIQUETA_PICOR[nivel]}
        </span>
      )}
    </div>
  );
}
