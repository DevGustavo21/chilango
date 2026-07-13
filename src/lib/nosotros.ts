export const pilaresNicaraguanidad = [
  {
    titulo: "Arte",
    texto: "Cada frasco es un lote pequeño. Se cuida, no se fabrica en cadena.",
    color: "var(--color-amarillo)",
    tinta: "var(--color-ink)",
  },
  {
    titulo: "Misterio",
    texto: "La receta no se cuenta. Se prueba y se entiende sola en el paladar.",
    color: "var(--color-cacao)",
    tinta: "var(--color-hueso)",
  },
  {
    titulo: "Sabor",
    texto: "Primero se saborea, después pica. Ese es el orden en cada producto.",
    color: "var(--color-verde)",
    tinta: "var(--color-ink)",
  },
  {
    titulo: "Picardía",
    texto: "El guiño del Güegüense: nunca se toma nada tan en serio como parece.",
    color: "var(--color-rojo)",
    tinta: "var(--color-hueso)",
  },
] as const;

export const diferenciadores = [
  {
    titulo: "Sabores únicos",
    texto:
      "Diseñados para realzar cualquier platillo nicaragüense e internacional sin opacarlo. Cada línea —salsas, aceites, jaleas, mostazas y chile seco— cumple un rol distinto en la mesa.",
    acento: "var(--color-amarillo)",
  },
  {
    titulo: "Ingredientes de calidad",
    texto:
      "Solo chile de verdad, vinagre, sal, aceite de oliva y especias naturales. Cero preservantes, cero colorantes y cero saborizantes artificiales en todo el catálogo Chilango.",
    acento: "var(--color-verde)",
  },
  {
    titulo: "Uso versátil",
    texto:
      "Ideal para gallo pinto, vigorón, ceviches, carnes, mariscos, pizzas, pastas, sopas, snacks o incluso en bebidas. Una gota cambia el plato; dos gotas cuentan una historia.",
    acento: "var(--color-rojo)",
  },
] as const;

export const origenesChiles = [
  {
    region: "India",
    chiles: "Bhut Jolokia (Naga)",
    detalle: "Segundo chile más picante del mundo. Base de nuestra salsa y jalea Jolokia.",
    color: "var(--color-rojo-hondo)",
  },
  {
    region: "México · Amazonía",
    chiles: "Habanero Chocolate",
    detalle: "Chile de color café oscuro con hasta 500.000 SHU. Salsa, jalea y mostaza.",
    color: "var(--color-cacao)",
  },
  {
    region: "Italia",
    chiles: "Pepperoncino Piccante",
    detalle: "Encontrado en un mercado de Venecia. Salsa, aceite y mostaza de perfil suave.",
    color: "var(--color-amarillo)",
  },
  {
    region: "Nicaragua · Centroamérica",
    chiles: "Congo, Cabro Costeño, Diente de Perro, Jalapeño",
    detalle:
      "Chiles propios de la región. El alma pinolera del catálogo: del desayuno al mondongo.",
    color: "var(--color-verde)",
  },
] as const;

export const hitos = [
  { valor: "2013", etiqueta: "Año de fundación en Managua" },
  { valor: "5", etiqueta: "Líneas de producto picante" },
  { valor: "20", etiqueta: "Productos en el catálogo" },
  { valor: "100%", etiqueta: "Natural · sin preservantes" },
] as const;

export const lineasNosotros = [
  {
    nombre: "Salsas Picantes",
    slug: "Salsas",
    detalle: "Seis sabores con nombre propio, del Congo al Jolokia.",
  },
  {
    nombre: "Aceites Picantes",
    slug: "Aceites",
    detalle: "Sobre base de aceite de oliva. Cabro Costeño y Pepperoncino.",
  },
  {
    nombre: "Jaleas Picantes",
    slug: "Jaleas",
    detalle: "Fusión dulce-picante para carnes, quesos y mariscos.",
  },
  {
    nombre: "Mostazas Picantes",
    slug: "Mostazas",
    detalle: "Semillas finas con chiles selectos. Sándwiches, carnes y más.",
  },
  {
    nombre: "Chile Seco",
    slug: "Chile Seco",
    detalle: "Congo deshidratado conservando el 96% de sus propiedades.",
  },
] as const;
