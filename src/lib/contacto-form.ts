import { contacto } from "./data";

export const ASUNTOS_CONTACTO = [
  { id: "general", label: "Información general" },
  { id: "donde", label: "Dónde obtener el producto" },
  { id: "mayor", label: "Compras por mayor" },
] as const;

export type AsuntoContacto = (typeof ASUNTOS_CONTACTO)[number]["id"];

export function armarMailtoContacto({
  nombre,
  email,
  asunto,
  mensaje,
}: {
  nombre: string;
  email: string;
  asunto: AsuntoContacto;
  mensaje: string;
}) {
  const etiqueta =
    ASUNTOS_CONTACTO.find((a) => a.id === asunto)?.label ?? "Consulta";
  const subject = `[Chilango] ${etiqueta} — ${nombre.trim()}`;
  const body = [
    `Nombre: ${nombre.trim()}`,
    `Correo: ${email.trim()}`,
    `Asunto: ${etiqueta}`,
    "",
    mensaje.trim(),
    "",
    "—",
    "Enviado desde chilangopeppers.com/contacto",
  ].join("\n");

  return `mailto:${contacto.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const canalesContacto = [
  {
    id: "ubicacion",
    titulo: "Ubicación",
    valor: contacto.ciudad,
    href: "https://www.google.com/maps/search/?api=1&query=Managua%2C%20Nicaragua",
    externo: true,
  },
  {
    id: "email",
    titulo: "Correo",
    valor: contacto.email,
    href: `mailto:${contacto.email}`,
    externo: false,
  },
  {
    id: "telefono",
    titulo: "Teléfono",
    valor: contacto.telefono,
    href: `tel:${contacto.telefonoHref}`,
    externo: false,
  },
] as const;
