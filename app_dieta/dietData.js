// Plan dietético semanal personalizado para Euge
// Incluye las sustituciones obligatorias:
// 1. Bebida de nueces (300 ml por toma, 1.800 ml semanales)
// 2. 1 manzana en todas las cenas (7 unidades semanales)

const DIET_DATA = {
  userName: "Euge",
  appTitle: "Dieta de Euge",

  days: [
    {
      id: "lunes",
      dayIndex: 1,
      shortName: "Lun",
      name: "Lunes",
      meals: [
        {
          id: "lun-desayuno",
          type: "Desayuno",
          time: "10:30 - 11:00",
          image: "./images/desayuno-tostada-atun.svg",
          summary: "Bebida de nueces y tostada con atún y queso de untar",
          dishes: [
            {
              name: "Bebida de nueces y tostada de pan de barra con atún y queso de untar",
              ingredients: [
                { name: "Pan blanco", amount: "100 g" },
                { name: "Atún enlatado en agua", amount: "80 g (1 lata grande ovalada)" },
                { name: "Queso de untar ligero", amount: "45 g" },
                { name: "Bebida de nueces", amount: "300 ml (1 taza)" }
              ],
              steps: [
                "Untar el queso en la tostada de pan y añadir el atún escurrido y desmenuzado.",
                "Acompañar con la bebida de nueces fría o caliente al gusto."
              ]
            }
          ]
        },
        {
          id: "lun-comida",
          type: "Comida",
          time: "14:30",
          image: "./images/comida-tortilla-espinacas.svg",
          summary: "Arroz basmati, tortilla de espinacas y mozzarella, yogur proteico",
          dishes: [
            {
              name: "Arroz basmati",
              ingredients: [
                { name: "Arroz basmati crudo", amount: "50 g (2 cucharadas soperas)" }
              ],
              steps: [
                "Cocer el arroz basmati en agua hirviendo según el tiempo del paquete y escurrir."
              ]
            },
            {
              name: "Tortilla de espinacas y mozzarella",
              ingredients: [
                { name: "Huevo de gallina", amount: "120 g (2 unidades talla M)" },
                { name: "Espinaca", amount: "100 g (1 plato pequeño)" },
                { name: "Queso mozzarella para gratinar", amount: "45 g (1/4 de paquete de 200 g)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" }
              ],
              steps: [
                "Escaldar brevemente en abundante agua hirviendo las espinacas picadas. Sacar, escurrir y reservar.",
                "Batir los huevos y agregar las espinacas. Volcar la mezcla en una sartén caliente ligeramente engrasada.",
                "Cuando empiece a cuajar la base, repartir el queso mozzarella y doblar la tortilla dejando el queso dentro. Dar la vuelta y cocinar un minuto más para que se derrita."
              ]
            },
            {
              name: "Yogur proteico",
              ingredients: [
                { name: "Yogur proteico", amount: "120 g (1 unidad)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "lun-merienda",
          type: "Merienda",
          time: "17:00",
          image: "./images/merienda-yogur-pina.svg",
          summary: "Yogur líquido desnatado con almendras y piña",
          dishes: [
            {
              name: "Yogur líquido desnatado con almendras y piña",
              ingredients: [
                { name: "Yogur líquido desnatado", amount: "300 ml (1 taza)" },
                { name: "Almendra sin cáscara", amount: "15 g (10 almendras)" },
                { name: "Piña natural", amount: "200 g (2 rodajas finas)" }
              ],
              steps: [
                "Mezclar en un bol o vaso el yogur líquido con la piña troceada y las almendras.",
                "También puedes tomar cada ingrediente por separado."
              ]
            }
          ]
        },
        {
          id: "lun-cena",
          type: "Cena",
          time: "21:30",
          image: "./images/cena-merluza-ensalada.svg",
          summary: "Ensalada de espinacas y queso feta, filete de merluza y 1 manzana",
          dishes: [
            {
              name: "Ensalada de espinacas y queso feta",
              ingredients: [
                { name: "Espinaca", amount: "100 g (1 plato pequeño)" },
                { name: "Queso feta", amount: "40 g (1 y 1/2 lonchas)" },
                { name: "Aceite de oliva", amount: "10 g (1 cucharada sopera)" },
                { name: "Limón", amount: "30 g (2 rodajas)" }
              ],
              steps: [
                "Lavar y picar finamente las espinacas.",
                "Cortar el queso feta en dados.",
                "Emplatar las espinacas en la base, añadir el queso feta y aliñar con aceite de oliva y zumo de limón."
              ]
            },
            {
              name: "Filete de merluza",
              ingredients: [
                { name: "Filete de merluza", amount: "280 g (2 filetes)" }
              ],
              steps: [
                "Cocinar los filetes de merluza a la plancha, al horno o al vapor al gusto."
              ]
            },
            {
              name: "Fruta de postre",
              ingredients: [
                { name: "Manzana", amount: "1 unidad" }
              ],
              steps: []
            }
          ]
        }
      ]
    },
    {
      id: "martes",
      dayIndex: 2,
      shortName: "Mar",
      name: "Martes",
      meals: [
        {
          id: "mar-desayuno",
          type: "Desayuno",
          time: "10:30 - 11:00",
          image: "./images/desayuno-avena-platano.svg",
          summary: "Leche desnatada con avena y 1 plátano",
          dishes: [
            {
              name: "Leche desnatada con avena",
              ingredients: [
                { name: "Leche desnatada UHT", amount: "300 ml (1 taza)" },
                { name: "Avena", amount: "45 g (3 cucharadas soperas)" }
              ],
              steps: [
                "Mezclar la avena con la leche desnatada fría o templada al gusto."
              ]
            },
            {
              name: "Plátano",
              ingredients: [
                { name: "Plátano / banano", amount: "170 g (1 unidad mediana)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "mar-comida",
          type: "Comida",
          time: "14:30",
          image: "./images/comida-macarrones-atun.svg",
          summary: "Macarrones con boloñesa de atún y yogur proteico",
          dishes: [
            {
              name: "Macarrones con boloñesa de atún",
              ingredients: [
                { name: "Macarrones", amount: "80 g (2 vasos pequeños de 100 ml)" },
                { name: "Atún al natural en conserva", amount: "85 g (1 lata grande ovalada)" },
                { name: "Cebolla o cebolleta", amount: "90 g (1/2 cebolleta)" },
                { name: "Tomate triturado natural", amount: "75 g" },
                { name: "Aceite de oliva", amount: "10 g (1 cucharada sopera)" }
              ],
              steps: [
                "Cocer los macarrones en abundante agua con sal durante 12 minutos. Escurrir y reservar.",
                "Pochar la cebolla finamente picada; cuando empiece a dorar añadir el tomate triturado y rehogar hasta que evapore el agua.",
                "Incorporar al sofrito el atún escurrido y desmenuzado y cocinar durante 10 minutos.",
                "Mezclar los macarrones con la salsa de tomate y atún. Aderezar con especias o hierbas aromáticas al gusto."
              ]
            },
            {
              name: "Yogur proteico",
              ingredients: [
                { name: "Yogur proteico", amount: "120 g (1 unidad)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "mar-merienda",
          type: "Merienda",
          time: "17:00",
          image: "./images/merienda-tostada-aguacate.svg",
          summary: "Bebida de nueces y tostada de pan con tomate y aguacate",
          dishes: [
            {
              name: "Bebida de nueces y tostada de pan de barra con tomate y aguacate",
              ingredients: [
                { name: "Pan blanco", amount: "100 g" },
                { name: "Tomate crudo", amount: "65 g (4 rodajas)" },
                { name: "Aguacate / palta", amount: "75 g (9 lonchas finas)" },
                { name: "Bebida de nueces", amount: "300 ml (1 taza)" }
              ],
              steps: [
                "Tostar en la plancha caliente el pan y colocar encima el tomate y el aguacate loncheados.",
                "Servir la bebida de nueces al gusto, fría o caliente."
              ]
            }
          ]
        },
        {
          id: "mar-cena",
          type: "Cena",
          time: "21:30",
          image: "./images/cena-brocheta-solomillo.svg",
          summary: "Brocheta de solomillo de buey, champiñón y calabacín con arroz basmati y 1 manzana",
          dishes: [
            {
              name: "Brocheta de solomillo de buey, champiñón y calabacín con arroz basmati",
              ingredients: [
                { name: "Solomillo de buey", amount: "120 g (1 filete)" },
                { name: "Arroz basmati crudo", amount: "60 g" },
                { name: "Calabacín / zucchini", amount: "150 g (1/2 calabacín mediano)" },
                { name: "Champiñón o seta", amount: "100 g (5 unidades medianas)" },
                { name: "Aceite de oliva", amount: "15 g" },
                { name: "Limón", amount: "15 g (1 rodaja)" },
                { name: "Ajo", amount: "5 g (1 diente)" },
                { name: "Orégano", amount: "2 g (al gusto)" },
                { name: "Pimienta negra", amount: "1 g (al gusto)" }
              ],
              steps: [
                "Preparar un adobo mezclando el aceite, el zumo de limón, el orégano, el ajo bien picado y la pimienta. Batir para que emulsione.",
                "Trocear el solomillo de buey en trozos gruesos, colocar en un cuenco y regar con el adobo. Dejar marinar mínimo media hora en el frigorífico.",
                "Cocer el arroz basmati en un cazo con el doble de agua durante 10 minutos. Dejar reposar otros 5 minutos con el fuego apagado.",
                "Limpiar los champiñones y trocear en cuartos. Cortar el calabacín en trozos de tamaño similar.",
                "Escurrir la carne e insertarla en las brochetas alternando con calabacín y champiñón.",
                "Asar la brocheta en una plancha caliente girándola para cocinarla por todos los lados.",
                "Emplatar la brocheta con el arroz basmati al lado."
              ]
            },
            {
              name: "Fruta de postre",
              ingredients: [
                { name: "Manzana", amount: "1 unidad" }
              ],
              steps: []
            }
          ]
        }
      ]
    },
    {
      id: "miercoles",
      dayIndex: 3,
      shortName: "Mié",
      name: "Miércoles",
      meals: [
        {
          id: "mie-desayuno",
          type: "Desayuno",
          time: "10:30 - 11:00",
          image: "./images/desayuno-tostada-atun.svg",
          summary: "Bebida de nueces y tostada con atún y queso de untar",
          dishes: [
            {
              name: "Bebida de nueces y tostada de pan de barra con atún y queso de untar",
              ingredients: [
                { name: "Pan blanco", amount: "100 g" },
                { name: "Atún enlatado en agua", amount: "80 g (1 lata grande ovalada)" },
                { name: "Queso de untar ligero", amount: "45 g" },
                { name: "Bebida de nueces", amount: "300 ml (1 taza)" }
              ],
              steps: [
                "Untar el queso en la tostada de pan y añadir el atún escurrido y desmenuzado.",
                "Acompañar con la bebida de nueces fría o caliente al gusto."
              ]
            }
          ]
        },
        {
          id: "mie-comida",
          type: "Comida",
          time: "14:30",
          image: "./images/comida-pollo-carbonara.svg",
          summary: "Arroz basmati, pollo cremoso a la carbonara y yogur proteico",
          dishes: [
            {
              name: "Arroz basmati",
              ingredients: [
                { name: "Arroz basmati crudo", amount: "50 g (2 cucharadas soperas)" }
              ],
              steps: [
                "Cocer el arroz basmati en agua hirviendo según el tiempo del paquete y escurrir."
              ]
            },
            {
              name: "Pollo cremoso a la carbonara",
              ingredients: [
                { name: "Pollo (pechuga / solomillo)", amount: "160 g" },
                { name: "Huevo de gallina", amount: "60 g (1 unidad talla M)" },
                { name: "Jamón serrano", amount: "30 g (3 lonchas)" },
                { name: "Queso fresco batido desnatado", amount: "80 g (3 cucharadas soperas)" },
                { name: "Pimienta negra", amount: "0,5 g" },
                { name: "Aceite de oliva", amount: "5 g (1 cucharada de postre)" }
              ],
              steps: [
                "Cortar la pechuga de pollo en dados o tiras de tamaño similar. Calentar una sartén con el aceite y dorar bien el pollo. Añadir el jamón serrano en tiras y rehogar 1-2 minutos.",
                "Batir el huevo junto con el queso fresco batido 0% y la pimienta negra hasta obtener una mezcla homogénea.",
                "Retirar la sartén del fuego unos segundos y añadir la mezcla de huevo y queso fresco batido. Remover continuamente para que la salsa espese con el calor residual sin cuajarse por completo.",
                "Volver a poner a fuego muy suave unos segundos si hace falta, removiendo constantemente hasta obtener una salsa cremosa.",
                "Servir inmediatamente con un poco más de pimienta negra recién molida por encima."
              ]
            },
            {
              name: "Yogur proteico",
              ingredients: [
                { name: "Yogur proteico", amount: "120 g (1 unidad)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "mie-merienda",
          type: "Merienda",
          time: "17:00",
          image: "./images/merienda-yogur-pina.svg",
          summary: "Yogur líquido desnatado con almendras y piña",
          dishes: [
            {
              name: "Yogur líquido desnatado con almendras y piña",
              ingredients: [
                { name: "Yogur líquido desnatado", amount: "300 ml (1 taza)" },
                { name: "Almendra sin cáscara", amount: "15 g (10 almendras)" },
                { name: "Piña natural", amount: "200 g (2 rodajas finas)" }
              ],
              steps: [
                "Mezclar en un bol o vaso el yogur líquido con la piña troceada y las almendras.",
                "También puedes tomar cada ingrediente por separado."
              ]
            }
          ]
        },
        {
          id: "mie-cena",
          type: "Cena",
          time: "21:30",
          image: "./images/cena-salteado-gambas.svg",
          summary: "Salteado de gambas con champiñón y guisantes sobre arroz basmati y 1 manzana",
          dishes: [
            {
              name: "Salteado de gambas con champiñón y guisantes sobre arroz basmati",
              ingredients: [
                { name: "Arroz basmati crudo", amount: "80 g" },
                { name: "Gamba o camarón", amount: "125 g (1 ración grande, 11-15 uds)" },
                { name: "Guisante al natural enlatado", amount: "80 g (1 unidad)" },
                { name: "Champiñón o seta", amount: "125 g (5 unidades medianas)" },
                { name: "Ajo", amount: "5 g (1 diente)" },
                { name: "Cúrcuma", amount: "1 g (al gusto)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" }
              ],
              steps: [
                "Saltear brevemente el arroz antes de cubrir con tres partes de agua por una de arroz. Cocer durante 15 minutos hasta consumir todo el agua y reservar.",
                "Calentar el aceite en una cazuela plana y agregar el champiñón troceado y el ajo picado finamente. Saltear.",
                "Cuando empiece a dorar, añadir los guisantes escurridos y las gambas peladas y descabezadas. Añadir la cúrcuma y rehogar el conjunto.",
                "Emplatar el arroz en la base con ayuda de un aro y colocar encima el salteado de gambas con champiñones y guisantes."
              ]
            },
            {
              name: "Fruta de postre",
              ingredients: [
                { name: "Manzana", amount: "1 unidad" }
              ],
              steps: []
            }
          ]
        }
      ]
    },
    {
      id: "jueves",
      dayIndex: 4,
      shortName: "Jue",
      name: "Jueves",
      meals: [
        {
          id: "jue-desayuno",
          type: "Desayuno",
          time: "10:30 - 11:00",
          image: "./images/desayuno-avena-platano.svg",
          summary: "Leche desnatada con avena y 1 plátano",
          dishes: [
            {
              name: "Leche desnatada con avena",
              ingredients: [
                { name: "Leche desnatada UHT", amount: "300 ml (1 taza)" },
                { name: "Avena", amount: "45 g (3 cucharadas soperas)" }
              ],
              steps: [
                "Mezclar la avena con la leche desnatada fría o templada al gusto."
              ]
            },
            {
              name: "Plátano",
              ingredients: [
                { name: "Plátano / banano", amount: "170 g (1 unidad mediana)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "jue-comida",
          type: "Comida",
          time: "14:30",
          image: "./images/comida-macarrones-atun.svg",
          summary: "Macarrones con boloñesa de atún y yogur proteico",
          dishes: [
            {
              name: "Macarrones con boloñesa de atún",
              ingredients: [
                { name: "Macarrones", amount: "80 g (2 vasos pequeños de 100 ml)" },
                { name: "Atún al natural en conserva", amount: "85 g (1 lata grande ovalada)" },
                { name: "Cebolla o cebolleta", amount: "90 g (1/2 cebolleta)" },
                { name: "Tomate triturado natural", amount: "75 g" },
                { name: "Aceite de oliva", amount: "10 g (1 cucharada sopera)" }
              ],
              steps: [
                "Cocer los macarrones en abundante agua con sal durante 12 minutos. Escurrir y reservar.",
                "Pochar la cebolla finamente picada; cuando empiece a dorar añadir el tomate triturado y rehogar hasta que evapore el agua.",
                "Incorporar al sofrito el atún escurrido y desmenuzado y cocinar durante 10 minutos.",
                "Mezclar los macarrones con la salsa de tomate y atún. Aderezar con especias o hierbas aromáticas al gusto."
              ]
            },
            {
              name: "Yogur proteico",
              ingredients: [
                { name: "Yogur proteico", amount: "120 g (1 unidad)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "jue-merienda",
          type: "Merienda",
          time: "17:00",
          image: "./images/merienda-tostada-aguacate.svg",
          summary: "Bebida de nueces y tostada de pan con tomate y aguacate",
          dishes: [
            {
              name: "Bebida de nueces y tostada de pan de barra con tomate y aguacate",
              ingredients: [
                { name: "Pan blanco", amount: "100 g" },
                { name: "Tomate crudo", amount: "65 g (4 rodajas)" },
                { name: "Aguacate / palta", amount: "75 g (9 lonchas finas)" },
                { name: "Bebida de nueces", amount: "300 ml (1 taza)" }
              ],
              steps: [
                "Tostar en la plancha caliente el pan y colocar encima el tomate y el aguacate loncheados.",
                "Servir la bebida de nueces al gusto, fría o caliente."
              ]
            }
          ]
        },
        {
          id: "jue-cena",
          type: "Cena",
          time: "21:30",
          image: "./images/cena-pollo-curry.svg",
          summary: "Pollo al curry con patatas y 1 manzana",
          dishes: [
            {
              name: "Pollo al curry con patatas",
              ingredients: [
                { name: "Pollo (pechuga / solomillo)", amount: "250 g (2 filetes)" },
                { name: "Patata", amount: "240 g (1 unidad mediana)" },
                { name: "Cebolla o cebolleta", amount: "120 g (1 cebolleta)" },
                { name: "Aceite de oliva", amount: "10 g (1 cucharada sopera)" },
                { name: "Curry", amount: "3 g" },
                { name: "Pimienta negra", amount: "1 g (al gusto)" }
              ],
              steps: [
                "Pelar y picar la cebolla y la patata en dados.",
                "Calentar el aceite en una sartén y sofreír la cebolla 2-3 minutos; cuando empiece a dorar añadir el curry y remover.",
                "Incorporar el pollo cortado en dados y sazonado con pimienta. Dorar a fuego fuerte unos minutos.",
                "Agregar las patatas y un cazo de agua hirviendo. Cocer con el recipiente tapado durante 15 minutos removiendo a menudo.",
                "Apagar el fuego cuando la patata esté blanda y emplatar."
              ]
            },
            {
              name: "Fruta de postre",
              ingredients: [
                { name: "Manzana", amount: "1 unidad" }
              ],
              steps: []
            }
          ]
        }
      ]
    },
    {
      id: "viernes",
      dayIndex: 5,
      shortName: "Vie",
      name: "Viernes",
      meals: [
        {
          id: "vie-desayuno",
          type: "Desayuno",
          time: "10:30 - 11:00",
          image: "./images/desayuno-tostada-atun.svg",
          summary: "Bebida de nueces y tostada con atún y queso de untar",
          dishes: [
            {
              name: "Bebida de nueces y tostada de pan de barra con atún y queso de untar",
              ingredients: [
                { name: "Pan blanco", amount: "100 g" },
                { name: "Atún enlatado en agua", amount: "80 g (1 lata grande ovalada)" },
                { name: "Queso de untar ligero", amount: "45 g" },
                { name: "Bebida de nueces", amount: "300 ml (1 taza)" }
              ],
              steps: [
                "Untar el queso en la tostada de pan y añadir el atún escurrido y desmenuzado.",
                "Acompañar con la bebida de nueces fría o caliente al gusto."
              ]
            }
          ]
        },
        {
          id: "vie-comida",
          type: "Comida",
          time: "14:30",
          image: "./images/comida-tortilla-espinacas.svg",
          summary: "Arroz basmati, tortilla de espinacas y mozzarella, yogur proteico",
          dishes: [
            {
              name: "Arroz basmati",
              ingredients: [
                { name: "Arroz basmati crudo", amount: "50 g (2 cucharadas soperas)" }
              ],
              steps: [
                "Cocer el arroz basmati en agua hirviendo según el tiempo del paquete y escurrir."
              ]
            },
            {
              name: "Tortilla de espinacas y mozzarella",
              ingredients: [
                { name: "Huevo de gallina", amount: "120 g (2 unidades talla M)" },
                { name: "Espinaca", amount: "100 g (1 plato pequeño)" },
                { name: "Queso mozzarella para gratinar", amount: "45 g (1/4 de paquete de 200 g)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" }
              ],
              steps: [
                "Escaldar brevemente en abundante agua hirviendo las espinacas picadas. Sacar, escurrir y reservar.",
                "Batir los huevos y agregar las espinacas. Volcar la mezcla en una sartén caliente ligeramente engrasada.",
                "Cuando empiece a cuajar la base, repartir el queso mozzarella y doblar la tortilla dejando el queso dentro. Dar la vuelta y cocinar un minuto más para que se derrita."
              ]
            },
            {
              name: "Yogur proteico",
              ingredients: [
                { name: "Yogur proteico", amount: "120 g (1 unidad)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "vie-merienda",
          type: "Merienda",
          time: "17:00",
          image: "./images/merienda-yogur-pina.svg",
          summary: "Yogur líquido desnatado con almendras y piña",
          dishes: [
            {
              name: "Yogur líquido desnatado con almendras y piña",
              ingredients: [
                { name: "Yogur líquido desnatado", amount: "300 ml (1 taza)" },
                { name: "Almendra sin cáscara", amount: "15 g (10 almendras)" },
                { name: "Piña natural", amount: "200 g (2 rodajas finas)" }
              ],
              steps: [
                "Mezclar en un bol o vaso el yogur líquido con la piña troceada y las almendras.",
                "También puedes tomar cada ingrediente por separado."
              ]
            }
          ]
        },
        {
          id: "vie-cena",
          type: "Cena",
          time: "21:30",
          image: "./images/cena-ensalada-pollo.svg",
          summary: "Ensalada de pollo y espinacas baby con arroz basmati y 1 manzana",
          dishes: [
            {
              name: "Ensalada de pollo y espinacas baby con arroz basmati",
              ingredients: [
                { name: "Pollo (pechuga / solomillo)", amount: "150 g" },
                { name: "Arroz basmati crudo", amount: "50 g (2 cucharadas soperas)" },
                { name: "Tomate cherry", amount: "125 g" },
                { name: "Pepino", amount: "90 g (1 unidad pequeña)" },
                { name: "Espinaca", amount: "60 g" },
                { name: "Limón", amount: "60 g (4 rodajas)" },
                { name: "Aceite de oliva", amount: "13 g (1 cucharada sopera)" }
              ],
              steps: [
                "Asar en la plancha caliente el filete de pollo, trocear y reservar.",
                "Colocar el arroz basmati en un colador y lavar bajo el chorro de agua fría medio minuto. Cocer 15 minutos con el doble de agua que de arroz, apagar el fuego y dejar reposar.",
                "Preparar una vinagreta mezclando el aceite de oliva con el zumo de limón y batir bien para que emulsione.",
                "Colocar las hojas de espinacas baby en la base del plato, poner encima el arroz mezclado con los tomates cherry y el pepino en dados y aliñar con la vinagreta.",
                "Añadir por último el pollo loncheado."
              ]
            },
            {
              name: "Fruta de postre",
              ingredients: [
                { name: "Manzana", amount: "1 unidad" }
              ],
              steps: []
            }
          ]
        }
      ]
    },
    {
      id: "sabado",
      dayIndex: 6,
      shortName: "Sáb",
      name: "Sábado",
      meals: [
        {
          id: "sab-desayuno",
          type: "Desayuno",
          time: "10:30 - 11:00",
          image: "./images/desayuno-avena-platano.svg",
          summary: "Leche desnatada con avena y 1 plátano",
          dishes: [
            {
              name: "Leche desnatada con avena",
              ingredients: [
                { name: "Leche desnatada UHT", amount: "300 ml (1 taza)" },
                { name: "Avena", amount: "45 g (3 cucharadas soperas)" }
              ],
              steps: [
                "Mezclar la avena con la leche desnatada fría o templada al gusto."
              ]
            },
            {
              name: "Plátano",
              ingredients: [
                { name: "Plátano / banano", amount: "170 g (1 unidad mediana)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "sab-comida",
          type: "Comida",
          time: "14:30",
          image: "./images/comida-espaguetis-gambas.svg",
          summary: "Espaguetis con gambas y yogur proteico",
          dishes: [
            {
              name: "Espaguetis con gambas",
              ingredients: [
                { name: "Espagueti", amount: "100 g (2/10 de paquete de 500 g)" },
                { name: "Gamba o camarón", amount: "80 g (1 ración mediana, 7-10 uds)" },
                { name: "Cebolla o cebolleta", amount: "125 g (1 cebolleta)" },
                { name: "Ajo", amount: "10 g (2 dientes)" },
                { name: "Aceite de oliva", amount: "10 g (1 cucharada sopera)" }
              ],
              steps: [
                "Cocer los espaguetis en abundante agua hirviendo durante 15 minutos. Escurrir y reservar.",
                "En una sartén con aceite pochar el ajo picado y la cebolla troceada hasta que se dore; agregar entonces las gambas peladas y saltear.",
                "Añadir los espaguetis reservados y mezclar bien todo el conjunto."
              ]
            },
            {
              name: "Yogur proteico",
              ingredients: [
                { name: "Yogur proteico", amount: "120 g (1 unidad)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "sab-merienda",
          type: "Merienda",
          time: "17:00",
          image: "./images/merienda-platano-almendras.svg",
          summary: "Plátano grande y almendras",
          dishes: [
            {
              name: "Plátano y almendras",
              ingredients: [
                { name: "Plátano / banano", amount: "225 g (1 unidad grande)" },
                { name: "Almendra sin cáscara", amount: "20 g (15 almendras)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "sab-cena",
          type: "Cena",
          time: "21:30",
          image: "./images/cena-hamburguesa-pollo.svg",
          summary: "Bocadillo completo de hamburguesa de pollo y 1 manzana",
          dishes: [
            {
              name: "Bocadillo completo de hamburguesa de pollo",
              ingredients: [
                { name: "Hamburguesa de pollo", amount: "130 g (1 unidad)" },
                { name: "Pan blanco", amount: "70 g" },
                { name: "Queso Havarti Light", amount: "30 g" },
                { name: "Huevo de gallina", amount: "30 g" },
                { name: "Bacon", amount: "25 g (2 lonchas)" },
                { name: "Tomate crudo", amount: "40 g (2 rodajas)" },
                { name: "Cebolla o cebolleta", amount: "30 g (1 trozo pequeño)" },
                { name: "Lechuga", amount: "20 g (1 hoja grande)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" }
              ],
              steps: [
                "Hacer el bacon en la plancha caliente; cuando esté tostado retirar y reservar. Agregar el huevo y cocinar a la plancha, reservando junto con el bacon.",
                "Lavar y cortar en lonchas finas el tomate y la cebolla. Trocear la lechuga limpia.",
                "Asar la hamburguesa en la plancha caliente.",
                "Montar el bocadillo colocando primero la hamburguesa, encima el queso en lonchas, después el bacon y el huevo a la plancha, y por último la cebolla, la lechuga y el tomate."
              ]
            },
            {
              name: "Fruta de postre",
              ingredients: [
                { name: "Manzana", amount: "1 unidad" }
              ],
              steps: []
            }
          ]
        }
      ]
    },
    {
      id: "domingo",
      dayIndex: 0,
      shortName: "Dom",
      name: "Domingo",
      meals: [
        {
          id: "dom-desayuno",
          type: "Desayuno",
          time: "10:30 - 11:00",
          image: "./images/desayuno-tostada-atun.svg",
          summary: "Bebida de nueces y tostada con atún y queso de untar",
          dishes: [
            {
              name: "Bebida de nueces y tostada de pan de barra con atún y queso de untar",
              ingredients: [
                { name: "Pan blanco", amount: "100 g" },
                { name: "Atún enlatado en agua", amount: "80 g (1 lata grande ovalada)" },
                { name: "Queso de untar ligero", amount: "45 g" },
                { name: "Bebida de nueces", amount: "300 ml (1 taza)" }
              ],
              steps: [
                "Untar el queso en la tostada de pan y añadir el atún escurrido y desmenuzado.",
                "Acompañar con la bebida de nueces fría o caliente al gusto."
              ]
            }
          ]
        },
        {
          id: "dom-comida",
          type: "Comida",
          time: "14:30",
          image: "./images/comida-salmorejo-ensalada.svg",
          summary: "Ensalada de lechuga, tomate y aguacate, salmorejo con jamón y huevo, yogur proteico",
          dishes: [
            {
              name: "Ensalada de lechuga, tomate y aguacate",
              ingredients: [
                { name: "Tomate crudo", amount: "150 g (1 tomate pequeño tipo raff)" },
                { name: "Aguacate / palta", amount: "100 g (1/2 pieza)" },
                { name: "Lechuga", amount: "70 g (4 hojas grandes)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" }
              ],
              steps: [
                "Lavar y trocear la lechuga y el tomate.",
                "Pelar el aguacate y lonchear.",
                "Emplatar las hortalizas con las lonchas de aguacate por encima y aliñar con aceite de oliva."
              ]
            },
            {
              name: "Salmorejo con picada de jamón serrano y huevo",
              ingredients: [
                { name: "Tomate crudo", amount: "200 g (1 y 1/2 tomate mediano)" },
                { name: "Pan blanco", amount: "60 g (1/4 de barra de 250 g)" },
                { name: "Huevo de gallina", amount: "60 g (1 unidad talla M)" },
                { name: "Jamón serrano", amount: "20 g (2 lonchas)" },
                { name: "Aceite de oliva", amount: "8 g (1 cucharada de postre)" },
                { name: "Vinagre", amount: "8 g (al gusto)" },
                { name: "Ajo", amount: "3 g (1/2 diente)" }
              ],
              steps: [
                "Pelar y picar el ajo. Colocar en un recipiente y cubrir con el vinagre.",
                "Mientras el ajo macera, cocer el huevo en abundante agua hirviendo durante 10 minutos y reservar.",
                "Colocar en el vaso de la batidora el tomate pelado y despepitado, agregar el pan mojado, el ajo y el vinagre y batir. Mientras bate, añadir el aceite en hilo fino para que emulsione.",
                "Servir el salmorejo bien frío con el huevo cocido y el jamón serrano picados finos."
              ]
            },
            {
              name: "Yogur proteico",
              ingredients: [
                { name: "Yogur proteico", amount: "120 g (1 unidad)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "dom-merienda",
          type: "Merienda",
          time: "17:00",
          image: "./images/merienda-platano-almendras.svg",
          summary: "Plátano grande y almendras",
          dishes: [
            {
              name: "Plátano y almendras",
              ingredients: [
                { name: "Plátano / banano", amount: "225 g (1 unidad grande)" },
                { name: "Almendra sin cáscara", amount: "20 g (15 almendras)" }
              ],
              steps: []
            }
          ]
        },
        {
          id: "dom-cena",
          type: "Cena",
          time: "21:30",
          image: "./images/cena-pizza-casera.svg",
          summary: "Pizza casera con pimiento, cebolla y atún y 1 manzana",
          dishes: [
            {
              name: "Pizza casera con pimiento, cebolla y atún",
              ingredients: [
                { name: "Pimiento rojo", amount: "100 g (1/2 unidad mediana)" },
                { name: "Cebolla o cebolleta", amount: "100 g (1 cebolleta)" },
                { name: "Harina de trigo", amount: "80 g (6 cucharadas soperas rasas)" },
                { name: "Tomate triturado natural", amount: "75 g" },
                { name: "Agua mineral", amount: "60 ml" },
                { name: "Queso mozzarella para gratinar", amount: "45 g (1/4 de paquete de 200 g)" },
                { name: "Atún enlatado en agua", amount: "30 g (1/2 lata pequeña redonda)" },
                { name: "Aceite de oliva", amount: "5 g (1 cucharada de postre)" },
                { name: "Levadura química", amount: "1 g" },
                { name: "Orégano", amount: "1 g (al gusto)" }
              ],
              steps: [
                "Preparar la masa colocando en un bol la harina y la levadura, agregando poco a poco el agua hasta formar una masa homogénea. Formar una bola y reposar 10 minutos a temperatura ambiente. Estirar y plegar varias veces sobre sí misma, dejar reposar 15 minutos y repetir. Tapar y guardar en la nevera hasta el día siguiente para estirar muy fina sobre papel de hornear.",
                "Cubrir la masa con el tomate triturado y la mozzarella rallada; colocar encima los aros de cebolla, el pimiento en tiras y el atún escurrido y desmenuzado.",
                "Sazonar, espolvorear con orégano y agregar un hilo de aceite de oliva.",
                "Deslizar sobre papel de hornear directamente en la base del horno y cocinar 3-4 minutos a 240 °C (comprobar si la base está dorada o necesita unos minutos más).",
                "Emplatar y cortar en porciones."
              ],
              note: "Si prefieres preparar varias bases a la vez, puedes multiplicar las cantidades de la masa. Si no tienes tiempo, también puedes usar una base de pizza comercial ya elaborada."
            },
            {
              name: "Fruta de postre",
              ingredients: [
                { name: "Manzana", amount: "1 unidad" }
              ],
              steps: []
            }
          ]
        }
      ]
    }
  ],

  shoppingCategories: [
    {
      id: "lacteos",
      name: "Lácteos y bebidas vegetales",
      color: "cyan",
      items: [
        { id: "shop-bebida-nueces", name: "Bebida de nueces", amount: "1.800 ml (6 tomas)" },
        { id: "shop-leche-desnatada", name: "Leche desnatada UHT", amount: "900 ml" },
        { id: "shop-yogur-liquido", name: "Yogur líquido desnatado", amount: "900 ml" },
        { id: "shop-yogur-proteico", name: "Yogur proteico", amount: "840 g (7 uds)" },
        { id: "shop-queso-untar", name: "Queso de untar ligero", amount: "180 g" },
        { id: "shop-mozzarella", name: "Queso mozzarella para gratinar", amount: "135 g" },
        { id: "shop-queso-batido", name: "Queso fresco batido desnatado", amount: "80 g" },
        { id: "shop-queso-feta", name: "Queso feta", amount: "40 g" },
        { id: "shop-havarti", name: "Queso Havarti Light", amount: "30 g" }
      ]
    },
    {
      id: "proteinas",
      name: "Carnes, pescados y huevos",
      color: "rose",
      items: [
        { id: "shop-pollo", name: "Pollo (pechuga / solomillo)", amount: "560 g" },
        { id: "shop-huevo", name: "Huevo de gallina", amount: "390 g (~7 uds)" },
        { id: "shop-atun-agua", name: "Atún enlatado en agua", amount: "350 g" },
        { id: "shop-merluza", name: "Filete de merluza", amount: "280 g (2 filetes)" },
        { id: "shop-gamba", name: "Gamba o camarón", amount: "205 g" },
        { id: "shop-atun-natural", name: "Atún al natural en conserva", amount: "170 g" },
        { id: "shop-hamburguesa-pollo", name: "Hamburguesa de pollo", amount: "130 g (1 ud)" },
        { id: "shop-solomillo-buey", name: "Solomillo de buey", amount: "120 g" },
        { id: "shop-jamon-serrano", name: "Jamón serrano", amount: "50 g" },
        { id: "shop-bacon", name: "Bacon", amount: "25 g" }
      ]
    },
    {
      id: "frutas",
      name: "Frutas",
      color: "amber",
      items: [
        { id: "shop-manzana", name: "Manzana", amount: "7 unidades" },
        { id: "shop-platano", name: "Plátano / banano", amount: "960 g (5 uds)" },
        { id: "shop-pina", name: "Piña natural", amount: "600 g" },
        { id: "shop-aguacate", name: "Aguacate / palta", amount: "250 g" },
        { id: "shop-limon", name: "Limón", amount: "105 g" }
      ]
    },
    {
      id: "verduras",
      name: "Verduras y hortalizas",
      color: "emerald",
      items: [
        { id: "shop-cebolla", name: "Cebolla o cebolleta", amount: "555 g" },
        { id: "shop-tomate-crudo", name: "Tomate crudo", amount: "520 g" },
        { id: "shop-espinaca", name: "Espinaca", amount: "360 g" },
        { id: "shop-patata", name: "Patata", amount: "240 g" },
        { id: "shop-tomate-triturado", name: "Tomate triturado natural", amount: "225 g" },
        { id: "shop-champinon", name: "Champiñón o seta", amount: "225 g" },
        { id: "shop-calabacin", name: "Calabacín / zucchini", amount: "150 g" },
        { id: "shop-tomate-cherry", name: "Tomate cherry", amount: "125 g" },
        { id: "shop-pimiento-rojo", name: "Pimiento rojo", amount: "100 g" },
        { id: "shop-lechuga", name: "Lechuga", amount: "90 g" },
        { id: "shop-pepino", name: "Pepino", amount: "90 g" },
        { id: "shop-guisante", name: "Guisante al natural enlatado", amount: "80 g" },
        { id: "shop-ajo", name: "Ajo", amount: "23 g" }
      ]
    },
    {
      id: "cereales",
      name: "Cereales, pan y frutos secos",
      color: "indigo",
      items: [
        { id: "shop-pan-blanco", name: "Pan blanco", amount: "730 g" },
        { id: "shop-arroz-basmati", name: "Arroz basmati crudo", amount: "340 g" },
        { id: "shop-macarrones", name: "Macarrones", amount: "160 g" },
        { id: "shop-avena", name: "Avena", amount: "135 g" },
        { id: "shop-espagueti", name: "Espagueti", amount: "100 g" },
        { id: "shop-almendra", name: "Almendra sin cáscara", amount: "85 g" },
        { id: "shop-harina-trigo", name: "Harina de trigo", amount: "80 g" }
      ]
    },
    {
      id: "despensa",
      name: "Despensa y especias",
      color: "violet",
      items: [
        { id: "shop-aceite-oliva", name: "Aceite de oliva", amount: "136 g" },
        { id: "shop-agua-mineral", name: "Agua mineral", amount: "60 ml" },
        { id: "shop-vinagre", name: "Vinagre", amount: "8 g" },
        { id: "shop-oregano", name: "Orégano", amount: "3 g" },
        { id: "shop-curry", name: "Curry", amount: "3 g" },
        { id: "shop-pimienta-negra", name: "Pimienta negra", amount: "2,5 g" },
        { id: "shop-curcuma", name: "Cúrcuma", amount: "1 g" },
        { id: "shop-levadura", name: "Levadura química", amount: "1 g" }
      ]
    }
  ]
};
