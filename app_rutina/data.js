// Estructura inicial de la rutina semanal (Lunes a Domingo)
// Cada ejercicio incluye varias imágenes por fases para ver con claridad el movimiento del cuerpo.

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
  { label: "Press banca mancuernas — Bajada", path: "./images/press-banca-mancuernas-1.svg" },
  { label: "Press banca mancuernas — Empuje", path: "./images/press-banca-mancuernas.jpg" },
  { label: "Flexiones pies elevados — Inicio", path: "./images/flexiones-pies-elevados-1.svg" },
  { label: "Flexiones pies elevados — Bajada", path: "./images/flexiones-pies-elevados.jpg" },
  { label: "Remo con barra — Inicio abajo", path: "./images/remo-barra-1.svg" },
  { label: "Remo con barra — Tirón arriba", path: "./images/remo-barra.jpg" },
  { label: "Remo mancuerna — Brazo estirado", path: "./images/remo-mancuerna-1.svg" },
  { label: "Remo mancuerna — Codo a cadera", path: "./images/remo-mancuerna.jpg" },
  { label: "Elevaciones laterales — Inicio", path: "./images/elevaciones-laterales-1.svg" },
  { label: "Elevaciones laterales — Arriba", path: "./images/elevaciones-laterales.svg" },
  { label: "Pájaros — Inicio abajo", path: "./images/pajaros-hombro-1.svg" },
  { label: "Pájaros — Apertura", path: "./images/pajaros-hombro.svg" },
  { label: "Curl bíceps barra — Inicio", path: "./images/curl-biceps-barra-1.svg" },
  { label: "Curl bíceps barra — Subida", path: "./images/curl-biceps-barra.jpg" },
  { label: "Curl martillo — Inicio", path: "./images/curl-martillo-1.svg" },
  { label: "Curl martillo — Subida", path: "./images/curl-martillo.svg" },
  { label: "Tríceps sobre cabeza — Bajada", path: "./images/extension-triceps-cabeza.svg" },
  { label: "Tríceps sobre cabeza — Extensión", path: "./images/extension-triceps-cabeza-2.svg" },
  { label: "Sentadilla barra — De pie", path: "./images/sentadilla-barra-1.svg" },
  { label: "Sentadilla barra — Bajada", path: "./images/sentadilla-barra.jpg" },
  { label: "Peso muerto rumano — De pie", path: "./images/peso-muerto-rumano-1.svg" },
  { label: "Peso muerto rumano — Bisagra", path: "./images/peso-muerto-rumano.jpg" },
  { label: "Sentadilla búlgara — Inicio", path: "./images/sentadilla-bulgara-1.svg" },
  { label: "Sentadilla búlgara — Bajada", path: "./images/sentadilla-bulgara.svg" },
  { label: "Gemelos de pie — Estiramiento", path: "./images/elevacion-gemelos-1.svg" },
  { label: "Gemelos de pie — Subida", path: "./images/elevacion-gemelos.svg" },
  { label: "Escuadra en pared — Colocación", path: "./images/escuadra-pared-1.svg" },
  { label: "Escuadra en pared — Postura", path: "./images/escuadra-pared.jpg" },
  { label: "Apertura en V en la pared", path: "./images/apertura-v-pared.jpg" },
  { label: "Isquios con banda — Inicio", path: "./images/isquios-banda-1.svg" },
  { label: "Isquios con banda — Estiramiento", path: "./images/isquios-banda.svg" },
  { label: "Mariposa — Pecho alto", path: "./images/mariposa.svg" },
  { label: "Mariposa — Inclinación suave", path: "./images/mariposa-2.svg" },
  { label: "Balanceos pierna — Atrás", path: "./images/balanceos-pierna-1.svg" },
  { label: "Balanceos pierna — Patada frente", path: "./images/balanceos-pierna.svg" },
  { label: "Piernas colgado — Inicio", path: "./images/elevaciones-piernas-colgado-1.svg" },
  { label: "Piernas colgado — Subida", path: "./images/elevaciones-piernas-colgado.jpg" },
  { label: "Encogimientos inversos — Inicio", path: "./images/encogimientos-inversos-1.svg" },
  { label: "Encogimientos inversos — Enrollar", path: "./images/encogimientos-inversos.jpg" },
  { label: "Plancha abdominal — Postura", path: "./images/plancha-abdominal.jpg" },
  { label: "Plancha abdominal — Alineación", path: "./images/plancha-abdominal-2.svg" },
  { label: "Pasapiernas doble — Centro", path: "./images/pasapiernas-doble-1.svg" },
  { label: "Pasapiernas doble — Derecha", path: "./images/pasapiernas-doble.svg" },
  { label: "Pasapiernas doble — Izquierda", path: "./images/pasapiernas-doble-3.svg" }
];

