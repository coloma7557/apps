// Rutina semanal de gimnasio (Lunes a Viernes, descanso Sábado y Domingo)
// Incluye tiempos de descanso recomendados por tipo de ejercicio e ilustraciones por fases.

const MUSCLE_GROUPS = {
  pecho: { label: "Pecho", category: "fuerza", color: "blue" },
  espalda: { label: "Espalda", category: "fuerza", color: "indigo" },
  hombros: { label: "Hombros", category: "fuerza", color: "violet" },
  biceps: { label: "Bíceps", category: "fuerza", color: "fuchsia" },
  triceps: { label: "Tríceps", category: "fuerza", color: "pink" },
  pierna: { label: "Pierna", category: "fuerza", color: "emerald" },
  gemelos: { label: "Gemelos", category: "fuerza", color: "teal" },
  movilidad: { label: "Movilidad / Elasticidad", category: "movilidad", color: "cyan" },
  core: { label: "Core / Abdomen", category: "core", color: "amber" },
  recuperacion: { label: "Recuperación", category: "movilidad", color: "slate" }
};

const EXERCISE_IMAGE_LIBRARY = [
  { label: "Press banca barra — Bajada", path: "./images/press-banca-barra-1.svg" },
  { label: "Press banca barra — Empuje", path: "./images/press-banca-barra.jpg" },
  { label: "Press mancuernas — Bajada", path: "./images/press-banca-mancuernas-1.svg" },
  { label: "Press mancuernas — Empuje", path: "./images/press-banca-mancuernas.jpg" },
  { label: "Pec Deck / Aperturas — Apertura", path: "./images/pec-deck-1.svg" },
  { label: "Pec Deck / Aperturas — Cierre", path: "./images/pec-deck-2.svg" },
  { label: "Jalón al pecho — Arriba", path: "./images/jalon-pecho-1.svg" },
  { label: "Jalón al pecho — Tirón", path: "./images/jalon-pecho-2.svg" },
  { label: "Remo en polea baja — Inicio", path: "./images/remo-polea-1.svg" },
  { label: "Remo en polea baja — Tirón", path: "./images/remo-polea-2.svg" },
  { label: "Remo con barra — Inicio", path: "./images/remo-barra-1.svg" },
  { label: "Remo con barra — Tirón", path: "./images/remo-barra.jpg" },
  { label: "Elevaciones laterales — Inicio", path: "./images/elevaciones-laterales-1.svg" },
  { label: "Elevaciones laterales — Arriba", path: "./images/elevaciones-laterales.svg" },
  { label: "Pájaros / Face pull — Inicio", path: "./images/pajaros-hombro-1.svg" },
  { label: "Pájaros / Face pull — Apertura", path: "./images/pajaros-hombro.svg" },
  { label: "Curl bíceps — Inicio", path: "./images/curl-biceps-barra-1.svg" },
  { label: "Curl bíceps — Subida", path: "./images/curl-biceps-barra.jpg" },
  { label: "Tríceps en polea — Inicio", path: "./images/triceps-polea-1.svg" },
  { label: "Tríceps en polea — Extensión", path: "./images/triceps-polea-2.svg" },
  { label: "Prensa de piernas — Flexión", path: "./images/prensa-piernas-1.svg" },
  { label: "Prensa de piernas — Empuje", path: "./images/prensa-piernas-2.svg" },
  { label: "Sentadilla — Inicio", path: "./images/sentadilla-barra-1.svg" },
  { label: "Sentadilla — Bajada", path: "./images/sentadilla-barra.jpg" },
  { label: "Zancadas / Búlgara — Inicio", path: "./images/sentadilla-bulgara-1.svg" },
  { label: "Zancadas / Búlgara — Bajada", path: "./images/sentadilla-bulgara.svg" },
  { label: "Extensión cuádriceps — Inicio", path: "./images/extension-cuadriceps-1.svg" },
  { label: "Extensión cuádriceps — Extensión", path: "./images/extension-cuadriceps-2.svg" },
  { label: "Curl femoral — Inicio", path: "./images/curl-femoral-1.svg" },
  { label: "Curl femoral — Flexión", path: "./images/curl-femoral-2.svg" },
  { label: "Peso muerto rumano — Inicio", path: "./images/peso-muerto-rumano-1.svg" },
  { label: "Peso muerto rumano — Bisagra", path: "./images/peso-muerto-rumano.jpg" },
  { label: "Hip thrust — Bajada", path: "./images/hip-thrust-1.svg" },
  { label: "Hip thrust — Extensión", path: "./images/hip-thrust-2.svg" },
  { label: "Gemelos — Estiramiento", path: "./images/elevacion-gemelos-1.svg" },
  { label: "Gemelos — Subida", path: "./images/elevacion-gemelos.svg" },
  { label: "Crunch en polea alta — Inicio", path: "./images/crunch-polea-1.svg" },
  { label: "Crunch en polea alta — Flexión", path: "./images/crunch-polea-2.svg" },
  { label: "Pallof press — Inicio", path: "./images/pallof-press-1.svg" },
  { label: "Pallof press — Extensión", path: "./images/pallof-press-2.svg" },
  { label: "Piernas colgado — Inicio", path: "./images/elevaciones-piernas-colgado-1.svg" },
  { label: "Piernas colgado — Subida", path: "./images/elevaciones-piernas-colgado.jpg" },
  { label: "Plancha abdominal — Postura", path: "./images/plancha-abdominal.jpg" },
  { label: "Plancha abdominal — Alineación", path: "./images/plancha-abdominal-2.svg" },
  { label: "Escuadra en pared — Colocación", path: "./images/escuadra-pared-1.svg" },
  { label: "Escuadra en pared — Postura", path: "./images/escuadra-pared.jpg" },
  { label: "Apertura en V en la pared", path: "./images/apertura-v-pared.jpg" },
  { label: "Isquios con banda — Inicio", path: "./images/isquios-banda-1.svg" },
  { label: "Isquios con banda — Estiramiento", path: "./images/isquios-banda.svg" },
  { label: "Mariposa — Pecho alto", path: "./images/mariposa.svg" },
  { label: "Mariposa — Inclinación", path: "./images/mariposa-2.svg" },
  { label: "Balanceos pierna — Atrás", path: "./images/balanceos-pierna-1.svg" },
  { label: "Balanceos pierna — Frente", path: "./images/balanceos-pierna.svg" }
];

