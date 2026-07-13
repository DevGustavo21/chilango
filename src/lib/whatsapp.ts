import type { LineaResuelta } from "@/components/carrito/CarritoContext";
import { contacto } from "./data";

export const PAGOS = ["Transferencia", "Efectivo"] as const;
export type Pago = (typeof PAGOS)[number];

export const ENTREGAS = ["Entrega a domicilio", "Retiro en punto"] as const;
export type Entrega = (typeof ENTREGAS)[number];

/** Número en formato wa.me: solo dígitos, con código de país. */
const NUMERO = contacto.telefonoHref.replace(/\D/g, "");

type Pedido = {
  items: LineaResuelta[];
  pago: Pago;
  entrega: Entrega;
  nombre?: string;
  nota?: string;
};

export function armarMensaje({ items, pago, entrega, nombre, nota }: Pedido) {
  const lineas = [
    "¡Hola Chilango! 🌶️ Quiero hacer un pedido.",
    "",
    "*MI PEDIDO*",
    ...items.map(
      ({ producto, cantidad }) =>
        `• ${cantidad} × ${producto.nombre} (${producto.categoria})`,
    ),
    "",
    `*Total de unidades:* ${items.reduce((n, i) => n + i.cantidad, 0)}`,
    `*Forma de pago:* ${pago}`,
    `*Entrega:* ${entrega}`,
  ];

  if (nombre?.trim()) lineas.push(`*Nombre:* ${nombre.trim()}`);
  if (nota?.trim()) lineas.push(`*Nota:* ${nota.trim()}`);

  lineas.push("", "Quedo pendiente de la confirmación y el total. ¡Gracias!");

  return lineas.join("\n");
}

/** Enlace directo a WhatsApp para consultas (sin pedido del carrito). */
export function enlaceWhatsappTexto(mensaje: string) {
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

export function enlaceWhatsapp(pedido: Pedido) {
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(armarMensaje(pedido))}`;
}