const CORE_REMINDER_TEXT =
  "El trabajo abdominal fortalece y tonifica la musculatura del core, mientras que la reducción de grasa general y la definición dependen de la constancia en el déficit calórico.";

const DEFAULT_ROUTINE = {
  version: 3,
  days: [
    {
      id: "lunes",
      dayIndex: 1, // Date.getDay(): 1 = Lunes
      shortName: "Lun",
      name: "Lunes",
      title: "Torso + Abdomen bajo",
      subtitle: "Pecho, Espalda, Hombros, Brazos y Core",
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
            { src: "./images/press-banca-barra.jpg", caption: "2. Empuje arriba sin llegar al fallo" }
          ],
          setsReps: "1 calent. (42 kg × 10) + 2 efectivas (8-10 reps)",
          weight: "42 kg / 52 kg",
          restLabel: "90-120s",
          restSeconds: 105,
          notes: "Codos a ~45° para proteger el hombro, sin ir al fallo.",
          sessionNote: ""
        },
        {
          id: "lun-2",
          name: "Remo con barra inclinado",
          muscleGroup: "espalda",
          images: [
            { src: "./images/remo-barra-1.svg", caption: "1. Inicio: espalda neutra, brazos estirados" },
            { src: "./images/remo-barra.jpg", caption: "2. Tirón hacia el abdomen bajo" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "42-45 kg",
          restLabel: "90s",
          restSeconds: 90,
          notes: "Espalda neutra y peso controlado para cuidar la zona lumbar.",
          sessionNote: ""
        },
        {
          id: "lun-3",
          name: "Flexiones con pies elevados",
          muscleGroup: "pecho",
          images: [
            { src: "./images/flexiones-pies-elevados-1.svg", caption: "1. Inicio en plancha recta elevada" },
            { src: "./images/flexiones-pies-elevados.jpg", caption: "2. Bajada controlada cuidando hombro" }
          ],
          setsReps: "3 series × 10-15 reps",
          weight: "Peso corporal",
          restLabel: "60-90s",
          restSeconds: 75,
          notes: "Cortar la serie si aparece molestia en la parte posterior del hombro.",
          sessionNote: ""
        },
        {
          id: "lun-4",
          name: "Elevaciones laterales con mancuernas",
          muscleGroup: "hombros",
          images: [
            { src: "./images/elevaciones-laterales-1.svg", caption: "1. Inicio: brazos abajo a los lados" },
            { src: "./images/elevaciones-laterales.svg", caption: "2. Subida a altura de hombro (~30° delante)" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "6 kg",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Brazos ligeramente adelantados (~30°).",
          sessionNote: ""
        },
        {
          id: "lun-5",
          name: "Curl de bíceps con barra",
          muscleGroup: "biceps",
          images: [
            { src: "./images/curl-biceps-barra-1.svg", caption: "1. Inicio: brazos extendidos sin balanceo" },
            { src: "./images/curl-biceps-barra.jpg", caption: "2. Subida limpia contrayendo bíceps" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "25 kg",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Técnica limpia sin balanceos ni tirones lumbares.",
          sessionNote: ""
        },
        {
          id: "lun-6",
          name: "Extensión de tríceps por encima de la cabeza con mancuerna",
          muscleGroup: "triceps",
          images: [
            { src: "./images/extension-triceps-cabeza.svg", caption: "1. Bajada controlada detrás de la cabeza" },
            { src: "./images/extension-triceps-cabeza-2.svg", caption: "2. Extensión completa hacia arriba" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Alternativa: press francés con mancuernas tumbado si tira del hombro o limita la movilidad.",
          sessionNote: ""
        },
        {
          id: "lun-7",
          name: "Elevaciones de piernas colgado (Hanging Leg Raises)",
          muscleGroup: "core",
          images: [
            { src: "./images/elevaciones-piernas-colgado-1.svg", caption: "1. Colgado estable sin balanceo" },
            { src: "./images/elevaciones-piernas-colgado.jpg", caption: "2. Subir piernas/rodillas enrollando pelvis" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "Peso corporal",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Buscar enrollar la pelvis; si la elasticidad limita subirlas rectas, flexionar rodillas hacia el pecho controlando el balanceo.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "martes",
      dayIndex: 2,
      shortName: "Mar",
      name: "Martes",
      title: "Pierna + Core (Abdomen bajo)",
      subtitle: "Tren inferior controlado y abdomen",
      type: "strength",
      hasCore: true,
      isRestDay: false,
      exercises: [
        {
          id: "mar-1",
          name: "Sentadilla con barra",
          muscleGroup: "pierna",
          images: [
            { src: "./images/sentadilla-barra-1.svg", caption: "1. Inicio de pie con espalda neutra" },
            { src: "./images/sentadilla-barra.jpg", caption: "2. Bajada hasta rango cómodo sin redondear" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "~30 kg",
          restLabel: "90-120s",
          restSeconds: 105,
          notes: "Limitar el rango de movimiento a lo que permita la flexibilidad actual sin redondear la zona lumbar.",
          sessionNote: ""
        },
        {
          id: "mar-2",
          name: "Peso muerto rumano",
          muscleGroup: "pierna",
          images: [
            { src: "./images/peso-muerto-rumano-1.svg", caption: "1. De pie: barra pegada, rodillas suaves" },
            { src: "./images/peso-muerto-rumano.jpg", caption: "2. Cadera atrás hasta notar isquios y subir" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restLabel: "90-120s",
          restSeconds: 105,
          notes: "Subir al notar el estiramiento en los isquiotibiales sin forzar recorrido extra por falta de elasticidad.",
          sessionNote: ""
        },
        {
          id: "mar-3",
          name: "Sentadilla búlgara",
          muscleGroup: "pierna",
          images: [
            { src: "./images/sentadilla-bulgara-1.svg", caption: "1. Empeine atrás apoyado, tronco estable" },
            { src: "./images/sentadilla-bulgara.svg", caption: "2. Descenso controlado y subida firme" }
          ],
          setsReps: "2 series × 8-10 reps / pierna",
          weight: "Peso corporal",
          restLabel: "60-90s",
          restSeconds: 75,
          notes: "Descanso 60-90s entre piernas. Controlar el descenso; adaptable a peso corporal.",
          sessionNote: ""
        },
        {
          id: "mar-4",
          name: "Elevación de gemelos de pie",
          muscleGroup: "gemelos",
          images: [
            { src: "./images/elevacion-gemelos-1.svg", caption: "1. Bajada lenta estirando el gemelo" },
            { src: "./images/elevacion-gemelos.svg", caption: "2. Subida arriba con pausa breve apretando" }
          ],
          setsReps: "3 series × 15-20 reps",
          weight: "",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Pausa breve arriba apretando y bajada lenta.",
          sessionNote: ""
        },
        {
          id: "mar-5",
          name: "Encogimientos inversos (Reverse Crunches)",
          muscleGroup: "core",
          images: [
            { src: "./images/encogimientos-inversos-1.svg", caption: "1. Inicio: rodillas flexionadas con control" },
            { src: "./images/encogimientos-inversos.jpg", caption: "2. Enrollar pelvis despegando cadera" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "Peso corporal",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Enrollar la pelvis despegando ligeramente la cadera y bajar sin dejar caer las piernas de golpe.",
          sessionNote: ""
        },
        {
          id: "mar-6",
          name: "Elevaciones de piernas colgado (Hanging Leg Raises)",
          muscleGroup: "core",
          images: [
            { src: "./images/elevaciones-piernas-colgado-1.svg", caption: "1. Colgado estable sin balanceo" },
            { src: "./images/elevaciones-piernas-colgado.jpg", caption: "2. Subida controlada (o rodillas flexionadas)" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "Peso corporal",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Adaptable a rodillas flexionadas según elasticidad.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "miercoles",
      dayIndex: 3,
      shortName: "Mié",
      name: "Miércoles",
      title: "Descanso activo (Movilidad + Abdomen suave)",
      subtitle: "Elasticidad para patadas altas y activación suave",
      type: "mobility",
      hasCore: true,
      isRestDay: false,
      exercises: [
        {
          id: "mie-1",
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
          id: "mie-2",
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
          id: "mie-3",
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
          id: "mie-4",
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
          id: "mie-5",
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
        },
        {
          id: "mie-6",
          name: "Plancha abdominal (activación suave)",
          muscleGroup: "core",
          images: [
            { src: "./images/plancha-abdominal.jpg", caption: "1. Apoyo en antebrazos y activación core" },
            { src: "./images/plancha-abdominal-2.svg", caption: "2. Línea recta sin hundir zona lumbar" }
          ],
          setsReps: "2 series × 30-40s",
          weight: "Peso corporal",
          restLabel: "45s",
          restSeconds: 45,
          notes: "Línea recta sin hundir la zona lumbar.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "jueves",
      dayIndex: 4,
      shortName: "Jue",
      name: "Jueves",
      title: "Torso + Hombros + Abdomen",
      subtitle: "Trabajo con mancuernas, hombro posterior y abdomen",
      type: "strength",
      hasCore: true,
      isRestDay: false,
      exercises: [
        {
          id: "jue-1",
          name: "Press banca con mancuernas",
          muscleGroup: "pecho",
          images: [
            { src: "./images/press-banca-mancuernas-1.svg", caption: "1. Bajada controlada con codos a ~45°" },
            { src: "./images/press-banca-mancuernas.jpg", caption: "2. Empuje firme arriba" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restLabel: "90-120s",
          restSeconds: 105,
          notes: "Codos a ~45° para cuidar el hombro.",
          sessionNote: ""
        },
        {
          id: "jue-2",
          name: "Remo con mancuerna a una mano",
          muscleGroup: "espalda",
          images: [
            { src: "./images/remo-mancuerna-1.svg", caption: "1. Espalda recta, brazo estirado abajo" },
            { src: "./images/remo-mancuerna.jpg", caption: "2. Tirón llevando el codo hacia la cadera" }
          ],
          setsReps: "3 series × 15 reps / brazo",
          weight: "~10 kg",
          restLabel: "90s",
          restSeconds: 90,
          notes: "Espalda recta, codo hacia la cadera.",
          sessionNote: ""
        },
        {
          id: "jue-3",
          name: "Flexiones con pies elevados",
          muscleGroup: "pecho",
          images: [
            { src: "./images/flexiones-pies-elevados-1.svg", caption: "1. Inicio en plancha recta elevada" },
            { src: "./images/flexiones-pies-elevados.jpg", caption: "2. Bajada controlada cuidando hombro" }
          ],
          setsReps: "2-3 series × 10-15 reps",
          weight: "Peso corporal",
          restLabel: "60-90s",
          restSeconds: 75,
          notes: "Detener ante molestia posterior en el hombro.",
          sessionNote: ""
        },
        {
          id: "jue-4",
          name: "Elevaciones laterales con mancuernas",
          muscleGroup: "hombros",
          images: [
            { src: "./images/elevaciones-laterales-1.svg", caption: "1. Inicio: brazos abajo a los lados" },
            { src: "./images/elevaciones-laterales.svg", caption: "2. Proyección lateral ~30° hacia delante" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "6 kg",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Proyección ~30° hacia delante.",
          sessionNote: ""
        },
        {
          id: "jue-5",
          name: "Pájaros / Rear Delt Fly",
          muscleGroup: "hombros",
          images: [
            { src: "./images/pajaros-hombro-1.svg", caption: "1. Torso inclinado, brazos colgando" },
            { src: "./images/pajaros-hombro.svg", caption: "2. Apertura controlada con peso muy ligero" }
          ],
          setsReps: "2-3 series × 12-15 reps",
          weight: "Muy ligero",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Peso muy ligero; omitir o detener si molesta la zona posterior del hombro.",
          sessionNote: ""
        },
        {
          id: "jue-6",
          name: "Curl martillo con mancuernas",
          muscleGroup: "biceps",
          images: [
            { src: "./images/curl-martillo-1.svg", caption: "1. Brazos abajo con agarre neutro" },
            { src: "./images/curl-martillo.svg", caption: "2. Subida limpia sin balanceo" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "12 kg",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Agarre neutro y sin balanceo.",
          sessionNote: ""
        },
        {
          id: "jue-7",
          name: "Extensión de tríceps por encima de la cabeza",
          muscleGroup: "triceps",
          images: [
            { src: "./images/extension-triceps-cabeza.svg", caption: "1. Bajada controlada detrás de la cabeza" },
            { src: "./images/extension-triceps-cabeza-2.svg", caption: "2. Extensión completa hacia arriba" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Alternativa: press francés tumbado.",
          sessionNote: ""
        },
        {
          id: "jue-8",
          name: "Pasapiernas doble (abdomen)",
          muscleGroup: "core",
          images: [
            { src: "./images/pasapiernas-doble-1.svg", caption: "1. Centro entre las pesas" },
            { src: "./images/pasapiernas-doble.svg", caption: "2. Ambas piernas a la derecha → centro" },
            { src: "./images/pasapiernas-doble-3.svg", caption: "3. Ambas piernas a la izquierda → centro" }
          ],
          setsReps: "3 series × 8-10 pasadas completas",
          weight: "Pesas a los lados",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Sentado en el suelo con pesas a los lados: centro → ambas piernas a la derecha → centro → ambas piernas a la izquierda → centro.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "viernes",
      dayIndex: 5,
      shortName: "Vie",
      name: "Viernes",
      title: "Torso + Abdomen bajo (opcional)",
      subtitle: "Sesión opcional de cierre de semana",
      type: "optional",
      hasCore: true,
      isRestDay: false,
      exercises: [
        {
          id: "vie-1",
          name: "Press banca con mancuernas",
          muscleGroup: "pecho",
          images: [
            { src: "./images/press-banca-mancuernas-1.svg", caption: "1. Bajada controlada con codos a ~45°" },
            { src: "./images/press-banca-mancuernas.jpg", caption: "2. Empuje firme arriba" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restLabel: "90-120s",
          restSeconds: 105,
          notes: "Codos a ~45° para proteger el hombro.",
          sessionNote: ""
        },
        {
          id: "vie-2",
          name: "Remo con mancuerna a una mano",
          muscleGroup: "espalda",
          images: [
            { src: "./images/remo-mancuerna-1.svg", caption: "1. Espalda recta, brazo estirado abajo" },
            { src: "./images/remo-mancuerna.jpg", caption: "2. Tirón llevando el codo hacia la cadera" }
          ],
          setsReps: "3 series × 15 reps / brazo",
          weight: "~10 kg",
          restLabel: "90s",
          restSeconds: 90,
          notes: "Espalda recta, codo hacia la cadera.",
          sessionNote: ""
        },
        {
          id: "vie-3",
          name: "Elevaciones laterales con mancuernas",
          muscleGroup: "hombros",
          images: [
            { src: "./images/elevaciones-laterales-1.svg", caption: "1. Inicio: brazos abajo a los lados" },
            { src: "./images/elevaciones-laterales.svg", caption: "2. Proyección lateral ~30° hacia delante" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "6 kg",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Proyección ~30° hacia delante.",
          sessionNote: ""
        },
        {
          id: "vie-4",
          name: "Pájaros / Rear Delt Fly",
          muscleGroup: "hombros",
          images: [
            { src: "./images/pajaros-hombro-1.svg", caption: "1. Torso inclinado, brazos colgando" },
            { src: "./images/pajaros-hombro.svg", caption: "2. Apertura controlada con peso muy ligero" }
          ],
          setsReps: "2-3 series × 12-15 reps",
          weight: "Muy ligero",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Peso muy ligero; detener si aparece molestia en la zona posterior del hombro.",
          sessionNote: ""
        },
        {
          id: "vie-5",
          name: "Curl martillo con mancuernas",
          muscleGroup: "biceps",
          images: [
            { src: "./images/curl-martillo-1.svg", caption: "1. Brazos abajo con agarre neutro" },
            { src: "./images/curl-martillo.svg", caption: "2. Subida limpia sin balanceo" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "12 kg",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Agarre neutro y sin balanceo.",
          sessionNote: ""
        },
        {
          id: "vie-6",
          name: "Extensión de tríceps por encima de la cabeza",
          muscleGroup: "triceps",
          images: [
            { src: "./images/extension-triceps-cabeza.svg", caption: "1. Bajada controlada detrás de la cabeza" },
            { src: "./images/extension-triceps-cabeza-2.svg", caption: "2. Extensión completa hacia arriba" }
          ],
          setsReps: "3 series × 10-12 reps",
          weight: "",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Alternativa: press francés tumbado.",
          sessionNote: ""
        },
        {
          id: "vie-7",
          name: "Encogimientos inversos (Reverse Crunches)",
          muscleGroup: "core",
          images: [
            { src: "./images/encogimientos-inversos-1.svg", caption: "1. Inicio: rodillas flexionadas con control" },
            { src: "./images/encogimientos-inversos.jpg", caption: "2. Enrollar pelvis despegando cadera" }
          ],
          setsReps: "3 series × 12-15 reps",
          weight: "Peso corporal",
          restLabel: "60s",
          restSeconds: 60,
          notes: "Enrollar la pelvis despegando ligeramente la cadera y controlar la bajada.",
          sessionNote: ""
        }
      ]
    },
    {
      id: "sabado",
      dayIndex: 6,
      shortName: "Sáb",
      name: "Sábado",
      title: "Día libre / Recuperación",
      subtitle: "Descanso o actividad ligera opcional",
      type: "rest",
      hasCore: false,
      isRestDay: true,
      restSuggestions: [
        "Caminata suave de 30-45 min para activar circulación.",
        "10 min de estiramientos suaves de cadera e isquiotibiales si apetece.",
        "Priorizar hidratación, sueño y constancia nutricional."
      ],
      exercises: []
    },
    {
      id: "domingo",
      dayIndex: 0,
      shortName: "Dom",
      name: "Domingo",
      title: "Día libre / Recuperación",
      subtitle: "Descanso o actividad ligera opcional",
      type: "rest",
      hasCore: false,
      isRestDay: true,
      restSuggestions: [
        "Descanso completo para llegar fresco al torso del lunes.",
        "Movilidad articular ligera de hombros y cadera si sientes rigidez.",
        "Revisar pesos objetivo para la nueva semana."
      ],
      exercises: []
    }
  ]
};
