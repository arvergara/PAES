import type { Lesson } from './types';

// Lecciones de Competencia Lectora. Los textos de ejemplo son breves y originales.
export const lLessons: Record<string, Lesson> = {
  'L::Localizar': {
    summary:
      '**Localizar** es encontrar información que está escrita en el texto. Parece la habilidad más fácil, pero la PAES casi nunca copia la frase literal: la pregunta usa **sinónimos o paráfrasis**, y las alternativas incorrectas mezclan palabras del texto con datos que no dice.\n\nLa regla de oro: la respuesta correcta tiene que poder señalarse con el dedo en el texto. Si para justificarla tienes que suponer algo, ya no es localizar.',
    keyPoints: [
      'Lee primero la pregunta e identifica qué dato buscas (quién, cuándo, cuánto, dónde, qué).',
      'Vuelve al texto y busca la zona donde aparece ese dato, aunque use otras palabras.',
      'Compara cada alternativa con lo que dice el texto, no con lo que tú sabes del tema.',
      'Descarta alternativas que agregan, exageran o cambian un detalle (todos/algunos, siempre/a veces).',
      'Ojo con las preguntas en negativo: "¿qué NO se menciona?" o "es FALSO que…".',
    ],
    formulas: [
      { label: 'Información explícita', value: 'La que está escrita en el texto, aunque con otras palabras.' },
      { label: 'Paráfrasis', value: 'Decir lo mismo con palabras distintas. "Disminuyó a la mitad" = "se redujo en un 50 %".' },
      { label: 'Distractor', value: 'Alternativa que usa palabras del texto, pero dice algo que el texto no dice.' },
    ],
    examples: [
      {
        title: 'Paráfrasis',
        problem:
          'Texto: "El humedal del Batuco alberga más de cien especies de aves, muchas de ellas migratorias, que llegan cada primavera desde el hemisferio norte."\nPregunta: Según el texto, ¿qué ocurre en el humedal durante la primavera?',
        steps: [
          'Busca "primavera" en el texto: aparece al final.',
          'Lo que ocurre: llegan aves desde el hemisferio norte.',
          'La respuesta correcta lo dirá con otras palabras, por ejemplo: "arriban aves migratorias provenientes del norte".',
        ],
        answer: 'Llegan aves migratorias desde el hemisferio norte.',
      },
    ],
    commonMistakes: [
      'Elegir la alternativa que "suena" al texto porque repite sus palabras, sin revisar que diga lo mismo.',
      'Responder con conocimiento propio en lugar de lo que dice el texto.',
      'No notar un cambio de cuantificador: el texto dice "muchas" y la alternativa dice "todas".',
    ],
    practice: [
      {
        question:
          'Texto: "En 2023, el reciclaje de vidrio en la comuna aumentó un 30 %, aunque el de plástico se mantuvo estable."\n¿Qué afirma el texto?',
        options: [
          'El reciclaje de plástico aumentó un 30 %.',
          'El reciclaje de vidrio creció, mientras que el de plástico no varió.',
          'El reciclaje total de la comuna se triplicó.',
          'El plástico se recicla más que el vidrio.',
        ],
        correctIndex: 1,
        solution: 'El texto dice que el vidrio aumentó y el plástico "se mantuvo estable" (no varió). Las otras alternativas cambian datos o comparan algo que el texto no compara.',
      },
      {
        question:
          'Texto: "La biblioteca abrirá de lunes a viernes de 9 a 18 horas; los sábados, solo en la mañana."\n¿Cuál alternativa es FALSA según el texto?',
        options: ['Abre los sábados.', 'Atiende los martes a las 10 horas.', 'Abre los domingos en la mañana.', 'Cierra a las 18 horas los días de semana.'],
        correctIndex: 2,
        solution: 'El texto no menciona los domingos. Las demás alternativas se pueden comprobar en el texto.',
      },
      {
        question:
          'Texto: "El autor, que había vivido su infancia en Valparaíso, se instaló en París a los treinta años."\n¿Dónde transcurrió la infancia del autor?',
        options: ['En París', 'En Valparaíso', 'En Santiago', 'El texto no lo dice'],
        correctIndex: 1,
        solution: '"Había vivido su infancia en Valparaíso". París es donde se instaló de adulto.',
      },
    ],
    paesTip: 'En localizar, el error más común es apurarse. Marca en el texto la frase exacta que justifica tu respuesta antes de elegirla.',
  },

  'L::Interpretar': {
    summary:
      '**Interpretar** es entender lo que el texto quiere decir aunque no lo diga directamente: hacer **inferencias**, reconocer la **idea principal**, relacionar partes del texto (causa/consecuencia, problema/solución) y explicar para qué sirve un elemento (un ejemplo, una cita, una pregunta).\n\nUna buena inferencia siempre se apoya en pistas del texto (marcas textuales). No es imaginar: es deducir.',
    keyPoints: [
      'Idea principal: lo que resume todo el párrafo o texto. Las demás ideas la apoyan.',
      'Inferencia: conclusión lógica a partir de lo que el texto dice.',
      'Conectores como "por lo tanto", "sin embargo" y "ya que" muestran la relación entre ideas.',
      'Función de un ejemplo: ilustrar o aclarar una idea general.',
      'Función de una cita de experto: dar autoridad o respaldar una afirmación.',
      'Síntesis: resumir sin agregar información ni opinar.',
    ],
    formulas: [
      { label: 'Causa / consecuencia', value: 'Conectores: porque, ya que, debido a / por lo tanto, en consecuencia, así que.' },
      { label: 'Contraste', value: 'Conectores: sin embargo, pero, no obstante, aunque, a pesar de.' },
      { label: 'Idea principal', value: 'Enunciado que engloba a todas las demás ideas del fragmento.' },
      { label: 'Inferencia válida', value: 'Se deduce del texto; no lo contradice y no requiere suponer datos nuevos.' },
    ],
    examples: [
      {
        title: 'Inferencia',
        problem:
          'Texto: "Cuando Marta llegó al andén, el tren ya se alejaba. Miró su reloj, suspiró y se sentó en la banca a esperar el siguiente."\nPregunta: ¿Qué se puede inferir?',
        steps: [
          'Pista 1: el tren ya se alejaba cuando ella llegó.',
          'Pista 2: espera el siguiente.',
          'Conclusión apoyada en el texto: Marta perdió el tren.',
          'No se puede inferir por qué llegó tarde: el texto no da pistas sobre eso.',
        ],
        answer: 'Marta perdió el tren que quería tomar.',
      },
      {
        title: 'Función de un elemento',
        problem:
          'Texto: "Las ciudades pueden reducir el calor urbano con más árboles. En Medellín, por ejemplo, los corredores verdes bajaron la temperatura hasta en 2 °C."\nPregunta: ¿Qué función cumple la mención de Medellín?',
        steps: [
          'Primero se plantea una idea general: los árboles reducen el calor.',
          'Luego "por ejemplo" introduce un caso concreto.',
          'Ese caso respalda la idea general con un dato.',
        ],
        answer: 'Ejemplificar y respaldar la afirmación anterior.',
      },
    ],
    commonMistakes: [
      'Elegir una inferencia que es razonable en la vida real, pero que el texto no permite deducir.',
      'Confundir la idea principal con un detalle llamativo.',
      'Ignorar el conector "sin embargo": lo importante suele venir después.',
    ],
    practice: [
      {
        question:
          'Texto: "Aunque la aplicación prometía ahorrar tiempo, la mayoría de los usuarios la desinstaló a la semana por sus constantes fallas."\n¿Qué relación hay entre las fallas y la desinstalación?',
        options: ['Problema / solución', 'Causa / consecuencia', 'Categoría / ejemplo', 'Comparación'],
        correctIndex: 1,
        solution: 'Las fallas son la causa ("por sus constantes fallas") y la desinstalación es la consecuencia.',
      },
      {
        question:
          'Texto: "Los océanos absorben cerca de un cuarto del CO₂ que emitimos. Esto frena el calentamiento, pero acidifica el agua y daña a corales y moluscos."\n¿Cuál es la idea principal?',
        options: [
          'Los corales están en peligro.',
          'Los océanos absorben CO₂, lo que tiene un efecto positivo y uno negativo.',
          'El calentamiento global no existe gracias a los océanos.',
          'Los moluscos producen CO₂.',
        ],
        correctIndex: 1,
        solution: 'La idea que engloba todo es la absorción de CO₂ y su doble efecto. Los corales son un detalle; las alternativas C y D contradicen o distorsionan el texto.',
      },
      {
        question:
          'Texto: "Pedro guardó el paraguas en la mochila, se puso la parka y salió mirando las nubes."\n¿Qué se infiere?',
        options: ['Pedro odia la lluvia.', 'Pedro cree que podría llover.', 'Está lloviendo a cántaros.', 'Pedro va a la playa.'],
        correctIndex: 1,
        solution: 'Las pistas (paraguas, parka, mirar las nubes) indican que se prepara por si llueve. No se puede afirmar que esté lloviendo ni que odie la lluvia.',
      },
    ],
    paesTip: 'Antes de leer las alternativas, intenta responder con tus palabras. Luego busca la alternativa que diga lo mismo.',
  },

  'L::Evaluar': {
    summary:
      '**Evaluar** es leer críticamente: juzgar la **intención** del autor, su **postura y tono**, la **calidad de la información** (¿es suficiente?, ¿es confiable?, ¿es coherente?) y si los **recursos** que usa (imágenes, tipografía, registro, ejemplos) son pertinentes para su propósito.\n\nTambién incluye aplicar lo leído a un **nuevo contexto**: "¿qué opinaría el autor sobre…?".',
    keyPoints: [
      'Intención comunicativa: informar, persuadir, entretener, criticar, advertir, etc.',
      'Tono: actitud del emisor (irónico, crítico, entusiasta, neutro, nostálgico, alarmista).',
      'Modalizadores ("lamentablemente", "sin duda", "quizás") revelan la postura del autor.',
      'La información es suficiente si alcanza para sostener lo que se afirma.',
      'Una fuente es confiable si es identificable, experta y verificable.',
      'Recursos no lingüísticos (negritas, imágenes, gráficos) se evalúan según si ayudan al propósito del texto.',
    ],
    formulas: [
      { label: 'Postura', value: 'Posición del emisor frente al tema: a favor, en contra, matizada.' },
      { label: 'Modalización', value: 'Marcas del lenguaje que muestran la subjetividad del emisor.' },
      { label: 'Registro', value: 'Formal o informal, según la situación y el destinatario.' },
      { label: 'Pertinencia', value: 'Si un elemento es adecuado y útil para el propósito del texto.' },
    ],
    examples: [
      {
        title: 'Reconocer el tono',
        problem:
          'Texto: "Qué gran idea cerrar la única biblioteca del barrio: así los niños tendrán más tiempo para mirar pantallas."\nPregunta: ¿Cuál es el tono del emisor?',
        steps: [
          'Dice "qué gran idea", pero lo que describe es algo negativo.',
          'Dice lo contrario de lo que piensa para criticar.',
          'Eso es ironía.',
        ],
        answer: 'Irónico y crítico',
      },
    ],
    commonMistakes: [
      'Confundir el tema del texto con la intención del autor.',
      'Leer una ironía de forma literal.',
      'Juzgar si estás de acuerdo con el autor, cuando la pregunta pide evaluar cómo argumenta.',
    ],
    practice: [
      {
        question:
          'Un afiche dice en letras grandes "¡Vacúnate hoy!" junto a la foto de una familia sonriente y los horarios del consultorio. ¿Cuál es su propósito principal?',
        options: ['Informar sobre la historia de las vacunas', 'Persuadir a las personas para que se vacunen', 'Entretener con una historia familiar', 'Criticar al consultorio'],
        correctIndex: 1,
        solution: 'El imperativo "¡Vacúnate!" y la imagen positiva buscan convencer. Los horarios apoyan esa acción.',
      },
      {
        question:
          'Texto: "Según un estudio, el café mejora la memoria." ¿Qué falta para evaluar la confiabilidad de la información?',
        options: ['Un ejemplo personal', 'Saber quién hizo el estudio, cuándo y con qué muestra', 'Una opinión del autor', 'Una imagen de café'],
        correctIndex: 1,
        solution: '"Un estudio" sin autor, fecha ni método no se puede verificar. Esos datos permiten juzgar su confiabilidad.',
      },
      {
        question:
          'Texto: "Lamentablemente, la ciudad sigue priorizando los autos por sobre los peatones." ¿Qué revela la palabra "lamentablemente"?',
        options: ['Un dato estadístico', 'La valoración negativa del emisor', 'Una pregunta retórica', 'Un ejemplo'],
        correctIndex: 1,
        solution: 'Es un modalizador: muestra que al emisor le parece mal la situación que describe.',
      },
    ],
    paesTip: 'Cuando pregunten por el tono o la actitud, subraya los adjetivos y adverbios valorativos del texto: ahí está la respuesta.',
  },

  'L::Textos no literarios (expositivos y argumentativos)::Conocimientos evaluados': {
    summary:
      'Los textos **no literarios** de la PAES son principalmente **expositivos** (informan o explican un tema: artículos de divulgación, noticias, infografías) y **argumentativos** (buscan convencer: columnas de opinión, cartas al director, editoriales, discursos).\n\nEn los argumentativos, lo central es identificar la **tesis** (lo que el autor quiere demostrar), los **argumentos** que la sostienen, las **estrategias** que usa para persuadir y las posibles **falacias** (fallas en el razonamiento).',
    keyPoints: [
      'Tesis: la postura central del autor. Suele estar al inicio o al final.',
      'Argumentos: razones que apoyan la tesis (datos, ejemplos, autoridad, causa-efecto, analogía).',
      'Contraargumento: idea contraria que el autor presenta para refutarla.',
      'Hecho: se puede verificar. Opinión: expresa un juicio o valoración.',
      'Falacias frecuentes: generalización apresurada, ataque a la persona (ad hominem), falso dilema, exageración.',
      'Estructura expositiva típica: introducción, desarrollo y conclusión; o problema y solución.',
    ],
    formulas: [
      { label: 'Tesis', value: 'Afirmación central que el emisor busca defender.' },
      { label: 'Argumento de autoridad', value: 'Se apoya en la opinión de un experto o institución reconocida.' },
      { label: 'Ad hominem', value: 'Falacia que ataca a la persona en vez de refutar su argumento.' },
      { label: 'Generalización apresurada', value: 'Concluir algo general a partir de pocos casos.' },
      { label: 'Falso dilema', value: 'Presentar solo dos opciones cuando hay más.' },
    ],
    examples: [
      {
        title: 'Identificar la tesis',
        problem:
          'Texto: "Las ciclovías no son un lujo. Reducen la contaminación, mejoran la salud y descongestionan las calles. Por eso, el municipio debería duplicarlas."\nPregunta: ¿Cuál es la tesis?',
        steps: [
          'Busca qué quiere lograr el autor: que el municipio duplique las ciclovías.',
          'Las razones (contaminación, salud, congestión) son los argumentos.',
          '"Por eso" introduce la conclusión, que aquí coincide con la tesis.',
        ],
        answer: 'El municipio debería duplicar las ciclovías.',
      },
      {
        title: 'Detectar una falacia',
        problem:
          'Texto: "No hay que escuchar la propuesta de la diputada sobre transporte: ella ni siquiera usa la micro."\nPregunta: ¿Qué falla argumentativa hay?',
        steps: ['No se discute la propuesta.', 'Se descalifica a la persona que la hace.'],
        answer: 'Falacia ad hominem (ataque a la persona)',
      },
    ],
    commonMistakes: [
      'Confundir el tema (las ciclovías) con la tesis (hay que duplicarlas).',
      'Creer que un dato numérico siempre es un hecho confiable: también hay que evaluar su fuente.',
      'Confundir un argumento con un ejemplo aislado.',
    ],
    practice: [
      {
        question: '¿Cuál de estos enunciados es una opinión?',
        options: [
          'Chile tiene 16 regiones.',
          'El Metro de Santiago tiene más de 140 km de vías.',
          'El Metro es la mejor forma de moverse por la ciudad.',
          'La línea 1 se inauguró en 1975.',
        ],
        correctIndex: 2,
        solution: '"La mejor forma" es un juicio de valor. Las demás afirmaciones se pueden verificar.',
      },
      {
        question: 'Texto: "Conocí a dos estudiantes que usan IA y ambos sacaron malas notas. Está claro que la IA perjudica el aprendizaje." ¿Qué falacia comete?',
        options: ['Ad hominem', 'Generalización apresurada', 'Argumento de autoridad', 'Falso dilema'],
        correctIndex: 1,
        solution: 'Concluye algo general a partir de solo dos casos.',
      },
      {
        question: 'Texto: "O prohibimos los celulares en clases, o la educación chilena seguirá en caída libre." ¿Qué falacia es?',
        options: ['Falso dilema', 'Generalización apresurada', 'Ad hominem', 'Analogía'],
        correctIndex: 0,
        solution: 'Plantea solo dos opciones extremas, como si no existieran otras alternativas.',
      },
    ],
    paesTip: 'Para encontrar la tesis, pregúntate: "si el autor solo pudiera decir una frase, ¿cuál sería?".',
  },

  'L::Textos literarios (narraciones)::Conocimientos evaluados': {
    summary:
      'En los textos **narrativos** (cuentos, fragmentos de novela) la PAES evalúa si entiendes la historia y cómo está construida: **personajes** (qué quieren, cómo cambian, cómo se relacionan), **narrador** (quién cuenta y desde dónde), **tiempo y espacio**, **conflicto** y **tema**.\n\nTambién pregunta por **recursos literarios**: saltos temporales, historias paralelas, símbolos, tópicos literarios y personajes tipo.',
    keyPoints: [
      'Narrador protagonista: cuenta su propia historia en primera persona.',
      'Narrador testigo: cuenta en primera persona lo que le pasa a otro.',
      'Narrador omnisciente: en tercera persona, sabe todo, incluso lo que piensan los personajes.',
      'Conflicto: el problema o tensión que mueve la historia.',
      'Tema: la idea universal de fondo (la soledad, el poder, la muerte, la injusticia), distinta del argumento.',
      'Recursos de tiempo: analepsis (flashback, salto al pasado) y prolepsis (anticipación del futuro).',
    ],
    formulas: [
      { label: 'Analepsis', value: 'Interrupción del relato para narrar algo ocurrido antes.' },
      { label: 'In media res', value: 'El relato comienza en medio de la acción.' },
      { label: 'Símbolo', value: 'Elemento concreto que representa una idea abstracta (una paloma = la paz).' },
      { label: 'Tópico literario', value: 'Tema recurrente en la literatura: carpe diem, amor imposible, viaje del héroe.' },
      { label: 'Personaje tipo', value: 'Personaje que encarna un rasgo reconocible: el pícaro, el avaro, la madrastra.' },
    ],
    examples: [
      {
        title: 'Identificar el narrador',
        problem:
          'Fragmento: "Juan no sabía que su hermano lo esperaba en la estación. Mientras tanto, a cien kilómetros, Rosa pensaba en lo que nunca se atrevió a decirle."\nPregunta: ¿Qué tipo de narrador es?',
        steps: [
          'Narra en tercera persona.',
          'Sabe lo que Juan no sabe y lo que piensa Rosa en otro lugar.',
          'Conoce los pensamientos de varios personajes: es omnisciente.',
        ],
        answer: 'Narrador omnisciente',
      },
    ],
    commonMistakes: [
      'Confundir el autor (persona real) con el narrador (voz que cuenta dentro del relato).',
      'Confundir argumento (lo que pasa) con tema (la idea de fondo).',
      'No notar un salto temporal y leer los hechos en el orden equivocado.',
    ],
    practice: [
      {
        question: 'Fragmento: "Yo nunca entendí por qué mi abuela guardaba esas cartas; solo cuando murió me atreví a leerlas." ¿Qué tipo de narrador es?',
        options: ['Omnisciente', 'Protagonista', 'Testigo', 'Objetivo'],
        correctIndex: 1,
        solution: 'Narra en primera persona su propia experiencia (no entender, atreverse a leer): es narrador protagonista.',
      },
      {
        question: 'Un relato comienza con el protagonista ya anciano y luego vuelve a contar su infancia. ¿Qué recurso se usa?',
        options: ['Prolepsis', 'Analepsis', 'Caja china', 'Historias paralelas'],
        correctIndex: 1,
        solution: 'Volver al pasado desde el presente del relato es una analepsis (flashback).',
      },
      {
        question: 'En un cuento, un pescador lucha durante días contra un gran pez y vuelve sin nada, pero orgulloso. ¿Cuál podría ser el tema?',
        options: ['La pesca artesanal', 'La perseverancia y la dignidad frente a la derrota', 'Los peces del océano', 'El clima del mar'],
        correctIndex: 1,
        solution: 'El argumento es la pesca; el tema es la idea universal que transmite: la perseverancia y la dignidad.',
      },
    ],
    paesTip: 'En preguntas sobre personajes, busca qué hacen y dicen. Las acciones del texto son la evidencia de sus motivaciones.',
  },
};
