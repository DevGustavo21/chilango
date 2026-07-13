export const CATEGORIAS = [
  "Salsas",
  "Aceites",
  "Jaleas",
  "Mostazas",
  "Chile Seco",
] as const;

export const SABORES = [
  "Jolokia",
  "Habanero Chocolate",
  "Cabro Costeño",
  "Congo",
  "Diente de Perro",
  "Pepperoncino Piccante",
  "Jalapeño",
  "Variado",
] as const;

export type Categoria = (typeof CATEGORIAS)[number];
export type Sabor = (typeof SABORES)[number];

export type Producto = {
  slug: string;
  nombre: string;
  categoria: Categoria;
  sabores: Sabor[];
  /** 0 = sin picor declarado (sets variados), 1 = suave … 5 = extremo */
  picor: number;
  scoville: string | null;
  origen: string;
  /** Descripción tal como la publica Chilango. */
  descripcion: string;
  /** Con qué se come, según la ficha de cada producto. */
  usos: string[];
  esSet: boolean;
  contiene?: string[];
  img: string;
};

/** Color de acento por sabor: mismo lenguaje cromático del resto del sitio. */
export const COLOR_SABOR: Record<Sabor, string> = {
  Jolokia: "var(--color-rojo-hondo)",
  "Habanero Chocolate": "var(--color-cacao)",
  "Cabro Costeño": "var(--color-amarillo)",
  Congo: "var(--color-naranja)",
  "Diente de Perro": "var(--color-rojo)",
  "Pepperoncino Piccante": "var(--color-naranja)",
  Jalapeño: "var(--color-verde)",
  Variado: "var(--color-hueso)",
};

export const ETIQUETA_PICOR: Record<number, string> = {
  0: "Variado",
  1: "Suave",
  2: "Templado",
  3: "Bravo",
  4: "Muy bravo",
  5: "Extremo",
};

