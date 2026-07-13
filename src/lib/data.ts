export const lineas = [
  "Salsas Picantes",
  "Aceites Picantes",
  "Jaleas Picantes",
  "Mostazas Picantes",
  "Chile Seco",
];

export type Maridaje = {
  numero: string;
  plato: string;
  con: string;
  detalle: string;
  color: string;
  tinta: string;
};

export const maridajes: Maridaje[] = [
  {
    numero: "01",
    plato: "Gallo Pinto",
    con: "Congo",
    detalle:
      "El desayuno nica no se toca… salvo por unas gotas. El Congo le levanta el arroz y el frijol sin taparle el sabor.",
    color: "var(--color-naranja)",
    tinta: "var(--color-ink)",
  },
  {
    numero: "02",
    plato: "Mariscos y Ceviche",
    con: "Cabro Costeño",
    detalle:
      "Limón, camarón y Caribe. El Cabro entra donde el ceviche ya está frío y lo prende de nuevo.",
    color: "var(--color-verde)",
    tinta: "var(--color-ink)",
  },
  {
    numero: "03",
    plato: "Quesillo",
    con: "Habanero Chocolate",
    detalle:
      "Crema, cebolla encurtida y una cucharadita de jalea. Suena raro. Se vuelve costumbre.",
    color: "var(--color-cacao)",
    tinta: "var(--color-hueso)",
  },
  {
    numero: "04",
    plato: "Tacos y Carne Asada",
    con: "Jolokia",
    detalle:
      "Para el que se cree valiente. Una gota por taco. La segunda gota ya no la decidís vos.",
    color: "var(--color-rojo-hondo)",
    tinta: "var(--color-amarillo)",
  },
  {
    numero: "05",
    plato: "Pizza y Pastas",
    con: "Pepperoncino Piccante",
    detalle:
      "Un chorrito del aceite sobre la masa caliente. Calabria y Managua, socias por un rato.",
    color: "var(--color-amarillo)",
    tinta: "var(--color-ink)",
  },
  {
    numero: "06",
    plato: "Sopa de Mondongo",
    con: "Diente de Perro",
    detalle:
      "Chile seco molido encima, como se hace de toda la vida. Domingo, cuchara honda y sudor honesto.",
    color: "var(--color-rojo)",
    tinta: "var(--color-hueso)",
  },
];

export type Pregunta = { p: string; r: string };

export const faqs: Pregunta[] = [
  {
    p: "¿Qué tan picante es realmente?",
    r: "Depende de con quién bailés. Va desde la Jalea de Jalapeño y el Pepperoncino Piccante (suaves, aromáticos, para todo público) hasta el Habanero Chocolate (500,000 SHU) y el Jolokia, que llega a 1,000,000 de unidades en la escala Scoville. Si es tu primera vez, empezá con el Congo (50,000 SHU): es el punto medio perfecto entre sabor y picardía.",
  },
  {
    p: "¿Qué lleva adentro?",
    r: "Chile, vinagre, sal, especias y nada más. Cero preservantes, cero colorantes, cero saborizantes artificiales, cero espesantes raros. Si no lo podés pronunciar, no va en el frasco. Por eso también recomendamos refrigerar después de abrir.",
  },
  {
    p: "¿De dónde vienen los chiles?",
    r: "De donde estén los mejores. Trabajamos con chiles del norte de la India (Naga Bhut Jolokia), la Amazonía (Habanero Chocolate), un mercado de Venecia en el norte de Italia (Pepperoncino Piccante) y, sobre todo, de Nicaragua: Congo, Cabro Costeño de la costa atlántica y Diente de Perro. Todo se produce y se envasa en Managua.",
  },
  {
    p: "¿Solo hacen salsas?",
    r: "No. Tenemos cinco líneas: Salsas Picantes, Aceites Picantes, Jaleas Picantes, Mostazas Picantes y Chile Seco. Cada una le hace algo distinto a tu comida, y todas comparten el mismo apellido.",
  },
  {
    p: "¿Dónde los compro?",
    r: "Estamos en tiendas y mercados seleccionados de Managua y varios puntos del país. Consultá la lista completa en nuestra página de puntos de venta, escribinos por Instagram (@chilangonica) o al +505 8191-2204 y te decimos dónde te queda más cerca, o te lo mandamos.",
  },
  {
    p: "¿Venden al por mayor o a restaurantes?",
    r: "Sí. Trabajamos con restaurantes, hoteles, tiendas y distribuidores dentro y fuera de Nicaragua. Escribinos a info@chilangopeppers.com con el volumen que necesitás y armamos la propuesta.",
  },
];

export const contacto = {
  telefono: "+505 8191-2204",
  telefonoHref: "+50581912204",
  email: "info@chilangopeppers.com",
  ciudad: "Managua, Nicaragua",
  instagram: "https://instagram.com/chilangonica",
  instagramHandle: "@chilangonica",
  tiktok: "https://tiktok.com/@chilango_nica",
  tiktokHandle: "@chilango_nica",
  facebook: "https://facebook.com/chilangonica",
  facebookHandle: "/chilangonica",
};
