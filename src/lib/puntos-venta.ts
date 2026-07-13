export type PuntoVenta = {
  id: string;
  comercio: string;
  direccion: string;
  zona: string;
  sector: Sector;
  lat: number;
  lng: number;
};

export type Sector =
  | "todas"
  | "bolonia"
  | "las-colinas"
  | "villa-fontana"
  | "masaya"
  | "santo-domingo"
  | "aeropuerto"
  | "camino-oriente";

export const SECTORES: { id: Sector; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "bolonia", label: "Bolonia" },
  { id: "las-colinas", label: "Las Colinas" },
  { id: "villa-fontana", label: "Villa Fontana" },
  { id: "masaya", label: "Carretera a Masaya" },
  { id: "santo-domingo", label: "Santo Domingo" },
  { id: "aeropuerto", label: "Aeropuerto" },
  { id: "camino-oriente", label: "Camino de Oriente" },
];

/** Puntos de venta en Managua — fuente: chilangopeppers.com/donde-estamos */
export const puntosVenta: PuntoVenta[] = [
  {
    id: "csm-bolonia",
    comercio: "Carnes San Martín",
    direccion: "Distribuidora Bolonia, contiguo a Óptica Visión",
    zona: "Bolonia",
    sector: "bolonia",
    lat: 12.1182,
    lng: -86.2748,
  },
  {
    id: "csm-colinas",
    comercio: "Carnes San Martín",
    direccion: "Distribuidora Las Colinas, Km. 9.9 Carretera a Masaya",
    zona: "Las Colinas",
    sector: "las-colinas",
    lat: 12.1054,
    lng: -86.2346,
  },
  {
    id: "csm-galerias",
    comercio: "Carnes San Martín",
    direccion: "Tienda Galerías, Galería Santo Domingo",
    zona: "Santo Domingo",
    sector: "santo-domingo",
    lat: 12.1032,
    lng: -86.249,
  },
  {
    id: "super-portas",
    comercio: "Super Porta's",
    direccion: "Villa Fontana Norte",
    zona: "Villa Fontana",
    sector: "villa-fontana",
    lat: 12.1048,
    lng: -86.2585,
  },
  {
    id: "colectivo-shop",
    comercio: "Colectivo Shop Nicaragua",
    direccion: "Camino de Oriente, detrás de Buffalo Wings",
    zona: "Camino de Oriente",
    sector: "camino-oriente",
    lat: 12.0885,
    lng: -86.2098,
  },
  {
    id: "galaxia",
    comercio: "Galaxia",
    direccion: "Aeropuerto Internacional de Managua",
    zona: "Aeropuerto",
    sector: "aeropuerto",
    lat: 12.1409,
    lng: -86.1681,
  },
  {
    id: "bavaria-serranias",
    comercio: "Bavaria",
    direccion: "Plaza Serranías, Km. 12.5 carretera sur",
    zona: "Carretera Sur",
    sector: "masaya",
    lat: 12.0842,
    lng: -86.2648,
  },
  {
    id: "bavaria-fontana",
    comercio: "Bavaria",
    direccion:
      "Villa Fontana, de los semáforos del Club Terraza 150 m al norte",
    zona: "Villa Fontana",
    sector: "villa-fontana",
    lat: 12.1017,
    lng: -86.2619,
  },
  {
    id: "bavaria-mirador",
    comercio: "Bavaria",
    direccion: "Plaza Gourmet El Mirador, Km. 8¼ carretera a Masaya",
    zona: "Carretera a Masaya",
    sector: "masaya",
    lat: 12.1123,
    lng: -86.2275,
  },
  {
    id: "bavaria-belmonte",
    comercio: "Bavaria",
    direccion:
      "Reparto Belmonte, de donde fue el Hospital Vélez Paiz, 4½ cuadras al este",
    zona: "Belmonte",
    sector: "masaya",
    lat: 12.1214,
    lng: -86.3062,
  },
  {
    id: "don-pan",
    comercio: "Don Pan",
    direccion: "Carretera a Masaya, frente al Magfor",
    zona: "Carretera a Masaya",
    sector: "masaya",
    lat: 12.1148,
    lng: -86.2395,
  },
  {
    id: "mi-pancito-sierritas",
    comercio: "Mi Pancito",
    direccion: "Plaza Santa Mónica, Santo Domingo Las Sierritas",
    zona: "Las Sierritas",
    sector: "santo-domingo",
    lat: 12.0982,
    lng: -86.2548,
  },
  {
    id: "puerto-libre",
    comercio: "Puerto Libre Internacional",
    direccion: "Aeropuerto Internacional de Managua",
    zona: "Aeropuerto",
    sector: "aeropuerto",
    lat: 12.1415,
    lng: -86.1672,
  },
  {
    id: "mi-keso",
    comercio: "Mi Keso",
    direccion: "Km. 9 Carretera a Masaya, Plaza semáforos Vivian Pellas",
    zona: "Carretera a Masaya",
    sector: "masaya",
    lat: 12.1081,
    lng: -86.2318,
  },
  {
    id: "mi-pancito-colinas",
    comercio: "Mi Pancito",
    direccion:
      "Sucursal Las Colinas, Plaza la Reunión, segunda entrada Las Colinas",
    zona: "Las Colinas",
    sector: "las-colinas",
    lat: 12.1068,
    lng: -86.2372,
  },
];

const COLORES_COMERCIO: Record<string, string> = {
  "Carnes San Martín": "var(--color-rojo)",
  Bavaria: "var(--color-amarillo)",
  "Mi Pancito": "var(--color-naranja)",
  "Super Porta's": "var(--color-verde)",
  "Colectivo Shop Nicaragua": "var(--color-cacao)",
  Galaxia: "var(--color-rojo-hondo)",
  "Don Pan": "var(--color-papel)",
  "Puerto Libre Internacional": "var(--color-rojo-hondo)",
  "Mi Keso": "var(--color-amarillo)",
};

export function colorComercio(comercio: string) {
  return COLORES_COMERCIO[comercio] ?? "var(--color-hueso)";
}

export function enlaceMaps(punto: Pick<PuntoVenta, "comercio" | "direccion">) {
  const q = `${punto.comercio}, ${punto.direccion}, Managua, Nicaragua`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function agruparPorComercio(puntos: PuntoVenta[]) {
  const map = new Map<string, PuntoVenta[]>();
  for (const p of puntos) {
    const lista = map.get(p.comercio) ?? [];
    lista.push(p);
    map.set(p.comercio, lista);
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b, "es"));
}

export function puntoPorId(id: string) {
  return puntosVenta.find((p) => p.id === id);
}
