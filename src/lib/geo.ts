import { puntosVenta, type PuntoVenta } from "@/lib/puntos-venta";

/** Radio máximo para considerar un punto de venta "cercano". */
export const RADIO_MAX_KM = 10;

const RADIO_TIERRA_KM = 6371;

export function distanciaKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return RADIO_TIERRA_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export type PuntoConDistancia = PuntoVenta & { distanciaKm: number };

export function buscarPuntoCercano(
  latUsuario: number,
  lngUsuario: number,
  radioKm = RADIO_MAX_KM,
): PuntoConDistancia | null {
  let mejor: PuntoConDistancia | null = null;

  for (const p of puntosVenta) {
    const d = distanciaKm(latUsuario, lngUsuario, p.lat, p.lng);
    if (d > radioKm) continue;

    const distanciaKmRedondeada = Math.round(d * 10) / 10;
    if (!mejor || distanciaKmRedondeada < mejor.distanciaKm) {
      mejor = { ...p, distanciaKm: distanciaKmRedondeada };
    }
  }

  return mejor;
}

/** Valida que las coordenadas estén en el área metropolitana de Managua. */
export function esUbicacionManagua(lat: number, lng: number) {
  return lat >= 11.95 && lat <= 12.25 && lng >= -86.38 && lng <= -86.12;
}