export const productos: Producto[] = [
  // ─────────────── SALSAS ───────────────
  {
    slug: "salsa-picante-jolokia",
    nombre: "Salsa Picante Jolokia",
    categoria: "Salsas",
    sabores: ["Jolokia"],
    picor: 5,
    scoville: "1,000,000 SHU",
    origen: "Norte de la India",
    descripcion:
      "El Chilango Jolokia es una salsa elaborada con el chile Naga Bhut Jolokia, proveniente del norte de la India. El Jolokia es el segundo chile más picante del mundo alcanzando un nivel de 1,000,000 de unidades en la escala Scoville. Esta salsa complementa el sabor de las enchiladas, ceviches, mariscos y sopas.",
    usos: ["Enchiladas", "Ceviches", "Mariscos", "Sopas"],
    esSet: false,
    img: "/productos/salsa-picante-jolokia.jpg",
  },
  {
    slug: "salsa-picante-habanero-chocolate",
    nombre: "Salsa Picante Habanero Chocolate",
    categoria: "Salsas",
    sabores: ["Habanero Chocolate"],
    picor: 5,
    scoville: "500,000 SHU",
    origen: "La Amazonía",
    descripcion:
      "El Chilango Habanero Chocolate es una salsa picante elaborada con el chile de color café oscuro proveniente de la Amazonía. El Habanero Chocolate alcanza los niveles de 500,000 unidades en la escala de Scoville, haciéndolo uno de los más picantes del mundo. Esta salsa aumenta, pero no compite con el sabor de las carnes, pollo y cerdo.",
    usos: ["Carnes", "Pollo", "Cerdo"],
    esSet: false,
    img: "/productos/salsa-picante-habanero-chocolate.jpg",
  },
  {
    slug: "salsa-picante-cabro-costeno-150-ml",
    nombre: "Salsa Picante Cabro Costeño",
    categoria: "Salsas",
    sabores: ["Cabro Costeño"],
    picor: 4,
    scoville: "300,000 SHU",
    origen: "Costa Atlántica, Nicaragua",
    descripcion:
      "El Chilango Cabro Costeño, elaborado con el chile cabro amarillo nicaragüense, proviene de la costa atlántica de Nicaragua y tiene un nivel de picante de aproximadamente 300,000 unidades en la escala Scoville. Esta salsa realza el sabor de las carnes, ceviches, nacatamales, vigorón y el gallo pinto.",
    usos: ["Carnes", "Ceviches", "Nacatamales", "Vigorón", "Gallo pinto"],
    esSet: false,
    img: "/productos/salsa-picante-cabro-costeno-150-ml.jpg",
  },
  {
    slug: "salsas-picante-diente-de-perro",
    nombre: "Salsa Picante Diente de Perro",
    categoria: "Salsas",
    sabores: ["Diente de Perro"],
    picor: 3,
    scoville: "75,000 SHU",
    origen: "Nicaragua",
    descripcion:
      "El Chilango Diente de Perro es una salsa elaborada con chile Diente de Perro nicaragüense, con un sabor cítrico y penetrante, con un nivel de la escala de Scoville de 75,000 unidades. Esta salsa realza el sabor del gallo pinto, huevos, enchiladas y muchos otros platos nicaragüenses.",
    usos: ["Gallo pinto", "Huevos", "Enchiladas"],
    esSet: false,
    img: "/productos/salsas-picante-diente-de-perro.jpg",
  },
  {
    slug: "salsas-picante-congo",
    nombre: "Salsa Picante Congo",
    categoria: "Salsas",
    sabores: ["Congo"],
    picor: 3,
    scoville: "50,000 SHU",
    origen: "Nicaragua",
    descripcion:
      "El Chilango Congo Nicaragüense es una salsa elaborada con chile Congo, el de mayor uso y más popular en Nicaragua, con un sabor cítrico, ahumado y almendrado, con un nivel en la escala de Scoville de 50,000 unidades. Esta salsa realza el sabor del vigorón, gallo pinto, huevos, enchiladas, nacatamales, sopas y muchos otros platos nicaragüenses.",
    usos: ["Vigorón", "Gallo pinto", "Huevos", "Enchiladas", "Nacatamales", "Sopas"],
    esSet: false,
    img: "/productos/salsas-picante-congo.jpg",
  },
  {
    slug: "salsa-picante-pepperoncino-piccante",
    nombre: "Salsa Picante Pepperoncino Piccante",
    categoria: "Salsas",
    sabores: ["Pepperoncino Piccante"],
    picor: 2,
    scoville: null,
    origen: "Venecia, Italia",
    descripcion:
      "El Chilango Pepperoncino Piccante es una salsa elaborada con un chile encontrado en un mercado de Venecia en el norte de Italia. Esta salsa de sabor suave y color rojizo-anaranjado tiene un nivel de picante que complementa el sabor de las pastas, pollo y pescado.",
    usos: ["Pastas", "Pollo", "Pescado"],
    esSet: false,
    img: "/productos/salsa-picante-pepperoncino-piccante.jpg",
  },

  // ─────────────── ACEITES ───────────────
  {
    slug: "aceite-picante-cabro-costeno",
    nombre: "Aceite Picante Cabro Costeño",
    categoria: "Aceites",
    sabores: ["Cabro Costeño"],
    picor: 4,
    scoville: "300,000 SHU",
    origen: "Costa Atlántica, Nicaragua",
    descripcion:
      "El aceite picante Cabro Costeño Chilango es elaborado con aceite de oliva y chile Cabro Costeño amarillo. Este aceite con un sabor caribeño picante realza el sabor de las comidas y puede ser usado con pescados, pastas, carnes, frijoles y huevos.",
    usos: ["Pescados", "Pastas", "Carnes", "Frijoles", "Huevos"],
    esSet: false,
    img: "/productos/aceite-picante-cabro-costeno.jpg",
  },
  {
    slug: "aceite-picante-pepperoncino-piccante",
    nombre: "Aceite Picante Pepperoncino Piccante",
    categoria: "Aceites",
    sabores: ["Pepperoncino Piccante"],
    picor: 2,
    scoville: null,
    origen: "Venecia, Italia",
    descripcion:
      "El aceite Pepperoncino Piccante Chilango es elaborado con aceite de oliva y chile Pepperoncino Piccante encontrado en un mercado de Venecia en el norte de Italia. Este aceite de sabor suave y color rojizo anaranjado tiene un nivel de picante que complementa el sabor de las pastas, pizzas, pollos y pescados.",
    usos: ["Pastas", "Pizzas", "Pollos", "Pescados"],
    esSet: false,
    img: "/productos/aceite-picante-pepperoncino-piccante.jpg",
  },

  // ─────────────── JALEAS ───────────────
  {
    slug: "jalea-picante-jolokia",
    nombre: "Jalea Picante Jolokia",
    categoria: "Jaleas",
    sabores: ["Jolokia"],
    picor: 4,
    scoville: "1,000,000 SHU",
    origen: "Norte de la India",
    descripcion:
      "La jalea Chilango Jolokia es el resultado de la fusión de sabores y culturas; se puede utilizar en la preparación de carnes, pescado, pollo y cerdo o simplemente con galletas y quesos.",
    usos: ["Carnes", "Pescado", "Pollo", "Cerdo", "Galletas", "Quesos"],
    esSet: false,
    img: "/productos/jalea-picante-jolokia.jpg",
  },
  {
    slug: "jalea-picante-cabro-costeno",
    nombre: "Jalea Picante Cabro Costeño",
    categoria: "Jaleas",
    sabores: ["Cabro Costeño"],
    picor: 3,
    scoville: "300,000 SHU",
    origen: "Costa Atlántica, Nicaragua",
    descripcion:
      "La jalea Chilango Cabro Costeño es el realce del sabor caribeño al fusionarlo con los mariscos, pescados, pastas y como acompañamiento de comida tradicional.",
    usos: ["Mariscos", "Pescados", "Pastas", "Comida tradicional"],
    esSet: false,
    img: "/productos/jalea-picante-cabro-costeno.jpg",
  },
  {
    slug: "jalea-picante-jalapeno",
    nombre: "Jalea Picante Jalapeño",
    categoria: "Jaleas",
    sabores: ["Jalapeño"],
    picor: 1,
    scoville: null,
    origen: "México",
    descripcion:
      "La jalea Chilango Jalapeño es de suave sabor picante para todos los gustos; excelente para acompañar galletas, vegetales, quesos maduros o frescos y paté.",
    usos: ["Galletas", "Vegetales", "Quesos", "Paté"],
    esSet: false,
    img: "/productos/jalea-picante-jalapeno.jpg",
  },

  // ─────────────── MOSTAZAS ───────────────
  {
    slug: "mostaza-picante-habanero-chocolate",
    nombre: "Mostaza Picante Habanero Chocolate",
    categoria: "Mostazas",
    sabores: ["Habanero Chocolate"],
    picor: 4,
    scoville: "500,000 SHU",
    origen: "La Amazonía",
    descripcion:
      "Las mostazas picantes Chilango de finas semillas de mostaza e ingredientes variados pueden ser utilizadas para añadir sabor a ensaladas, paté y embutidos dando un peculiar sabor a todos sus platillos.",
    usos: ["Ensaladas", "Paté", "Embutidos"],
    esSet: false,
    img: "/productos/mostaza-picante-habanero-chocolate.jpg",
  },
  {
    slug: "mostaza-picante-cabro-costeno",
    nombre: "Mostaza Picante Cabro Costeño",
    categoria: "Mostazas",
    sabores: ["Cabro Costeño"],
    picor: 3,
    scoville: "300,000 SHU",
    origen: "Costa Atlántica, Nicaragua",
    descripcion:
      "Las mostazas picantes Chilango de finas semillas de mostaza e ingredientes variados pueden ser utilizadas para añadir sabor a sándwiches, chorizos y cocteles de mariscos agregando especial sabor a su comida.",
    usos: ["Sándwiches", "Chorizos", "Cocteles de mariscos"],
    esSet: false,
    img: "/productos/mostaza-picante-cabro-costeno.jpg",
  },
  {
    slug: "mostaza-picante-pepperoncino-piccante",
    nombre: "Mostaza Picante Pepperoncino Piccante",
    categoria: "Mostazas",
    sabores: ["Pepperoncino Piccante"],
    picor: 2,
    scoville: null,
    origen: "Venecia, Italia",
    descripcion:
      "Las mostazas picantes Chilango de finas semillas de mostaza e ingredientes variados pueden ser utilizadas para añadir sabor a carnes, pollos y pescados dándoles una sensación de sabor extravagante.",
    usos: ["Carnes", "Pollos", "Pescados"],
    esSet: false,
    img: "/productos/mostaza-picante-pepperoncino-piccante.jpg",
  },

  // ─────────────── CHILE SECO ───────────────
  {
    slug: "chile-seco-congo",
    nombre: "Chile Seco Congo",
    categoria: "Chile Seco",
    sabores: ["Congo"],
    picor: 3,
    scoville: "50,000 SHU",
    origen: "Nicaragua",
    descripcion:
      "El Chile seco Congo Chilango es cultivado en invernaderos y secado mediante un proceso de congelación y secado, tratamiento que permite mantener el 96% de las propiedades del Chile Congo fresco.",
    usos: ["Sopas", "Guisos", "Adobos", "Cualquier plato"],
    esSet: false,
    img: "/productos/chile-seco-congo.jpg",
  },

  // ─────────────── SETS ───────────────
  {
    slug: "salsas-picantes",
    nombre: "Set de Salsas Picantes",
    categoria: "Salsas",
    sabores: ["Habanero Chocolate", "Jolokia", "Pepperoncino Piccante"],
    picor: 0,
    scoville: null,
    origen: "India · Amazonía · Italia",
    descripcion:
      "Los productos Chilango, al igual que el Güegüense y el Macho Ratón, poseen cualidades únicas de la Nicaraguanidad – Arte, Misterio, Sabor y Picardía. Contiene Salsa Picante Habanero Chocolate, Jolokia y Pepperoncino Piccante.",
    usos: ["Regalo", "Para probar de todo"],
    esSet: true,
    contiene: [
      "Salsa Picante Habanero Chocolate",
      "Salsa Picante Jolokia",
      "Salsa Picante Pepperoncino Piccante",
    ],
    img: "/productos/salsas-picantes.jpg",
  },
  {
    slug: "salsas-picantes-nicaraguenses",
    nombre: "Set de Salsas Picantes Nicaragüenses",
    categoria: "Salsas",
    sabores: ["Diente de Perro", "Congo", "Cabro Costeño"],
    picor: 0,
    scoville: null,
    origen: "Nicaragua",
    descripcion:
      "Los productos Chilango, al igual que el Güegüense y el Macho Ratón, poseen cualidades únicas de la Nicaraguanidad – Arte, Misterio, Sabor y Picardía. Contiene Salsa Picante Diente de Perro, Congo y Cabro Costeño.",
    usos: ["Regalo", "Mesa nica completa"],
    esSet: true,
    contiene: [
      "Salsa Picante Diente de Perro",
      "Salsa Picante Congo",
      "Salsa Picante Cabro Costeño",
    ],
    img: "/productos/salsas-picantes-nicaraguenses.jpg",
  },
  {
    slug: "jaleas-picantes",
    nombre: "Set de Jaleas Picantes",
    categoria: "Jaleas",
    sabores: ["Jalapeño", "Cabro Costeño", "Jolokia"],
    picor: 0,
    scoville: null,
    origen: "México · Nicaragua · India",
    descripcion:
      "Los productos Chilango, al igual que el Güegüense y el Macho Ratón, poseen cualidades únicas de la Nicaraguanidad – Arte, Misterio, Sabor y Picardía. Contiene Jalea Picante Jalapeño, Cabro Costeño y Jolokia.",
    usos: ["Tabla de quesos", "Regalo"],
    esSet: true,
    contiene: [
      "Jalea Picante Jalapeño",
      "Jalea Picante Cabro Costeño",
      "Jalea Picante Jolokia",
    ],
    img: "/productos/jaleas-picantes.jpg",
  },
  {
    slug: "mostazas-picantes",
    nombre: "Set de Mostazas Picantes",
    categoria: "Mostazas",
    sabores: ["Habanero Chocolate", "Cabro Costeño", "Pepperoncino Piccante"],
    picor: 0,
    scoville: null,
    origen: "Amazonía · Nicaragua · Italia",
    descripcion:
      "Los productos Chilango, al igual que el Güegüense y el Macho Ratón, poseen cualidades únicas de la Nicaraguanidad – Arte, Misterio, Sabor y Picardía. Contiene Mostaza Picante Habanero Chocolate, Cabro Costeño y Pepperoncino Piccante.",
    usos: ["Embutidos", "Sándwiches", "Regalo"],
    esSet: true,
    contiene: [
      "Mostaza Picante Habanero Chocolate",
      "Mostaza Picante Cabro Costeño",
      "Mostaza Picante Pepperoncino Piccante",
    ],
    img: "/productos/mostazas-picantes.jpg",
  },
  {
    slug: "aceites-picantes",
    nombre: "Set de Aceites Picantes",
    categoria: "Aceites",
    sabores: ["Cabro Costeño", "Pepperoncino Piccante"],
    picor: 0,
    scoville: null,
    origen: "Nicaragua · Italia",
    descripcion:
      "Los productos Chilango, al igual que el Güegüense y el Macho Ratón, poseen cualidades únicas de la Nicaraguanidad – Arte, Misterio, Sabor y Picardía. Contiene los aceites picantes Cabro Costeño y Pepperoncino Piccante, ambos sobre base de aceite de oliva.",
    usos: ["Pastas", "Pizzas", "Regalo"],
    esSet: true,
    contiene: [
      "Aceite Picante Cabro Costeño",
      "Aceite Picante Pepperoncino Piccante",
    ],
    img: "/productos/aceites-picantes.jpg",
  },
];

export function getProducto(slug: string) {
  return productos.find((p) => p.slug === slug);
}

/**
 * Similares: primero misma categoría, luego mismo sabor. Nunca el producto actual.
 */
export function getSimilares(actual: Producto, limite = 4): Producto[] {
  const puntaje = (p: Producto) => {
    let n = 0;
    if (p.categoria === actual.categoria) n += 2;
    if (p.sabores.some((s) => actual.sabores.includes(s))) n += 3;
    if (p.esSet === actual.esSet) n += 1;
    return n;
  };

  return productos
    .filter((p) => p.slug !== actual.slug)
    .map((p) => ({ p, n: puntaje(p) }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, limite)
    .map((x) => x.p);
}
