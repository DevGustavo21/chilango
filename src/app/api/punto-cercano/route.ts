import { NextResponse } from "next/server";
import {
  buscarPuntoCercano,
  esUbicacionManagua,
  RADIO_MAX_KM,
} from "@/lib/geo";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo JSON inválido" }, { status: 400 });
  }

  const lat = Number((body as { lat?: unknown }).lat);
  const lng = Number((body as { lng?: unknown }).lng);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json(
      { error: "Se requieren lat y lng numéricos" },
      { status: 400 },
    );
  }

  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return NextResponse.json(
      { error: "Coordenadas fuera de rango" },
      { status: 400 },
    );
  }

  if (!esUbicacionManagua(lat, lng)) {
    return NextResponse.json({
      ok: false,
      codigo: "fuera_de_area",
      mensaje:
        "Tu ubicación parece estar fuera del área de Managua. Solo mostramos puntos dentro de un radio de 10 km en la capital.",
      radioKm: RADIO_MAX_KM,
    });
  }

  const punto = buscarPuntoCercano(lat, lng, RADIO_MAX_KM);

  if (!punto) {
    return NextResponse.json({
      ok: false,
      codigo: "sin_cercanos",
      mensaje: `No encontramos puntos de venta Chilango a menos de ${RADIO_MAX_KM} km de tu ubicación.`,
      radioKm: RADIO_MAX_KM,
    });
  }

  return NextResponse.json({
    ok: true,
    punto: {
      id: punto.id,
      comercio: punto.comercio,
      direccion: punto.direccion,
      zona: punto.zona,
      sector: punto.sector,
      distanciaKm: punto.distanciaKm,
    },
    radioKm: RADIO_MAX_KM,
  });
}