const CORE_REMINDER_TEXT =
  "El trabajo abdominal fortalece y tonifica la musculatura del core, mientras que la reducción de grasa general y la definición dependen de la constancia en el déficit calórico.";

const BETWEEN_EXERCISES_REST_TEXT =
  "Descanso entre ejercicios: 2–3 minutos (o el tiempo necesario para cambiar y preparar la siguiente máquina).";

const DEFAULT_ROUTINE = {
  version: 4,
  days: [
    {
      id: "lunes",
      dayIndex: 1,
      shortName: "Lun",
      name: "Lunes",
      title: "Torso A (Pecho Día 1 + Abdomen)",
      subtitle: "Pecho, Espalda, Hombros, Bíceps y Abdomen en polea",
      type: "strength",
      hasCore: true,
      isRestDay: false,
      exercises: [
        {
          id: "lun-1",
          name: "Press banca con barra",
          muscleGroup: "pecho",
          images: [
            { src: "./images/press-banca-barra-1.svg", caption: "1. Bajada controlada (codos ~45°)" },
            { src: "./images/press-banca-barra.jpg", caption: "2. Empuje firme arriba" }
          ],
          setsReps: "4 series × 6-8 reps",
          weight: "",
          restType: "heavy",
          restLabel: "2-3 min",
          restSeconds: 150,
          notes: "Básico pesado: escápulas retraídas y codos a ~45° para proteger el hombro.",
          sessionNote: ""
        },
        {
          id: "lun-2",
          name: "Press inclinado con mancuernas",
          muscleGroup: "pecho",
          images: [
            { src: "./images/press-banca-mancuernas-1.svg", caption: "1. Bajada controlada hacia pecho alto" },
            { src: "./images/press-banca-mancuernas.jpg", caption: "2. Empuje convergente arriba" }
          ],
          setsReps: "3 series × 8-10 reps",
          weight: "",
          restType: "secondary",
          restLabel: "90 seg",
          restSeconds: 90,
          notes: "Banco a 30° aprox. Controla la bajada 2 segundos.",
          sessionNote: ""
        },
        {
          id: "lun-3",
          name: "Jalón al pecho en polea",
          muscleGroup: "espalda",
          images: [
            { src: "./images/jalon-pecho-1.svg", caption: "1. Estiramiento arriba sin soltar escápulas" },
            { src: "./images/jalon-pecho-2.svg", caption: "2. Tirón hacia la parte alta del pecho" }
          ],
          setsReps: "4 series × 8-10 reps",
          weight: "",
          restType: "secondary",
          restLabel: "90 seg",
          restSeconds: 90,
          notes: "Agarre prono algo más ancho que hombros; saca pecho al bajar la barra.",
          sessionNote: ""
        },
        {
          id: "lun-4",
          name: "Remo en polea baja (Gironda) o máquina",
          muscleGroup: "espalda",
          images: [
            { src: "./images/remo-polea-1.svg", caption: "1. Brazos extendidos con espalda neutra" },
            { src: "./images/remo-polea-2.svg", caption: "2. Tirón al abdomen juntando escápulas" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restType: "secondary",
          restLabel: "90 seg",
          restSeconds: 90,
          notes: "Evita balancear el tronco; lleva los codos atrás pegados al cuerpo.",
          sessionNote: ""
        },
        {
          id: "lun-5",
          name: "Elevaciones laterales con mancuernas o polea",
          muscleGroup: "hombros",
          images: [
            { src: "./images/elevaciones-laterales-1.svg", caption: "1. Inicio: brazos abajo a los lados" },
            { src: "./images/elevaciones-laterales.svg", caption: "2. Subida a altura de hombro (~30° delante)" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Brazos ligeramente adelantados (~30°) sin encoger trapecios.",
          sessionNote: ""
        },
        {
          id: "lun-6",
          name: "Curl de bíceps con barra Z o mancuernas",
          muscleGroup: "biceps",
          images: [
            { src: "./images/curl-biceps-barra-1.svg", caption: "1. Brazos extendidos sin balanceo" },
            { src: "./images/curl-biceps-barra.jpg", caption: "2. Subida limpia contrayendo bíceps" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Codos pegados a los costados, bajada controlada.",
          sessionNote: ""
        },
        {
          id: "lun-7",
          name: "Abdomen — Crunch en polea alta",
          muscleGroup: "core",
          images: [
            { src: "./images/crunch-polea-1.svg", caption: "1. De rodillas sujetando la cuerda junto a la cabeza" },
            { src: "./images/crunch-polea-2.svg", caption: "2. Flexionar la columna enrollando costillas hacia pelvis" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Flexiona la columna dorsal, no bajes solo doblando la cadera.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "martes",
      dayIndex: 2,
      shortName: "Mar",
      name: "Martes",
      title: "Pierna A (Énfasis Cuádriceps)",
      subtitle: "Prensa/Hack, zancadas, aislamiento y gemelos",
      type: "strength",
      hasCore: false,
      isRestDay: false,
      exercises: [
        {
          id: "mar-1",
          name: "Prensa de piernas (o Sentadilla Hack)",
          muscleGroup: "pierna",
          images: [
            { src: "./images/prensa-piernas-1.svg", caption: "1. Bajada profunda sin despegar el sacro" },
            { src: "./images/prensa-piernas-2.svg", caption: "2. Empuje firme sin bloquear rodillas" }
          ],
          setsReps: "4 series × 8-10 reps",
          weight: "",
          restType: "heavy",
          restLabel: "2-3 min",
          restSeconds: 150,
          notes: "Básico pesado: pies a anchura de hombros, baja hasta donde no se despegue el lumbar.",
          sessionNote: ""
        },
        {
          id: "mar-2",
          name: "Zancadas con mancuernas (o Sentadilla Búlgara)",
          muscleGroup: "pierna",
          images: [
            { src: "./images/sentadilla-bulgara-1.svg", caption: "1. Posición estable con tronco firme" },
            { src: "./images/sentadilla-bulgara.svg", caption: "2. Descenso vertical controlado y empuje" }
          ],
          setsReps: "3 series × 10 reps por pierna",
          weight: "",
          restType: "secondary",
          restLabel: "90 seg",
          restSeconds: 90,
          notes: "Controla la estabilidad de la rodilla delantera y empuja con el talón/medio pie.",
          sessionNote: ""
        },
        {
          id: "mar-3",
          name: "Extensión de cuádriceps en máquina",
          muscleGroup: "pierna",
          images: [
            { src: "./images/extension-cuadriceps-1.svg", caption: "1. Rodilla alineada con el eje de la máquina" },
            { src: "./images/extension-cuadriceps-2.svg", caption: "2. Extensión completa apretando cuádriceps 1s" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Pausa breve arriba contrayendo y bajada lenta.",
          sessionNote: ""
        },
        {
          id: "mar-4",
          name: "Curl femoral sentado o tumbado",
          muscleGroup: "pierna",
          images: [
            { src: "./images/curl-femoral-1.svg", caption: "1. Pierna extendida manteniendo cadera fija" },
            { src: "./images/curl-femoral-2.svg", caption: "2. Flexión potente llevando talones atrás" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Evita levantar la cadera del asiento/banco durante la flexión.",
          sessionNote: ""
        },
        {
          id: "mar-5",
          name: "Elevación de gemelos en máquina o prensa",
          muscleGroup: "gemelos",
          images: [
            { src: "./images/elevacion-gemelos-1.svg", caption: "1. Estiramiento completo abajo 1-2s" },
            { src: "./images/elevacion-gemelos.svg", caption: "2. Subida máxima apretando arriba" }
          ],
          setsReps: "4 series × 12-15 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Sin rebotes: pausa 1s abajo en estiramiento y 1s arriba.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "miercoles",
      dayIndex: 3,
      shortName: "Mié",
      name: "Miércoles",
      title: "Abdomen + Elasticidad",
      subtitle: "Bloque de abdomen intenso + elasticidad de tren inferior",
      type: "mobility",
      hasCore: true,
      isRestDay: false,
      exercises: [
        {
          id: "mie-1",
          name: "Elevaciones de piernas colgado (barra o paralelas)",
          muscleGroup: "core",
          images: [
            { src: "./images/elevaciones-piernas-colgado-1.svg", caption: "1. Posición estable sin balanceo" },
            { src: "./images/elevaciones-piernas-colgado.jpg", caption: "2. Subir piernas/rodillas enrollando pelvis" }
          ],
          setsReps: "4 series × 10-15 reps",
          weight: "Peso corporal",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Enrolla la pelvis al subir; si hace falta, flexiona rodillas hacia el pecho sin balanceo.",
          sessionNote: ""
        },
        {
          id: "mie-2",
          name: "Plancha abdominal isométrica",
          muscleGroup: "core",
          images: [
            { src: "./images/plancha-abdominal.jpg", caption: "1. Apoyo en antebrazos y activación del core" },
            { src: "./images/plancha-abdominal-2.svg", caption: "2. Línea recta apretando glúteos y abdomen" }
          ],
          setsReps: "3 series × 45-60 seg",
          weight: "Peso corporal",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Retroversión pélvica ligera y glúteos activos; no hundas la zona lumbar.",
          sessionNote: ""
        },
        {
          id: "mie-3",
          name: "Pallof press en polea (o giros rusos)",
          muscleGroup: "core",
          images: [
            { src: "./images/pallof-press-1.svg", caption: "1. De lado a la polea, manos al centro del pecho" },
            { src: "./images/pallof-press-2.svg", caption: "2. Empujar al frente resistiendo la rotación" }
          ],
          setsReps: "3 series × 12 reps por lado",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Mantén hombros y cadera cuadrados sin dejarte girar por la polea.",
          sessionNote: ""
        },
        {
          id: "mie-4",
          name: "Escuadra en pared",
          muscleGroup: "movilidad",
          images: [
            { src: "./images/escuadra-pared-1.svg", caption: "1. Pegar glúteos y espalda; micro-flexión inicial" },
            { src: "./images/escuadra-pared.jpg", caption: "2. Extender piernas en 90° respirando profundo" }
          ],
          setsReps: "3 series × 20-30s (hasta 60-90s)",
          weight: "Tiempo",
          restLabel: "45s",
          restSeconds: 45,
          notes: "Glúteos y espalda pegados a la pared; usar bloques cortos, micro-flexión de rodilla si hace falta y respiración profunda ante la tensión.",
          sessionNote: ""
        },
        {
          id: "mie-5",
          name: "Apertura en V en la pared",
          muscleGroup: "movilidad",
          images: [
            { src: "./images/escuadra-pared.jpg", caption: "1. Inicio: piernas juntas arriba en la pared" },
            { src: "./images/apertura-v-pared.jpg", caption: "2. Dejar abrir en V sin dolor articular" }
          ],
          setsReps: "3 series × 45-60s",
          weight: "Tiempo",
          restLabel: "45s",
          restSeconds: 45,
          notes: "Tensión llevadera sin dolor articular.",
          sessionNote: ""
        },
        {
          id: "mie-6",
          name: "Isquios tumbado con banda elástica",
          muscleGroup: "movilidad",
          images: [
            { src: "./images/isquios-banda-1.svg", caption: "1. Colocar banda en el pie, espalda apoyada" },
            { src: "./images/isquios-banda.svg", caption: "2. Extender y acercar suave hacia el pecho" }
          ],
          setsReps: "2 series × 45-60s / pierna",
          weight: "Banda elástica",
          restLabel: "45s",
          restSeconds: 45,
          notes: "Espalda protegida en el suelo; permitir ligera flexión de rodilla si es necesario.",
          sessionNote: ""
        },
        {
          id: "mie-7",
          name: "Estiramiento de Mariposa",
          muscleGroup: "movilidad",
          images: [
            { src: "./images/mariposa.svg", caption: "1. Plantas juntas, pecho alto, rodillas caen" },
            { src: "./images/mariposa-2.svg", caption: "2. Inclinación suave adelante sin rebotes" }
          ],
          setsReps: "3 series × 45-60s",
          weight: "Tiempo",
          restLabel: "45s",
          restSeconds: 45,
          notes: "Pecho arriba y descenso suave sin rebotes bruscos.",
          sessionNote: ""
        },
        {
          id: "mie-8",
          name: "Balanceos dinámicos de pierna",
          muscleGroup: "movilidad",
          images: [
            { src: "./images/balanceos-pierna-1.svg", caption: "1. Impulso suave hacia atrás sujetándote" },
            { src: "./images/balanceos-pierna.svg", caption: "2. Balanceo al frente subiendo rango gradual" }
          ],
          setsReps: "2 series × 12-15 reps / pierna",
          weight: "Sin carga",
          restLabel: "45s",
          restSeconds: 45,
          notes: "Empezar bajo y subir rango gradualmente para lubricar la cadera.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "jueves",
      dayIndex: 4,
      shortName: "Jue",
      name: "Jueves",
      title: "Torso B (Pecho Día 2)",
      subtitle: "Press convergente, aperturas, remo, jalón estrecho y tríceps",
      type: "strength",
      hasCore: false,
      isRestDay: false,
      exercises: [
        {
          id: "jue-1",
          name: "Press de pecho en máquina convergente (o mancuernas plano)",
          muscleGroup: "pecho",
          images: [
            { src: "./images/press-banca-mancuernas-1.svg", caption: "1. Bajada controlada estirando pectoral" },
            { src: "./images/press-banca-mancuernas.jpg", caption: "2. Empuje convergente potente" }
          ],
          setsReps: "4 series × 8-10 reps",
          weight: "",
          restType: "heavy",
          restLabel: "2-3 min",
          restSeconds: 150,
          notes: "Básico pesado: ajusta el asiento para que los agarres queden a la altura media del pecho.",
          sessionNote: ""
        },
        {
          id: "jue-2",
          name: "Aperturas en máquina (Pec Deck) o cruces en polea",
          muscleGroup: "pecho",
          images: [
            { src: "./images/pec-deck-1.svg", caption: "1. Apertura amplia sin forzar el hombro" },
            { src: "./images/pec-deck-2.svg", caption: "2. Cierre al frente apretando pectoral 1s" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Ligera flexión de codos constante; busca tensión continua.",
          sessionNote: ""
        },
        {
          id: "jue-3",
          name: "Remo con barra o máquina T",
          muscleGroup: "espalda",
          images: [
            { src: "./images/remo-barra-1.svg", caption: "1. Espalda neutra, brazos estirados abajo" },
            { src: "./images/remo-barra.jpg", caption: "2. Tirón potente hacia el abdomen" }
          ],
          setsReps: "4 series × 8-10 reps",
          weight: "",
          restType: "heavy",
          restLabel: "2-3 min",
          restSeconds: 150,
          notes: "Básico pesado: tronco estable, tira con los codos hacia atrás.",
          sessionNote: ""
        },
        {
          id: "jue-4",
          name: "Jalón con agarre estrecho/neutro",
          muscleGroup: "espalda",
          images: [
            { src: "./images/jalon-pecho-1.svg", caption: "1. Estiramiento completo arriba" },
            { src: "./images/jalon-pecho-2.svg", caption: "2. Tirón hacia el esternón con codos pegados" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restType: "secondary",
          restLabel: "90 seg",
          restSeconds: 90,
          notes: "Enfoca el tirón en dorsales bajando los hombros lejos de las orejas.",
          sessionNote: ""
        },
        {
          id: "jue-5",
          name: "Pájaros en máquina o face pull en polea (hombro posterior)",
          muscleGroup: "hombros",
          images: [
            { src: "./images/pajaros-hombro-1.svg", caption: "1. Inicio controlado con brazos al frente" },
            { src: "./images/pajaros-hombro.svg", caption: "2. Apertura hacia atrás activando deltoides posterior" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Peso moderado/ligero sin tirar con el trapecio superior.",
          sessionNote: ""
        },
        {
          id: "jue-6",
          name: "Extensión de tríceps en polea con cuerda",
          muscleGroup: "triceps",
          images: [
            { src: "./images/triceps-polea-1.svg", caption: "1. Codos fijos a los costados (~90°)" },
            { src: "./images/triceps-polea-2.svg", caption: "2. Extensión total abriendo puntas de la cuerda abajo" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "No muevas los codos adelante ni atrás; abre ligeramente la cuerda al final.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "viernes",
      dayIndex: 5,
      shortName: "Vie",
      name: "Viernes",
      title: "Pierna B (Énfasis Femoral + Abdomen)",
      subtitle: "Peso muerto rumano, sentadilla, curl femoral, hip thrust y abdomen",
      type: "strength",
      hasCore: true,
      isRestDay: false,
      exercises: [
        {
          id: "vie-1",
          name: "Peso muerto rumano con barra o mancuernas",
          muscleGroup: "pierna",
          images: [
            { src: "./images/peso-muerto-rumano-1.svg", caption: "1. De pie, barra pegada y rodillas semidesbloqueadas" },
            { src: "./images/peso-muerto-rumano.jpg", caption: "2. Cadera atrás hasta estirar isquios y subir firme" }
          ],
          setsReps: "4 series × 8-10 reps",
          weight: "",
          restType: "heavy",
          restLabel: "2-3 min",
          restSeconds: 150,
          notes: "Básico pesado: espalda recta en todo momento; baja hasta donde permita la cadera.",
          sessionNote: ""
        },
        {
          id: "vie-2",
          name: "Sentadilla en multipower o Goblet pesada",
          muscleGroup: "pierna",
          images: [
            { src: "./images/sentadilla-barra-1.svg", caption: "1. Inicio estable con espalda neutra" },
            { src: "./images/sentadilla-barra.jpg", caption: "2. Bajada profunda controlada y subida firme" }
          ],
          setsReps: "3 series × 8-10 reps",
          weight: "",
          restType: "heavy",
          restLabel: "2-3 min",
          restSeconds: 150,
          notes: "Básico pesado: pies ligeramente adelantados si usas multipower para bajar cómodo.",
          sessionNote: ""
        },
        {
          id: "vie-3",
          name: "Curl femoral tumbado o sentado",
          muscleGroup: "pierna",
          images: [
            { src: "./images/curl-femoral-1.svg", caption: "1. Extensión controlada manteniendo cadera pegada" },
            { src: "./images/curl-femoral-2.svg", caption: "2. Flexión potente contrayendo femoral" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Controla la fase excéntrica (bajada) en 2-3 segundos.",
          sessionNote: ""
        },
        {
          id: "vie-4",
          name: "Hip thrust en máquina o barra (o prensa pies altos)",
          muscleGroup: "pierna",
          images: [
            { src: "./images/hip-thrust-1.svg", caption: "1. Bajada controlada de cadera manteniendo barbilla recogida" },
            { src: "./images/hip-thrust-2.svg", caption: "2. Empuje de cadera arriba apretando glúteos 1s" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restType: "secondary",
          restLabel: "90 seg",
          restSeconds: 90,
          notes: "Tibia vertical en la parte alta; empuja desde los talones sin hiperextender lumbar.",
          sessionNote: ""
        },
        {
          id: "vie-5",
          name: "Elevación de gemelos de pie o sentado",
          muscleGroup: "gemelos",
          images: [
            { src: "./images/elevacion-gemelos-1.svg", caption: "1. Bajada lenta hasta estiramiento completo" },
            { src: "./images/elevacion-gemelos.svg", caption: "2. Subida arriba con pausa breve" }
          ],
          setsReps: "4 series × 12-15 reps",
          weight: "",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Recorrido completo y controlado sin rebotes.",
          sessionNote: ""
        },
        {
          id: "vie-6",
          name: "Abdomen — Elevaciones de piernas en paralelas o banco inclinado",
          muscleGroup: "core",
          images: [
            { src: "./images/elevaciones-piernas-colgado-1.svg", caption: "1. Apoyo firme en paralelas sin balanceo" },
            { src: "./images/elevaciones-piernas-colgado.jpg", caption: "2. Elevar piernas enrollando la pelvis" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "Peso corporal",
          restType: "isolation",
          restLabel: "60 seg",
          restSeconds: 60,
          notes: "Controla la bajada para no perder tensión abdominal.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "sabado",
      dayIndex: 6,
      shortName: "Sáb",
      name: "Sábado",
      title: "Día de descanso",
      subtitle: "Recuperación muscular y articular",
      type: "rest",
      hasCore: false,
      isRestDay: true,
      restSuggestions: [
        "Descanso completo del entrenamiento de pesas (rutina de lunes a viernes).",
        "Caminata suave de 30-45 min opcional para mantener actividad diaria.",
        "Priorizar hidratación, sueño y constancia con el plan de dieta."
      ],
      exercises: []
    },
    {
      id: "domingo",
      dayIndex: 0,
      shortName: "Dom",
      name: "Domingo",
      title: "Día de descanso",
      subtitle: "Recuperación total para empezar fuerte el lunes",
      type: "rest",
      hasCore: false,
      isRestDay: true,
      restSuggestions: [
        "Descanso completo para llegar fresco al Torso A del lunes.",
        "Movilidad suave de hombros o cadera si notas rigidez.",
        "Revisar marcas objetivo en Progreso / Gráficas para la semana nueva."
      ],
      exercises: []
    }
  ]
};
