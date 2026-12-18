// Plan dietético semanal personalizado para Euge — Definición de Invierno (1 persona)
// Estructura diaria (sin desayunos): Comida (13:30), Merienda (18:30), Cena (22:00)

const DIET_DATA = (() => {
  const buildMeriendaFija = (daySlug) => ({
    id: `${daySlug}-merienda`,
    type: "Merienda",
    time: "18:30",
    image: "./images/merienda-batido-tortitas.svg",
    summary: "Batido de proteína con bebida de avena y tortitas de maíz",
    dishes: [
      {
        name: "Batido de proteína con bebida de avena",
        ingredients: [
          { name: "Proteína de suero 90%", amount: "40 g" },
          { name: "Bebida de avena sin azúcares añadidos", amount: "250 g (1 vaso grande)" }
        ],
        steps: [
          "Mezclar la proteína con la bebida de avena en el shaker, agitar y tomar."
        ]
      },
      {
        name: "Tortitas de maíz comerciales",
        ingredients: [
          { name: "Tortitas de maíz", amount: "21 g (3 unidades)" }
        ],
        steps: []
      }
    ]
  });

  const buildPostreCenaFijo = () => ({
    name: "Postre de cena (Kéfir y chocolate negro)",
    ingredients: [
      { name: "Kéfir", amount: "200 g (2 unidades pequeñas)" },
      { name: "Chocolate negro (>85%)", amount: "10 g (1 onza)" }
    ],
    steps: []
  });

  const buildManzanaComida = () => ({
    name: "Manzana roja",
    ingredients: [
      { name: "Manzana roja", amount: "120 g (1 unidad pequeña)" }
    ],
    steps: []
  });

  const buildCarbonaraComida = (daySlug) => ({
    id: `${daySlug}-comida`,
    type: "Comida",
    time: "13:30",
    image: "./images/comida-espaguetis-carbonara.svg",
    summary: "Espaguetis a la carbonara de queso crema y jamón cocido, y manzana roja",
    dishes: [
      {
        name: "Espaguetis a la carbonara de queso crema y jamón cocido",
        ingredients: [
          { name: "Espagueti", amount: "65 g" },
          { name: "Queso de untar ligero", amount: "45 g" },
          { name: "Yema de huevo", amount: "20 g (1 unidad)" },
          { name: "Aceite de oliva", amount: "5 g (1 cucharadita)" },
          { name: "Jamón cocido extra", amount: "100 g" }
        ],
        steps: [
          "Cocer los espaguetis en agua con sal 10 min, escurrir y reservar.",
          "Batir la yema con el queso crema hasta lograr una salsa fina.",
          "Dorar el jamón en dados con el aceite, añadir espaguetis y salsa, remover fuera del fuego y servir."
        ]
      },
      buildManzanaComida()
    ]
  });

  const days = [
    {
      id: "lunes",
      dayIndex: 1,
      shortName: "Lun",
      name: "Lunes",
      macros: { kcal: "~1.570 kcal", protein: "100 g", carbs: "157 g", fat: "57 g" },
      meals: [
        buildCarbonaraComida("lun"),
        buildMeriendaFija("lun"),
        {
          id: "lun-cena",
          type: "Cena",
          time: "22:00",
          image: "./images/cena-lasana-espinacas.svg",
          summary: "Lasaña de espinacas y requesón comercial, kéfir y chocolate negro",
          dishes: [
            {
              name: "Lasaña de espinacas y requesón comercial",
              ingredients: [
                { name: "Lasaña de espinacas y requesón comercial", amount: "350 g (1 unidad)" }
              ],
              steps: [
                "Retirar film protector y calentar al microondas a máxima potencia 3-4 minutos sin descongelar."
              ]
            },
            buildPostreCenaFijo()
          ]
        }
      ]
    },
    {
      id: "martes",
      dayIndex: 2,
      shortName: "Mar",
      name: "Martes",
      macros: { kcal: "~1.610 kcal", protein: "162 g", carbs: "114 g", fat: "53 g" },
      meals: [
        {
          id: "mar-comida",
          type: "Comida",
          time: "13:30",
          image: "./images/comida-pavo-pimienta.svg",
          summary: "Ensalada con aguacate, boniato, pechuga de pavo en salsa de pimienta y manzana roja",
          dishes: [
            {
              name: "Ensalada de lechuga, tomate y aguacate",
              ingredients: [
                { name: "Lechuga", amount: "50 g (3 hojas grandes)" },
                { name: "Tomate crudo", amount: "90 g (1 tomate pequeño)" },
                { name: "Aguacate", amount: "35 g (1/6 pieza aprox.)" },
                { name: "Aceite de oliva", amount: "5 g (1 cucharadita)" }
              ],
              steps: [
                "Lavar y trocear lechuga y tomate, añadir aguacate loncheado y aliñar con el aceite."
              ]
            },
            {
              name: "Boniato asado/cocido",
              ingredients: [
                { name: "Boniato", amount: "120 g" }
              ],
              steps: []
            },
            {
              name: "Pechuga de pavo en salsa de pimienta",
              ingredients: [
                { name: "Pechuga de pavo fresca", amount: "200 g" },
                { name: "Pimienta negra en grano", amount: "5 g (al gusto)" },
                { name: "Leche evaporada", amount: "70 g" }
              ],
              steps: [
                "Tostar ligeramente la pimienta en sartén, verter la leche evaporada y cocer 10 min a fuego suave.",
                "Hacer el pavo a la plancha y napar con la salsa."
              ]
            },
            buildManzanaComida()
          ]
        },
        buildMeriendaFija("mar"),
        {
          id: "mar-cena",
          type: "Cena",
          time: "22:00",
          image: "./images/cena-lomo-tomate.svg",
          summary: "Lomo de cerdo a la plancha con tomate y cebolla, kéfir y chocolate negro",
          dishes: [
            {
              name: "Lomo de cerdo a la plancha con tomate y cebolla",
              ingredients: [
                { name: "Lomo de cerdo magro", amount: "250 g (4 filetes)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" },
                { name: "Cebolla o cebolleta", amount: "125 g (1 cebolleta)" },
                { name: "Tomate crudo", amount: "250 g (1 tomate grande)" }
              ],
              steps: [
                "Asar el lomo a la plancha.",
                "Cortar cebolla en juliana y tomate en dados, aliñar con el aceite y servir de guarnición."
              ]
            },
            buildPostreCenaFijo()
          ]
        }
      ]
    },
    {
      id: "miercoles",
      dayIndex: 3,
      shortName: "Mié",
      name: "Miércoles",
      macros: { kcal: "~1.645 kcal", protein: "156 g", carbs: "145 g", fat: "45 g" },
      meals: [
        {
          id: "mie-comida",
          type: "Comida",
          time: "13:30",
          image: "./images/comida-ternera-brocoli.svg",
          summary: "Salteado de guisantes y arroz basmati con brócoli y ternera, y manzana roja",
          dishes: [
            {
              name: "Salteado de guisantes y arroz basmati con brócoli y ternera",
              ingredients: [
                { name: "Carne picada de ternera magra", amount: "160 g" },
                { name: "Arroz basmati crudo", amount: "40 g" },
                { name: "Guisantes al natural enlatados", amount: "120 g" },
                { name: "Brócoli", amount: "200 g (4 floretas)" },
                { name: "Cebolla blanca", amount: "50 g (1/2 pequeña)" },
                { name: "Aceite de oliva", amount: "5 g (1 cucharadita)" },
                { name: "Hierbabuena", amount: "1 g" },
                { name: "Pimienta negra", amount: "0,5 g" }
              ],
              steps: [
                "Cocer el brócoli en agua con sal y escurrir.",
                "Cocer el arroz basmati 10 min y reposar 5 min.",
                "Rehogar la cebolla con el aceite, añadir la ternera y dorar.",
                "Incorporar brócoli, hierbabuena, arroz y guisantes; saltear todo junto."
              ]
            },
            buildManzanaComida()
          ]
        },
        buildMeriendaFija("mie"),
        {
          id: "mie-cena",
          type: "Cena",
          time: "22:00",
          image: "./images/cena-pollo-curry.svg",
          summary: "Pollo al curry con zanahorias, boniato, kéfir y chocolate negro",
          dishes: [
            {
              name: "Pollo al curry con zanahorias",
              ingredients: [
                { name: "Pechuga o solomillo de pollo", amount: "250 g (2 filetes)" },
                { name: "Zanahoria", amount: "120 g" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" },
                { name: "Curry", amount: "2 g" },
                { name: "Jengibre en polvo", amount: "2 g" }
              ],
              steps: [
                "Rehogar la zanahoria en dados con el aceite unos minutos.",
                "Añadir el pollo troceado hasta que coja color.",
                "Espolvorear curry y jengibre y cocinar a fuego suave removiendo hasta que esté hecho."
              ]
            },
            {
              name: "Boniato asado/cocido",
              ingredients: [
                { name: "Boniato", amount: "100 g" }
              ],
              steps: []
            },
            buildPostreCenaFijo()
          ]
        }
      ]
    },
    {
      id: "jueves",
      dayIndex: 4,
      shortName: "Jue",
      name: "Jueves",
      macros: { kcal: "~1.600 kcal", protein: "112 g", carbs: "156 g", fat: "56 g" },
      meals: [
        buildCarbonaraComida("jue"),
        buildMeriendaFija("jue"),
        {
          id: "jue-cena",
          type: "Cena",
          time: "22:00",
          image: "./images/cena-bocadillo-tortilla.svg",
          summary: "Bocadillo de tortilla con anchoas y tomate, kéfir y chocolate negro",
          dishes: [
            {
              name: "Bocadillo de tortilla con anchoas y tomate",
              ingredients: [
                { name: "Pan blanco", amount: "80 g (1/3 de barra aprox.)" },
                { name: "Huevo de gallina", amount: "120 g (2 unidades talla M)" },
                { name: "Aceite de oliva", amount: "5 g (1 cucharadita)" },
                { name: "Tomate crudo", amount: "90 g (1 pequeño)" },
                { name: "Anchoas en aceite bien escurridas", amount: "30 g (1 lata pequeña)" }
              ],
              steps: [
                "Cuajar la tortilla con el huevo batido en sartén con el aceite.",
                "Montar el bocadillo con tomate en rodajas, la tortilla y las anchoas por encima."
              ]
            },
            buildPostreCenaFijo()
          ]
        }
      ]
    },
    {
      id: "viernes",
      dayIndex: 5,
      shortName: "Vie",
      name: "Viernes",
      macros: { kcal: "~1.530 kcal", protein: "171 g", carbs: "127 g", fat: "36 g" },
      meals: [
        {
          id: "vie-comida",
          type: "Comida",
          time: "13:30",
          image: "./images/comida-pavo-canonigos.svg",
          summary: "Pechuga de pavo a la plancha con maíz y canónigos, arroz blanco y manzana roja",
          dishes: [
            {
              name: "Pechuga de pavo a la plancha con maíz y canónigos",
              ingredients: [
                { name: "Pechuga de pavo fresca", amount: "225 g (1 filete grande)" },
                { name: "Canónigos", amount: "100 g (1 plato grande)" },
                { name: "Maíz dulce enlatado", amount: "50 g" },
                { name: "Aceite de oliva", amount: "5 g (1 cucharadita)" }
              ],
              steps: [
                "Asar el pavo a la plancha con especias al gusto.",
                "Mezclar canónigos y maíz escurrido y aliñar con el aceite."
              ]
            },
            {
              name: "Arroz blanco para microondas",
              ingredients: [
                { name: "Arroz blanco para microondas", amount: "90 g (aprox. 3/4 de vasito)" }
              ],
              steps: []
            },
            buildManzanaComida()
          ]
        },
        buildMeriendaFija("vie"),
        {
          id: "vie-cena",
          type: "Cena",
          time: "22:00",
          image: "./images/cena-pavo-tomate.svg",
          summary: "Pechuga de pavo con tomate asado, boniato, kéfir y chocolate negro",
          dishes: [
            {
              name: "Pechuga de pavo con tomate asado",
              ingredients: [
                { name: "Pechuga de pavo fresca", amount: "250 g" },
                { name: "Tomate crudo", amount: "250 g (1 tomate grande)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" }
              ],
              steps: [
                "Asar el pavo a la plancha.",
                "Cortar el tomate en rodajas gruesas y asarlo en sartén con el aceite y especias al gusto."
              ]
            },
            {
              name: "Boniato asado/cocido",
              ingredients: [
                { name: "Boniato", amount: "100 g" }
              ],
              steps: []
            },
            buildPostreCenaFijo()
          ]
        }
      ]
    },
    {
      id: "sabado",
      dayIndex: 6,
      shortName: "Sáb",
      name: "Sábado",
      macros: { kcal: "~1.650 kcal", protein: "152 g", carbs: "158 g", fat: "41 g" },
      meals: [
        {
          id: "sab-comida",
          type: "Comida",
          time: "13:30",
          image: "./images/comida-menestra-pollo.svg",
          summary: "Menestra de verduras con boniato y pechuga de pollo a la plancha, y manzana roja",
          dishes: [
            {
              name: "Menestra de verduras con boniato y pechuga de pollo a la plancha",
              ingredients: [
                { name: "Pechuga o solomillo de pollo", amount: "220 g" },
                { name: "Judía verde", amount: "175 g" },
                { name: "Zanahoria", amount: "120 g" },
                { name: "Boniato", amount: "120 g" },
                { name: "Cebolla blanca", amount: "50 g (1/2 pequeña)" },
                { name: "Aceite de oliva", amount: "5 g (1 cucharadita)" }
              ],
              steps: [
                "Cocer las judías verdes y el boniato en dados durante 20 min y escurrir.",
                "Pochar la cebolla y la zanahoria en dados con el aceite hasta dorar y añadir sobre la menestra.",
                "Hacer el pollo a la plancha y emplatar todo junto."
              ]
            },
            buildManzanaComida()
          ]
        },
        buildMeriendaFija("sab"),
        {
          id: "sab-cena",
          type: "Cena",
          time: "22:00",
          image: "./images/cena-pizza-casera.svg",
          summary: "Pizza Fit de atún, cebolla y pimiento, kéfir y chocolate negro",
          dishes: [
            {
              name: "Pizza Fit de atún, cebolla y pimiento",
              ingredients: [
                { name: "Fajita integral", amount: "80 g (2 unidades)" },
                { name: "Tomate triturado natural", amount: "130 g" },
                { name: "Queso mozzarella para gratinar", amount: "50 g" },
                { name: "Atún al natural enlatado", amount: "110 g (2 latas pequeñas)" },
                { name: "Cebolla o cebolleta", amount: "50 g (1/3 unidad)" },
                { name: "Pimiento rojo", amount: "70 g (1 pequeño)" }
              ],
              steps: [
                "Usar las fajitas como base, extender el tomate triturado, repartir la mozzarella, cebolla en aros, pimiento en tiras y atún escurrido.",
                "Hornear a 180 °C durante 10 minutos."
              ]
            },
            buildPostreCenaFijo()
          ]
        }
      ]
    },
    {
      id: "domingo",
      dayIndex: 0,
      shortName: "Dom",
      name: "Domingo",
      macros: { kcal: "~1.670 kcal", protein: "149 g", carbs: "129 g", fat: "60 g" },
      meals: [
        {
          id: "dom-comida",
          type: "Comida",
          time: "13:30",
          image: "./images/comida-lomo-patatas.svg",
          summary: "Lomo de cerdo a la plancha con patatas asadas y manzana roja",
          dishes: [
            {
              name: "Lomo de cerdo a la plancha con patatas asadas",
              ingredients: [
                { name: "Lomo de cerdo magro", amount: "250 g (4 filetes)" },
                { name: "Patata", amount: "180 g (1 mediana-pequeña)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" }
              ],
              steps: [
                "Asar el lomo a la plancha.",
                "Pochar o asar la patata en rodajas finas con el aceite (o en freidora de aire/horno) y emplatar."
              ]
            },
            buildManzanaComida()
          ]
        },
        buildMeriendaFija("dom"),
        {
          id: "dom-cena",
          type: "Cena",
          time: "22:00",
          image: "./images/cena-hamburguesa-pollo.svg",
          summary: "Bocadillo de hamburguesa de pavo con bacon y queso, kéfir y chocolate negro",
          dishes: [
            {
              name: "Bocadillo de hamburguesa de pavo con bacon y queso",
              ingredients: [
                { name: "Pan blanco", amount: "70 g" },
                { name: "Hamburguesa de pavo", amount: "130 g (1 unidad)" },
                { name: "Queso Havarti Light", amount: "30 g" },
                { name: "Bacon", amount: "25 g (1-2 lonchas finas)" }
              ],
              steps: [
                "Dorar el bacon a la plancha y reservar.",
                "Hacer la hamburguesa de pavo a la plancha.",
                "Montar el bocadillo con la hamburguesa, el queso y el bacon."
              ]
            },
            buildPostreCenaFijo()
          ]
        }
      ]
    }
  ];

  // --- Agregador automático de la Lista de la Compra (7 días) ---
  const SHOPPING_CATEGORY_DEFS = [
    { id: "proteinas", name: "Carnes y pescados", color: "rose" },
    { id: "verduras", name: "Verduras y hortalizas", color: "emerald" },
    { id: "frutas", name: "Frutas", color: "amber" },
    { id: "lacteos", name: "Lácteos y huevos", color: "cyan" },
    { id: "cereales", name: "Cereales y tubérculos", color: "indigo" },
    { id: "despensa", name: "Otros", color: "violet" }
  ];

  const CATEGORY_BY_INGREDIENT = {
    // Carnes y pescados
    "pechuga de pavo fresca": "proteinas",
    "lomo de cerdo magro": "proteinas",
    "pechuga o solomillo de pollo": "proteinas",
    "jamon cocido extra": "proteinas",
    "carne picada de ternera magra": "proteinas",
    "hamburguesa de pavo": "proteinas",
    "atun al natural enlatado": "proteinas",
    "anchoas en aceite bien escurridas": "proteinas",
    "bacon": "proteinas",

    // Verduras y hortalizas
    "tomate crudo": "verduras",
    "zanahoria": "verduras",
    "brocoli": "verduras",
    "cebolla o cebolleta": "verduras",
    "judia verde": "verduras",
    "tomate triturado natural": "verduras",
    "guisantes al natural enlatados": "verduras",
    "cebolla blanca": "verduras",
    "canonigos": "verduras",
    "pimiento rojo": "verduras",
    "lechuga": "verduras",
    "maiz dulce enlatado": "verduras",

    // Frutas
    "manzana roja": "frutas",
    "aguacate": "frutas",

    // Lácteos y huevos
    "kefir": "lacteos",
    "huevo de gallina": "lacteos",
    "queso de untar ligero": "lacteos",
    "leche evaporada": "lacteos",
    "queso mozzarella para gratinar": "lacteos",
    "yema de huevo": "lacteos",
    "queso havarti light": "lacteos",

    // Cereales y tubérculos
    "boniato": "cereales",
    "patata": "cereales",
    "pan blanco": "cereales",
    "tortitas de maiz": "cereales",
    "espagueti": "cereales",
    "arroz blanco para microondas": "cereales",
    "fajita integral": "cereales",
    "arroz basmati crudo": "cereales",

    // Otros
    "bebida de avena sin azucares anadidos": "despensa",
    "lasana de espinacas y requeson comercial": "despensa",
    "proteina de suero 90%": "despensa",
    "chocolate negro (>85%)": "despensa",
    "aceite de oliva": "despensa",
    "pimienta negra en grano": "despensa",
    "curry": "despensa",
    "jengibre en polvo": "despensa",
    "hierbabuena": "despensa",
    "pimienta negra": "despensa"
  };

  function normKey(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function slugId(str) {
    return normKey(str)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function inferCategory(name) {
    const key = normKey(name);
    if (CATEGORY_BY_INGREDIENT[key]) return CATEGORY_BY_INGREDIENT[key];

    if (/(pollo|pavo|cerdo|ternera|buey|jamon|bacon|atun|anchoa|merluza|salmon|gamba|carne|pescado|hamburguesa)/.test(key)) {
      return "proteinas";
    }
    if (/(tomate|cebolla|lechuga|brocoli|zanahoria|judia|pimiento|guisante|canonigo|espinaca|calabacin|pepino|ajo|maiz)/.test(key)) {
      return "verduras";
    }
    if (/(manzana|platano|aguacate|pina|naranja|pera|fresa|fruta|limon)/.test(key)) {
      return "frutas";
    }
    if (/(kefir|queso|leche|yogur|huevo|yema|requeson)/.test(key)) {
      return "lacteos";
    }
    if (/(boniato|patata|pan|arroz|espagueti|macarron|pasta|tortita|fajita|avena|harina|cereal)/.test(key)) {
      return "cereales";
    }
    return "despensa";
  }

  function parseIngredientAmount(amountStr) {
    const raw = String(amountStr || "").trim();
    const parenMatch = raw.match(/\(([^)]+)\)/);
    const noteRaw = parenMatch ? parenMatch[1].trim() : "";
    const mainPart = raw.replace(/\([^)]*\)/g, "").trim();

    const numMatch = mainPart.match(/^([\d.,]+)\s*([a-zA-ZáéíóúñÁÉÍÓÚÑ]+)?/);
    let value = 0;
    let unit = "";
    if (numMatch) {
      const normalizedNum = numMatch[1].replace(/\./g, (m, offset, str) => {
        // Treat dot as decimal only when followed by 1-2 digits at the end (e.g., 0.5)
        return /\.\d{1,2}$/.test(str) ? "." : "";
      }).replace(",", ".");
      value = parseFloat(normalizedNum) || 0;
      unit = (numMatch[2] || "").toLowerCase();
      if (unit === "kg") {
        value *= 1000;
        unit = "g";
      } else if (unit === "l") {
        value *= 1000;
        unit = "ml";
      }
    }

    // Check if the parenthetical measure is a clean integer countable unit (e.g. "1 unidad pequeña", "3 unidades", "1 onza")
    let count = 0;
    let countLabel = "";
    if (noteRaw) {
      const countMatch = noteRaw.match(/^(\d+)\s+(.+)$/);
      if (countMatch && !/aprox|\//i.test(noteRaw)) {
        const label = countMatch[2].trim();
        if (/^(unidad|unidades|onza|onzas|filete|filetes|vaso|vasos|lata|latas|hoja|hojas|floreta|floretas|plato|platos)/i.test(label) && !/cucharada|cucharadita/i.test(label)) {
          count = parseInt(countMatch[1], 10);
          countLabel = label;
        }
      }
    }

    return { raw, value, unit, noteRaw, count, countLabel };
  }

  function pluralizeSpanishLabel(label, totalCount) {
    const base = label
      .replace(/^unidades\b/i, "unidad")
      .replace(/^onzas\b/i, "onza")
      .replace(/^filetes\b/i, "filete")
      .replace(/^vasos grandes\b/i, "vaso grande")
      .replace(/^unidades pequeñas\b/i, "unidad pequeña")
      .replace(/^latas pequeñas\b/i, "lata pequeña");

    if (totalCount === 1) return base;

    if (/^unidad pequeña$/i.test(base)) return "unidades pequeñas";
    if (/^unidad talla /i.test(base)) return base.replace(/^unidad/i, "unidades");
    if (/^unidad$/i.test(base)) return "unidades";
    if (/^onza$/i.test(base)) return "onzas";
    if (/^filete$/i.test(base)) return "filetes";
    if (/^vaso grande$/i.test(base)) return "vasos grandes";
    if (/^lata pequeña$/i.test(base)) return "latas pequeñas";
    return label;
  }

  function formatNumberEs(num) {
    const rounded = Math.round(num * 100) / 100;
    return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(rounded);
  }

  function buildShoppingCategories(targetDays) {
    const buckets = new Map();
    SHOPPING_CATEGORY_DEFS.forEach((cat) => buckets.set(cat.id, []));

    const agg = new Map();

    (targetDays || []).forEach((day) => {
      (day.meals || []).forEach((meal) => {
        (meal.dishes || []).forEach((dish) => {
          (dish.ingredients || []).forEach((ing) => {
            const key = normKey(ing.name);
            if (!key) return;

            const parsed = parseIngredientAmount(ing.amount);
            if (parsed.value === 0 && parsed.unit) return;
            if (!agg.has(key)) {
              agg.set(key, {
                id: `shop-${slugId(key)}`,
                name: ing.name.trim(),
                categoryId: inferCategory(ing.name),
                occurrences: 0,
                totalsByUnit: new Map(),
                rawFallbacks: [],
                countableItems: [],
                singleNote: ""
              });
            }

            const entry = agg.get(key);
            entry.occurrences += 1;

            if (parsed.value > 0 && parsed.unit) {
              const prev = entry.totalsByUnit.get(parsed.unit) || 0;
              entry.totalsByUnit.set(parsed.unit, prev + parsed.value);
            } else if (parsed.raw) {
              entry.rawFallbacks.push(parsed.raw);
            }

            if (parsed.count > 0 && parsed.countLabel) {
              entry.countableItems.push({ count: parsed.count, label: parsed.countLabel });
            }
            if (entry.occurrences === 1 && parsed.noteRaw) {
              entry.singleNote = parsed.noteRaw;
            } else if (entry.occurrences > 1) {
              entry.singleNote = "";
            }
          });
        });
      });
    });

    agg.forEach((entry) => {
      const unitParts = [];
      entry.totalsByUnit.forEach((total, unit) => {
        unitParts.push(`${formatNumberEs(total)} ${unit}`);
      });

      let amountStr = unitParts.join(" + ");
      if (!amountStr && entry.rawFallbacks.length > 0) {
        amountStr = entry.rawFallbacks.join(" + ");
      }

      if (entry.occurrences === 1 && entry.singleNote) {
        amountStr = `${amountStr} (${entry.singleNote})`;
      } else if (entry.countableItems.length === entry.occurrences && entry.countableItems.length > 0) {
        const firstNormLabel = normKey(pluralizeSpanishLabel(entry.countableItems[0].label, 1));
        const allSameLabel = entry.countableItems.every(
          (c) => normKey(pluralizeSpanishLabel(c.label, 1)) === firstNormLabel
        );
        if (allSameLabel) {
          const totalCount = entry.countableItems.reduce((acc, c) => acc + c.count, 0);
          const pluralLabel = pluralizeSpanishLabel(entry.countableItems[0].label, totalCount);
          amountStr = `${amountStr} (${formatNumberEs(totalCount)} ${pluralLabel})`;
        }
      }

      const sortWeight = entry.totalsByUnit.get("g") || entry.totalsByUnit.get("ml") || 0;
      const list = buckets.get(entry.categoryId) || buckets.get("despensa");
      list.push({
        id: entry.id,
        name: entry.name,
        amount: amountStr,
        _sortWeight: sortWeight
      });
    });

    return SHOPPING_CATEGORY_DEFS.map((cat) => {
      const items = (buckets.get(cat.id) || [])
        .sort((a, b) => b._sortWeight - a._sortWeight || a.name.localeCompare(b.name, "es"))
        .map(({ _sortWeight, ...rest }) => rest);

      return {
        ...cat,
        items
      };
    }).filter((cat) => cat.items.length > 0);
  }

  return {
    userName: "Euge",
    appTitle: "Dieta de Euge",
    planName: "Definición Invierno",
    days,
    buildShoppingCategories,
    shoppingCategories: buildShoppingCategories(days)
  };
})();
