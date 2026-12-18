import type { Lesson } from './types';

// Lecciones de Historia y Ciencias Sociales. En `formulas` van los conceptos clave.
export const hLessons: Record<string, Lesson> = {
  'H::Cambios políticos, económicos, sociales y culturales del siglo XIX': {
    summary:
      'El siglo XIX es el siglo del **liberalismo**, el **republicanismo** y el **Estado-nación**. Las ideas de la Ilustración, la Revolución Francesa y la independencia de Estados Unidos se expanden por Europa y América: soberanía popular, separación de poderes, derechos individuales y gobiernos con constitución.\n\nAl mismo tiempo se construyen los Estados-nación: territorios con fronteras definidas, un gobierno central y una identidad nacional que se fomenta con símbolos, educación pública, ejércitos y una historia común.',
    keyPoints: [
      'Liberalismo político: libertades individuales, igualdad ante la ley, constitución y separación de poderes.',
      'Liberalismo económico: libre mercado y mínima intervención del Estado (Adam Smith).',
      'En América, las independencias (1810–1825) adoptan la república como forma de gobierno.',
      'En Europa, las revoluciones de 1830 y 1848 presionan contra las monarquías restauradas en 1815.',
      'El nacionalismo impulsa la unificación de Italia (1861) y de Alemania (1871).',
      'El Estado-nación se construye "desde arriba": escuelas, servicio militar, censos, mapas, himnos y fiestas patrias.',
    ],
    formulas: [
      { label: 'Soberanía popular', value: 'El poder reside en el pueblo (la nación) y no en el rey.' },
      { label: 'Estado-nación', value: 'Organización política con territorio, población, gobierno soberano e identidad nacional compartida.' },
      { label: 'Nacionalismo', value: 'Ideología que afirma que cada nación debe tener su propio Estado y exalta la identidad nacional.' },
      { label: 'Voto censitario', value: 'Solo votan quienes tienen cierta renta, propiedad o educación. Fue la norma en el siglo XIX.' },
    ],
    examples: [
      {
        title: 'Relacionar ideas y procesos',
        problem: '¿Qué idea liberal se expresa en una constitución que establece poderes Ejecutivo, Legislativo y Judicial independientes?',
        steps: [
          'Identifica el elemento central: poderes distintos e independientes.',
          'Esa es la separación de poderes, planteada por Montesquieu.',
          'Su objetivo es limitar el poder y evitar el absolutismo.',
        ],
        answer: 'La separación de poderes',
      },
    ],
    commonMistakes: [
      'Confundir liberalismo (libertades individuales) con democracia (sufragio universal). En el siglo XIX muchos liberales defendían el voto censitario.',
      'Creer que el Estado-nación es natural. Fue construido por los gobiernos durante el siglo XIX.',
    ],
    practice: [
      {
        question: '¿Cuál fue el principal detonante externo de los procesos de independencia en Hispanoamérica?',
        options: ['La Revolución Industrial', 'La invasión napoleónica a España en 1808', 'La Primera Guerra Mundial', 'El Congreso de Viena'],
        correctIndex: 1,
        solution: 'La captura de Fernando VII por Napoleón generó un vacío de poder. En América se formaron juntas que terminaron en independencias.',
      },
      {
        question: '¿Qué medida es un ejemplo de construcción de identidad nacional en el siglo XIX?',
        options: ['La creación de sistemas de educación pública', 'La fundación de la ONU', 'La Reforma Agraria', 'El voto femenino'],
        correctIndex: 0,
        solution: 'La escuela pública enseñaba una lengua, una historia y unos símbolos comunes. Era una herramienta clave del Estado-nación.',
      },
      {
        question: '¿Qué procesos de unificación nacional ocurren en Europa en la segunda mitad del siglo XIX?',
        options: ['Francia e Inglaterra', 'Italia y Alemania', 'España y Portugal', 'Rusia y Austria'],
        correctIndex: 1,
        solution: 'Italia se unifica en 1861 y Alemania en 1871, impulsadas por el nacionalismo.',
      },
    ],
    paesTip: 'Las preguntas suelen entregar una fuente (un artículo de una constitución o un discurso) y piden identificar qué idea refleja. Busca palabras como soberanía, libertad, igualdad o nación.',
  },

  'H::Chile durante el siglo XIX': {
    summary:
      'Tras la independencia (1818), Chile vive un periodo de **organización de la República** (1823–1830) con varios ensayos constitucionales. Tras la guerra civil de 1829–1830 se impone el orden **conservador** con la **Constitución de 1833**: Ejecutivo fuerte, orden y estabilidad.\n\nEn lo económico, Chile se inserta en el mercado mundial como **exportador de materias primas**: plata, cobre y trigo primero, y salitre después de la Guerra del Pacífico (1879–1884). Hacia 1900, la sociedad se transforma: crecen las ciudades, aparecen la clase media y el proletariado, y estalla la **cuestión social**.',
    keyPoints: [
      'Organización de la República (1823–1830): ensayos constitucionales (federal de 1826, liberal de 1828).',
      'República Conservadora (1831–1861): Constitución de 1833, Diego Portales, presidentes por diez años.',
      'República Liberal (1861–1891): reformas que limitan el poder presidencial y leyes laicas (1883–1884).',
      'Guerra del Pacífico: Chile gana Tarapacá y Antofagasta, y con ellas el salitre.',
      'Guerra civil de 1891: el Congreso derrota a Balmaceda y comienza la República Parlamentaria.',
      'Cuestión social: problemas de vivienda, salud y trabajo que afectan a los sectores populares hacia 1900.',
    ],
    formulas: [
      { label: 'Orden portaliano', value: 'Modelo político conservador basado en un Ejecutivo fuerte, el orden público y la obediencia a la autoridad.' },
      { label: 'Economía primario-exportadora', value: 'Crecimiento basado en exportar materias primas (trigo, cobre, salitre) e importar manufacturas.' },
      { label: 'Cuestión social', value: 'Conjunto de problemas sociales del cambio de siglo: conventillos, enfermedades, bajos salarios y movimientos obreros.' },
      { label: 'Leyes laicas', value: 'Cementerios laicos, matrimonio civil y registro civil (1883–1884). Reducen la influencia de la Iglesia en el Estado.' },
    ],
    examples: [
      {
        title: 'Analizar un efecto económico',
        problem: '¿Por qué el ciclo del salitre hizo vulnerable la economía chilena?',
        steps: [
          'El salitre era la principal fuente de ingresos fiscales.',
          'Su precio dependía de la demanda externa.',
          'Cuando apareció el salitre sintético (Primera Guerra Mundial) y llegó la crisis de 1929, los ingresos se derrumbaron.',
        ],
        answer: 'Por la dependencia de un solo producto y de la demanda externa (monoexportación).',
      },
    ],
    commonMistakes: [
      'Confundir la Constitución de 1833 (conservadora, presidencialista) con la de 1925.',
      'Creer que la República Parlamentaria fue un régimen parlamentario puro. La Constitución de 1833 siguió vigente; cambió la práctica política.',
    ],
    practice: [
      {
        question: '¿Qué característica tenía la Constitución de 1833?',
        options: ['Sufragio universal', 'Ejecutivo fuerte y voto censitario', 'Separación de Iglesia y Estado', 'Régimen federal'],
        correctIndex: 1,
        solution: 'La Constitución de 1833 otorgaba amplias facultades al Presidente y exigía requisitos de propiedad o renta para votar. La religión católica era la oficial.',
      },
      {
        question: '¿Qué territorio incorpora Chile como resultado de la Guerra del Pacífico?',
        options: ['Magallanes', 'La Araucanía', 'Tarapacá y Antofagasta', 'Rapa Nui'],
        correctIndex: 2,
        solution: 'Tras la guerra, Chile incorpora Tarapacá (de Perú) y Antofagasta (de Bolivia), ricas en salitre.',
      },
      {
        question: '¿Cuál de estos fenómenos forma parte de la cuestión social?',
        options: ['Las leyes laicas', 'Los conventillos y las epidemias en las ciudades', 'La Constitución de 1925', 'La reforma agraria'],
        correctIndex: 1,
        solution: 'Los conventillos (viviendas colectivas precarias), las enfermedades y los bajos salarios eran expresiones de la cuestión social.',
      },
    ],
    paesTip: 'Usa la línea de tiempo de esta sección: muchas preguntas piden ordenar hitos o reconocer qué pasaba en Chile mientras ocurría algo en Europa.',
  },

  'H::Europa, América y Chile durante la primera mitad del siglo XX': {
    summary:
      'La Primera Guerra Mundial (1914–1918) y la **crisis de 1929** desprestigian al Estado liberal y al libre mercado. Surgen alternativas:\nEn Europa, los **totalitarismos** (fascismo italiano, nazismo alemán, estalinismo soviético).\nEn América Latina, los **populismos** (Vargas en Brasil, Perón en Argentina) con líderes carismáticos y apoyo de masas.\nY en varios países, los inicios del **Estado de bienestar**, donde el Estado garantiza derechos sociales.\n\nEn Chile, la crisis de 1929 golpea fuerte y el Estado asume un rol activo: Constitución de 1925, Frente Popular (1938) y creación de la CORFO (1939) para industrializar el país.',
    keyPoints: [
      'Totalitarismo: partido único, culto al líder, propaganda, control de la vida privada y represión.',
      'La crisis de 1929 provoca desempleo masivo y caída del comercio mundial.',
      'Populismo: líder carismático, apoyo de sectores populares urbanos, nacionalismo económico y Estado protector.',
      'Estado de bienestar: el Estado asegura salud, educación, pensiones y seguro de desempleo (Keynes).',
      'Modelo ISI (industrialización por sustitución de importaciones): producir en el país lo que antes se importaba.',
      'En Chile: leyes sociales de 1924, Código del Trabajo de 1931 y gobiernos radicales (1938–1952).',
    ],
    formulas: [
      { label: 'Totalitarismo', value: 'Régimen que busca controlar todos los aspectos de la vida social e individual mediante un partido único y el terror.' },
      { label: 'Keynesianismo', value: 'Teoría de John M. Keynes: el Estado debe gastar e invertir para reactivar la economía en las crisis.' },
      { label: 'Modelo ISI', value: 'Estrategia de desarrollo que protege y fomenta la industria nacional para reemplazar importaciones.' },
      { label: 'Populismo', value: 'Estilo político con un líder que se presenta como representante directo del pueblo, con fuerte apoyo de masas.' },
    ],
    examples: [
      {
        title: 'Distinguir modelos',
        problem: 'Un gobierno crea empresas estatales, protege la industria nacional con aranceles y amplía la legislación laboral. ¿A qué modelo corresponde?',
        steps: [
          'El Estado interviene en la economía y fomenta la industria: rasgo del modelo ISI.',
          'Amplía derechos laborales: rasgo del Estado benefactor.',
          'Ejemplo chileno: los gobiernos radicales y la CORFO.',
        ],
        answer: 'Modelo de desarrollo hacia adentro (ISI) con Estado benefactor',
      },
    ],
    commonMistakes: [
      'Confundir totalitarismo con cualquier dictadura. El totalitarismo busca controlar también la vida privada y movilizar a las masas.',
      'Creer que el populismo es solo un insulto. En la PAES se analiza como fenómeno histórico con rasgos concretos.',
    ],
    practice: [
      {
        question: '¿Qué rasgo comparten el fascismo italiano y el nazismo alemán?',
        options: ['Pluripartidismo', 'Culto al líder y partido único', 'Libre mercado sin intervención', 'Internacionalismo proletario'],
        correctIndex: 1,
        solution: 'Ambos se basaron en un líder (Mussolini, Hitler), un partido único y la propaganda de masas.',
      },
      {
        question: '¿Qué institución creó el Estado chileno en 1939 para impulsar la industrialización?',
        options: ['CORFO', 'CODELCO', 'Banco Central', 'ENAP'],
        correctIndex: 0,
        solution: 'La Corporación de Fomento de la Producción (CORFO) se creó en 1939, durante el gobierno de Pedro Aguirre Cerda.',
      },
      {
        question: '¿Qué efecto tuvo la crisis de 1929 en las ideas económicas?',
        options: [
          'Reforzó el liberalismo clásico',
          'Impulsó una mayor intervención del Estado en la economía',
          'Eliminó los aranceles en todo el mundo',
          'Provocó la creación de la Unión Europea',
        ],
        correctIndex: 1,
        solution: 'La crisis mostró los límites del libre mercado sin regulación y dio paso a políticas keynesianas e intervención estatal.',
      },
    ],
  },

  'H::Segunda mitad del siglo XX y nuevo orden internacional': {
    summary:
      'Tras la Segunda Guerra Mundial se crea un **nuevo orden mundial**. Se funda la **ONU** (1945) para mantener la paz y en 1948 se aprueba la **Declaración Universal de los Derechos Humanos**. El mundo se divide en dos bloques en la **Guerra Fría**: Estados Unidos (capitalismo, democracia liberal) y la URSS (comunismo, economía planificada).\n\nAl mismo tiempo, las colonias de Asia y África se independizan en el proceso de **descolonización**, y surge el Tercer Mundo.',
    keyPoints: [
      'ONU: Asamblea General (todos los países) y Consejo de Seguridad (con 5 miembros permanentes con derecho a veto).',
      'La Declaración Universal de DD.HH. (1948) establece derechos para todas las personas, sin distinción.',
      'Guerra Fría (1947–1991): carrera armamentista, guerras indirectas (Corea, Vietnam), propaganda y espionaje.',
      'Plan Marshall (EE.UU.) para reconstruir Europa Occidental; OTAN (1949) contra Pacto de Varsovia (1955).',
      'Descolonización: India (1947) y gran parte de África en los años 60.',
      'Movimiento de Países No Alineados: países que rechazan alinearse con alguno de los bloques.',
    ],
    formulas: [
      { label: 'Guerra Fría', value: 'Conflicto entre EE.UU. y la URSS sin enfrentamiento militar directo entre ambos.' },
      { label: 'Descolonización', value: 'Proceso por el cual las colonias europeas en Asia y África se independizan tras 1945.' },
      { label: 'Tercer Mundo', value: 'Países que no pertenecían a ninguno de los dos bloques, en su mayoría excolonias.' },
      { label: 'Derecho a veto', value: 'Facultad de EE.UU., Rusia, China, Francia y Reino Unido de bloquear resoluciones del Consejo de Seguridad.' },
    ],
    examples: [
      {
        title: 'Analizar el contexto',
        problem: '¿Por qué la Revolución Cubana (1959) es relevante para la Guerra Fría en América Latina?',
        steps: [
          'Cuba se alinea con la URSS a pocos kilómetros de EE.UU.',
          'EE.UU. responde con la Alianza para el Progreso y apoyo a gobiernos anticomunistas.',
          'La región pasa a ser un escenario de disputa entre los bloques.',
        ],
        answer: 'Porque llevó el conflicto bipolar a la región y cambió la política de EE.UU. hacia América Latina.',
      },
    ],
    commonMistakes: [
      'Creer que la Guerra Fría fue una guerra directa entre EE.UU. y la URSS.',
      'Confundir la Sociedad de las Naciones (1919) con la ONU (1945).',
    ],
    practice: [
      {
        question: '¿Cuál fue un objetivo central de la creación de la ONU en 1945?',
        options: ['Repartir las colonias africanas', 'Mantener la paz y la seguridad internacional', 'Crear una moneda mundial', 'Unificar Europa'],
        correctIndex: 1,
        solution: 'La Carta de la ONU establece como propósito mantener la paz y la seguridad internacionales y fomentar la cooperación.',
      },
      {
        question: '¿Qué caracterizó a la Guerra Fría?',
        options: [
          'Un enfrentamiento militar directo entre EE.UU. y la URSS',
          'Una rivalidad ideológica y geopolítica entre dos bloques',
          'La alianza de EE.UU. y la URSS contra Alemania',
          'El fin de la carrera armamentista',
        ],
        correctIndex: 1,
        solution: 'La Guerra Fría fue una disputa ideológica, política y económica, con guerras indirectas pero sin un choque directo entre las superpotencias.',
      },
      {
        question: '¿En qué década se independizó la mayor parte de los países africanos?',
        options: ['1920', '1940', '1960', '1990'],
        correctIndex: 2,
        solution: '1960 es conocido como el "año de África": 17 países se independizaron ese año.',
      },
    ],
  },

  'H::La sociedad chilena a mediados del siglo XX': {
    summary:
      'Entre 1930 y 1970, Chile se vuelve un país urbano. Por la crisis del campo y la industrialización, miles de personas emigran a las ciudades, sobre todo a Santiago: es la **migración campo-ciudad**. Las ciudades no tienen viviendas ni servicios suficientes y aparecen las **poblaciones callampa** y, después, las **tomas de terreno**.\n\nLa pobreza es extendida: mortalidad infantil alta, desnutrición y analfabetismo. El Estado responde con políticas de vivienda, salud (Servicio Nacional de Salud, 1952) y educación.',
    keyPoints: [
      'Causas de la migración: bajos salarios e inquilinaje en el campo, y expectativas de trabajo industrial en la ciudad.',
      'Consecuencias: crecimiento explosivo de Santiago, déficit habitacional y marginalidad urbana.',
      'Poblaciones callampa: asentamientos precarios que "brotaban" en la periferia.',
      'Tomas de terreno: ocupaciones organizadas, como La Victoria (1957).',
      'El Estado amplía su rol: CORVI (vivienda), SNS (salud) y expansión de la educación.',
    ],
    formulas: [
      { label: 'Migración campo-ciudad', value: 'Desplazamiento masivo de población rural a las ciudades en busca de mejores condiciones de vida.' },
      { label: 'Inquilinaje', value: 'Sistema del campo chileno donde el trabajador vivía en la hacienda a cambio de trabajo, con escasos derechos.' },
      { label: 'Marginalidad', value: 'Situación de grupos excluidos de los beneficios del desarrollo: vivienda, servicios y empleo formal.' },
    ],
    examples: [
      {
        title: 'Causa y consecuencia',
        problem: '¿Qué relación existe entre la migración campo-ciudad y la aparición de poblaciones callampa?',
        steps: [
          'Llegan más personas a la ciudad de las que el mercado y el Estado pueden alojar.',
          'Se produce un déficit habitacional.',
          'Los migrantes construyen viviendas precarias en terrenos periféricos.',
        ],
        answer: 'La migración generó un déficit habitacional que se expresó en asentamientos precarios.',
      },
    ],
    commonMistakes: [
      'Atribuir la migración a una sola causa. Es un fenómeno con factores de expulsión (campo) y de atracción (ciudad).',
    ],
    practice: [
      {
        question: '¿Qué factor de atracción explica la migración del campo a la ciudad a mediados del siglo XX?',
        options: ['El fin de la industria', 'Las expectativas de empleo industrial y servicios', 'La reforma agraria de 1990', 'El auge del salitre'],
        correctIndex: 1,
        solution: 'La industrialización impulsada por el Estado generaba expectativas de trabajo y mejores salarios en la ciudad.',
      },
      {
        question: '¿Qué problema urbano fue consecuencia directa de la migración masiva?',
        options: ['Exceso de viviendas', 'Déficit habitacional', 'Despoblamiento de Santiago', 'Fin de la pobreza'],
        correctIndex: 1,
        solution: 'El rápido crecimiento de la población urbana superó la oferta de viviendas.',
      },
      {
        question: '¿Qué indicador reflejaba la extendida pobreza de mediados del siglo XX?',
        options: ['Baja mortalidad infantil', 'Alta mortalidad infantil y desnutrición', 'Alto consumo de bienes durables', 'Pleno empleo'],
        correctIndex: 1,
        solution: 'La mortalidad infantil y la desnutrición eran altas, sobre todo en sectores populares.',
      },
    ],
  },

  'H::La Dictadura Militar (1973-1990) y el retorno a la democracia': {
    summary:
      'El **11 de septiembre de 1973** las Fuerzas Armadas derrocan al gobierno de Salvador Allende. Comienza una dictadura encabezada por Augusto Pinochet que cierra el Congreso, prohíbe los partidos políticos y comete **violaciones sistemáticas a los derechos humanos** (ejecuciones, desapariciones, tortura, exilio).\n\nEn lo económico se aplica el **modelo neoliberal** (Chicago boys): apertura comercial, privatizaciones y reducción del Estado. La **Constitución de 1980** institucionaliza el régimen. Tras la crisis de 1982 y las protestas desde 1983, el **plebiscito de 1988** da el triunfo al "No" y en 1990 asume Patricio Aylwin.',
    keyPoints: [
      'Hay distintas interpretaciones historiográficas del golpe: unas enfatizan la crisis y polarización previa; otras, la responsabilidad de quienes lo planificaron y el apoyo externo. La PAES pide distinguirlas, no tomar partido.',
      'Supresión del Estado de derecho: estado de sitio, Congreso clausurado, prensa censurada.',
      'Organismos de represión: DINA (1973–1977) y luego CNI.',
      'Modelo neoliberal: libre mercado, privatización de empresas estatales, AFP (1980), apertura al comercio exterior.',
      'Factores del retorno a la democracia: crisis económica de 1982, protestas nacionales, rol de la Iglesia (Vicaría de la Solidaridad), presión internacional y acuerdo de la oposición.',
      'Informe Rettig (1991) y Valech (2004) documentan las violaciones a los DD.HH.',
    ],
    formulas: [
      { label: 'Neoliberalismo', value: 'Modelo que reduce el rol del Estado, privatiza empresas y servicios, y deja la asignación de recursos al mercado.' },
      { label: 'Estado de derecho', value: 'Situación en que gobernantes y gobernados están sometidos a la ley y los derechos están garantizados.' },
      { label: 'Detenido desaparecido', value: 'Persona detenida por agentes del Estado cuyo paradero se desconoce.' },
      { label: 'Transición', value: 'Paso de la dictadura a la democracia, pactado y gradual en el caso chileno (1988–1990).' },
    ],
    examples: [
      {
        title: 'Evaluar factores',
        problem: '¿Qué factor fue decisivo para que la oposición derrotara a la dictadura en el plebiscito de 1988?',
        steps: [
          'Las protestas desde 1983 mostraron el descontento, pero no derribaron el régimen.',
          'La oposición decidió participar en el plebiscito previsto por la propia Constitución de 1980.',
          'Se unió en la Concertación de Partidos por el No y movilizó la inscripción electoral.',
        ],
        answer: 'La unidad de la oposición y su decisión de competir en el plebiscito.',
      },
    ],
    commonMistakes: [
      'Presentar una sola interpretación del golpe como "la verdad". La PAES evalúa reconocer interpretaciones distintas en las fuentes.',
      'Confundir el plebiscito de 1980 (Constitución) con el de 1988 (continuidad de Pinochet).',
    ],
    practice: [
      {
        question: '¿Qué medida es característica del modelo económico aplicado durante la Dictadura?',
        options: ['Nacionalización del cobre', 'Privatización de empresas estatales', 'Reforma agraria', 'Creación de la CORFO'],
        correctIndex: 1,
        solution: 'El modelo neoliberal privatizó empresas públicas y abrió la economía. La nacionalización del cobre fue en 1971 y la CORFO en 1939.',
      },
      {
        question: '¿Qué ocurrió en el plebiscito del 5 de octubre de 1988?',
        options: ['Se aprobó la Constitución de 1980', 'Ganó la opción "No"', 'Se eligió a Patricio Aylwin', 'Se disolvió el Congreso'],
        correctIndex: 1,
        solution: 'El "No" se impuso con cerca del 56 %, lo que obligó a convocar elecciones en 1989.',
      },
      {
        question: '¿Qué institución tuvo un rol central en la defensa de los derechos humanos durante la Dictadura?',
        options: ['La CNI', 'La Vicaría de la Solidaridad', 'La DINA', 'El Consejo de Estado'],
        correctIndex: 1,
        solution: 'La Vicaría de la Solidaridad, de la Iglesia católica, brindó asistencia legal y registró denuncias. La DINA y la CNI eran organismos represivos.',
      },
    ],
    paesTip: 'Cuando te den dos fuentes con visiones distintas del golpe, la pregunta suele ser qué factor enfatiza cada autor, no cuál tiene razón.',
  },

  'H::Estado, democracia y ciudadanía': {
    summary:
      'La **democracia** es una forma de gobierno donde el poder emana del pueblo, que elige a sus autoridades en elecciones libres y periódicas. Pero no es solo votar: incluye respeto a los derechos humanos, Estado de derecho, separación de poderes, pluralismo y participación.\n\nLa **ciudadanía** es la condición de quienes tienen derechos y deberes políticos en un Estado. En Chile son ciudadanos los chilenos mayores de 18 años que no han sido condenados a pena aflictiva.',
    keyPoints: [
      'Fundamentos de la democracia: soberanía popular, dignidad humana, libertad e igualdad.',
      'Atributos: elecciones libres, pluralismo político, alternancia en el poder, Estado de derecho.',
      'Dimensiones: representativa (elegir autoridades) y participativa (plebiscitos, organizaciones, iniciativas).',
      'Problemáticas: desigualdad, corrupción, baja participación, desconfianza en las instituciones.',
      'Libertad, igualdad y solidaridad son valores que a veces entran en tensión y que la democracia busca equilibrar.',
    ],
    formulas: [
      { label: 'Ciudadanía', value: 'Conjunto de derechos y deberes políticos (votar, ser elegido) de las personas en un Estado.' },
      { label: 'Pluralismo', value: 'Existencia y respeto de distintas ideas, partidos y grupos en la sociedad.' },
      { label: 'Estado de derecho', value: 'Todos, incluidas las autoridades, están sometidos a la ley.' },
      { label: 'Soberanía', value: 'En Chile reside en la Nación y se ejerce por el pueblo en elecciones y plebiscitos, y por las autoridades.' },
    ],
    examples: [
      {
        title: 'Reconocer un atributo',
        problem: 'Un país celebra elecciones, pero el gobierno controla los medios y prohíbe los partidos de oposición. ¿Es una democracia plena?',
        steps: [
          'Hay elecciones, pero no hay pluralismo ni libertad de expresión.',
          'Sin oposición ni información libre, la elección no es competitiva.',
        ],
        answer: 'No. Le faltan atributos esenciales: pluralismo y libertades.',
      },
    ],
    commonMistakes: ['Reducir la democracia solo a votar.', 'Confundir nacionalidad con ciudadanía: un niño chileno tiene nacionalidad pero aún no ciudadanía.'],
    practice: [
      {
        question: '¿Cuál de estos es un atributo de un régimen democrático?',
        options: ['Partido único', 'Alternancia en el poder', 'Censura previa', 'Elecciones sin oposición'],
        correctIndex: 1,
        solution: 'La posibilidad de que distintos grupos lleguen al gobierno (alternancia) es propia de la democracia.',
      },
      {
        question: '¿Qué es un plebiscito?',
        options: [
          'Una elección de diputados',
          'Una consulta en que la ciudadanía aprueba o rechaza una propuesta',
          'Un fallo de la Corte Suprema',
          'Un decreto presidencial',
        ],
        correctIndex: 1,
        solution: 'En un plebiscito la ciudadanía decide directamente sobre una propuesta, como en 1988 o en los plebiscitos constitucionales de 2020 y 2022.',
      },
      {
        question: '¿Qué problema de la democracia se relaciona con la baja confianza en los partidos y el Congreso?',
        options: ['Crisis de representación', 'Exceso de participación', 'Separación de poderes', 'Pluralismo'],
        correctIndex: 0,
        solution: 'Cuando la ciudadanía no se siente representada por sus autoridades se habla de crisis de representación.',
      },
    ],
  },

  'H::Institucionalidad democrática en Chile': {
    summary:
      'Chile es una **república democrática** con un régimen **presidencial**: el Presidente es jefe de Estado y de Gobierno. El poder se divide en tres: el **Ejecutivo** (Presidente y ministros), el **Legislativo** (Congreso bicameral: Cámara de Diputadas y Diputados y Senado) y el **Judicial** (tribunales, con la Corte Suprema a la cabeza).\n\nAdemás existen órganos autónomos que controlan y equilibran el poder: Contraloría, Banco Central, Ministerio Público, Tribunal Constitucional y Servicio Electoral.',
    keyPoints: [
      'Presidente: elegido por 4 años, sin reelección inmediata.',
      'Diputados: 155, elegidos por 4 años. Senadores: 50, elegidos por 8 años.',
      'Las leyes se aprueban en ambas cámaras y el Presidente puede vetarlas.',
      'La Contraloría controla la legalidad de los actos de la administración.',
      'El Tribunal Constitucional revisa que las leyes se ajusten a la Constitución.',
      'Gobierno regional: gobernadores regionales electos y delegados presidenciales designados.',
    ],
    formulas: [
      { label: 'Régimen presidencial', value: 'El Presidente concentra la jefatura del Estado y del Gobierno, y no depende de la confianza del Congreso.' },
      { label: 'Contrapesos', value: 'Mecanismos para que cada poder limite a los otros: veto, acusación constitucional, control de constitucionalidad.' },
      { label: 'Órgano autónomo', value: 'Institución que no depende de ningún poder del Estado (Banco Central, Contraloría, Servel).' },
    ],
    examples: [
      {
        title: 'Identificar la institución',
        problem: '¿Qué institución debe pronunciarse si un decreto del gobierno podría ser ilegal?',
        steps: ['El control de legalidad de los actos de la administración lo hace la Contraloría General de la República (toma de razón).'],
        answer: 'La Contraloría',
      },
    ],
    commonMistakes: ['Confundir el Ministerio Público (fiscalías, investigan delitos) con el Poder Judicial (tribunales, juzgan).', 'Pensar que el Congreso puede destituir al Presidente por razones políticas: la acusación constitucional exige causales específicas.'],
    practice: [
      {
        question: '¿Por cuántos años se elige a un senador en Chile?',
        options: ['4', '6', '8', '10'],
        correctIndex: 2,
        solution: 'Los senadores duran 8 años y se renuevan por parcialidades cada 4 años.',
      },
      {
        question: '¿Qué órgano autónomo es responsable de la política monetaria y de controlar la inflación?',
        options: ['Contraloría', 'Banco Central', 'Ministerio de Hacienda', 'Servel'],
        correctIndex: 1,
        solution: 'El Banco Central es autónomo y su objetivo principal es la estabilidad de precios.',
      },
      {
        question: '¿Qué institución investiga los delitos y ejerce la acción penal?',
        options: ['La Corte Suprema', 'El Ministerio Público', 'El Senado', 'Carabineros'],
        correctIndex: 1,
        solution: 'El Ministerio Público (fiscales) dirige la investigación de los delitos. Los tribunales juzgan.',
      },
    ],
  },

  'H::La democracia en la sociedad de la información': {
    summary:
      'Los **medios de comunicación** y las **tecnologías digitales** cambiaron la forma en que la ciudadanía se informa y participa. Ofrecen **oportunidades**: acceso masivo a información, nuevas formas de participación, fiscalización del poder y gobierno digital. También traen **riesgos**: desinformación (noticias falsas), concentración de medios, polarización, burbujas de filtro y vulneración de la privacidad.\n\nUna ciudadanía democrática necesita **alfabetización mediática**: saber evaluar fuentes, contrastar información y reconocer intereses detrás de un mensaje.',
    keyPoints: [
      'La libertad de expresión y el acceso a la información son pilares de la democracia.',
      'La concentración de la propiedad de los medios reduce el pluralismo informativo.',
      'Desinformación: información falsa difundida a propósito para engañar o manipular.',
      'Los algoritmos de redes sociales tienden a mostrarte lo que ya piensas (cámaras de eco).',
      'Ley de Transparencia (2008, vigente desde 2009): cualquier persona puede pedir información pública.',
      'Protección de datos personales: un derecho frente al uso masivo de información.',
    ],
    formulas: [
      { label: 'Pluralismo informativo', value: 'Diversidad de medios y puntos de vista disponibles para la ciudadanía.' },
      { label: 'Desinformación', value: 'Contenido falso o engañoso difundido de forma deliberada.' },
      { label: 'Brecha digital', value: 'Desigualdad en el acceso y uso de las tecnologías de la información.' },
    ],
    examples: [
      {
        title: 'Evaluar una fuente',
        problem: 'Circula en redes un video que atribuye una frase a una autoridad, sin fecha ni fuente. ¿Qué debería hacer un ciudadano antes de compartirlo?',
        steps: ['Verificar la fuente original.', 'Contrastar con medios confiables o verificadores de datos.', 'Revisar fecha y contexto.'],
        answer: 'Contrastar la información antes de difundirla.',
      },
    ],
    commonMistakes: ['Ver solo ventajas o solo riesgos en la tecnología. La PAES pide reconocer ambos.'],
    practice: [
      {
        question: '¿Qué riesgo para la democracia se asocia a la concentración de la propiedad de los medios?',
        options: ['Más pluralismo', 'Menor diversidad de puntos de vista', 'Más transparencia', 'Mayor participación'],
        correctIndex: 1,
        solution: 'Si pocos dueños controlan los medios, disminuye la variedad de enfoques disponibles.',
      },
      {
        question: '¿Qué permite la Ley de Transparencia en Chile?',
        options: [
          'Acceder a datos personales de otras personas',
          'Solicitar información de los órganos del Estado',
          'Censurar medios de comunicación',
          'Votar por internet',
        ],
        correctIndex: 1,
        solution: 'La Ley 20.285 establece el derecho de acceso a la información pública de los órganos del Estado.',
      },
      {
        question: '¿Cuál es una oportunidad de las tecnologías para la participación ciudadana?',
        options: ['Las cámaras de eco', 'La brecha digital', 'Las consultas y peticiones en línea', 'La desinformación'],
        correctIndex: 2,
        solution: 'Las plataformas digitales facilitan consultas ciudadanas, peticiones y fiscalización del poder.',
      },
    ],
  },

  'H::El acceso a la justicia y el resguardo de los derechos': {
    summary:
      'El **Poder Judicial** resuelve conflictos aplicando la ley mediante tribunales independientes. En Chile, la Corte Suprema está en la cima, seguida por las Cortes de Apelaciones y los tribunales de primera instancia (civiles, de garantía, orales en lo penal, de familia, laborales).\n\nDesde el año 2000 se implementó la **Reforma Procesal Penal**: los juicios pasaron a ser orales y públicos, con funciones separadas entre quien investiga (Ministerio Público), quien defiende (Defensoría Penal Pública) y quien juzga (tribunales).',
    keyPoints: [
      'Independencia judicial: los jueces no deben depender del gobierno ni del Congreso.',
      'Presunción de inocencia: toda persona es inocente hasta que se demuestre lo contrario.',
      'Debido proceso: derecho a defensa, a un juez imparcial y a un juicio justo.',
      'Recurso de protección: acción ante la Corte de Apelaciones cuando se vulneran derechos constitucionales.',
      'Recurso de amparo: protege la libertad personal ante detenciones ilegales.',
      'La Defensoría Penal Pública asegura defensa gratuita a quien no puede pagarla.',
    ],
    formulas: [
      { label: 'Ministerio Público', value: 'Investiga los delitos y acusa (fiscales). No juzga.' },
      { label: 'Tribunal de garantía', value: 'Protege los derechos del imputado durante la investigación.' },
      { label: 'Tribunal oral en lo penal', value: 'Realiza el juicio y dicta sentencia.' },
    ],
    examples: [
      {
        title: 'Elegir el recurso',
        problem: 'Una persona es detenida sin orden judicial ni flagrancia. ¿Qué recurso puede presentar?',
        steps: ['Se afecta la libertad personal.', 'El recurso que la protege es el de amparo (habeas corpus).'],
        answer: 'Recurso de amparo',
      },
    ],
    commonMistakes: ['Confundir recurso de protección (derechos constitucionales en general) con recurso de amparo (libertad personal).'],
    practice: [
      {
        question: '¿Qué cambio introdujo la Reforma Procesal Penal en Chile?',
        options: ['Juicios escritos y secretos', 'Juicios orales y públicos', 'Eliminó a los fiscales', 'Suprimió la Corte Suprema'],
        correctIndex: 1,
        solution: 'La reforma reemplazó el sistema inquisitivo escrito por juicios orales y públicos, con fiscales y defensores.',
      },
      {
        question: '¿Qué principio establece que nadie puede ser considerado culpable sin una sentencia?',
        options: ['Presunción de inocencia', 'Soberanía popular', 'Separación de poderes', 'Probidad'],
        correctIndex: 0,
        solution: 'La presunción de inocencia es base del debido proceso.',
      },
      {
        question: '¿Qué institución garantiza defensa gratuita a imputados sin recursos?',
        options: ['Ministerio Público', 'Defensoría Penal Pública', 'Contraloría', 'Corte Suprema'],
        correctIndex: 1,
        solution: 'La Defensoría Penal Pública entrega defensa a quien no tiene abogado.',
      },
    ],
  },

  'H::Funcionamiento del mercado': {
    summary:
      'El **mercado** es el espacio donde compradores (**demanda**) y vendedores (**oferta**) intercambian bienes y servicios. El precio se forma donde ambas fuerzas se encuentran: el **precio de equilibrio**.\n\nCuando algo cambia (gustos, ingresos, costos, clima), las curvas se desplazan y el precio se ajusta. El **Estado** interviene para corregir fallas del mercado: monopolios, colusión, externalidades negativas o falta de información.',
    keyPoints: [
      'Ley de la demanda: si el precio sube, la cantidad demandada baja (y viceversa).',
      'Ley de la oferta: si el precio sube, la cantidad ofrecida sube.',
      'Exceso de demanda (escasez) hace subir el precio; exceso de oferta lo hace bajar.',
      'Factores que desplazan la demanda: ingreso, gustos, precio de bienes sustitutos y complementarios.',
      'Factores que desplazan la oferta: costos de producción, tecnología, clima, impuestos.',
      'Fallas de mercado: monopolio, colusión, externalidades e información asimétrica. Organismos como la FNE y el SERNAC protegen la competencia y al consumidor.',
    ],
    formulas: [
      { label: 'Precio de equilibrio', value: 'Precio en que la cantidad ofrecida es igual a la demandada.' },
      { label: 'Bien sustituto', value: 'Puede reemplazar a otro (mantequilla y margarina). Si sube uno, aumenta la demanda del otro.' },
      { label: 'Bien complementario', value: 'Se consume junto a otro (auto y bencina). Si sube uno, baja la demanda del otro.' },
      { label: 'Colusión', value: 'Acuerdo ilegal entre empresas para fijar precios o repartirse el mercado.' },
    ],
    examples: [
      {
        title: 'Predecir el efecto',
        problem: 'Una helada destruye gran parte de la cosecha de paltas. ¿Qué pasa con su precio?',
        steps: ['La helada reduce la oferta (la curva se desplaza a la izquierda).', 'Con la misma demanda y menos oferta, hay escasez.', 'El precio sube.'],
        answer: 'El precio sube',
      },
    ],
    commonMistakes: ['Confundir un cambio en la cantidad demandada (por precio) con un desplazamiento de la demanda (por otros factores).'],
    practice: [
      {
        question: 'Si sube el precio del té, ¿qué ocurre con la demanda de café, considerando que son sustitutos?',
        options: ['Disminuye', 'Aumenta', 'No cambia', 'Desaparece'],
        correctIndex: 1,
        solution: 'Al encarecerse el té, algunos consumidores lo reemplazan por café: su demanda aumenta.',
      },
      {
        question: '¿Qué ocurre cuando el precio está por debajo del equilibrio?',
        options: ['Exceso de oferta', 'Exceso de demanda (escasez)', 'Equilibrio', 'Deflación'],
        correctIndex: 1,
        solution: 'A precio bajo, la gente quiere comprar más de lo que se ofrece: hay escasez y el precio tiende a subir.',
      },
      {
        question: '¿Qué organismo chileno investiga la colusión entre empresas?',
        options: ['SERNAC', 'Fiscalía Nacional Económica', 'Banco Central', 'Contraloría'],
        correctIndex: 1,
        solution: 'La FNE investiga atentados a la libre competencia y los lleva al Tribunal de Defensa de la Libre Competencia.',
      },
    ],
  },

  'H::Modelos de desarrollo y política económica': {
    summary:
      'Un **modelo de desarrollo** es la estrategia que sigue un país para crecer y mejorar el bienestar. En Chile se han aplicado principalmente dos: el **desarrollo hacia adentro** (ISI, 1930–1973), con un Estado empresario que protege la industria nacional, y el **desarrollo hacia afuera** o **neoliberal** (desde 1975), con apertura comercial, exportaciones y mercado.\n\nCada modelo tiene **impactos sociales** (empleo, desigualdad, pobreza) y **medioambientales** (contaminación, uso de recursos naturales). Hoy se discute el **desarrollo sostenible**: crecer sin comprometer a las generaciones futuras.',
    keyPoints: [
      'Política fiscal: decisiones sobre gasto público e impuestos (Ministerio de Hacienda).',
      'Política monetaria: control de la inflación mediante la tasa de interés (Banco Central).',
      'Modelo ISI: aranceles altos, empresas estatales, mercado interno. Problemas: inflación, déficit fiscal.',
      'Modelo neoliberal: apertura, privatizaciones, exportaciones. Logros: crecimiento y menor pobreza. Críticas: desigualdad y dependencia de materias primas.',
      'Externalidades negativas: costos que una actividad impone a terceros (contaminación de una minera o termoeléctrica).',
      'Desarrollo sostenible: equilibrio entre crecimiento económico, equidad social y cuidado ambiental.',
    ],
    formulas: [
      { label: 'Desarrollo sostenible', value: 'Satisfacer las necesidades del presente sin comprometer las de las generaciones futuras (Informe Brundtland, 1987).' },
      { label: 'Inflación', value: 'Aumento sostenido y generalizado de los precios.' },
      { label: 'Zona de sacrificio', value: 'Territorio con alta concentración de industrias contaminantes, como Quintero-Puchuncaví.' },
    ],
    examples: [
      {
        title: 'Comparar modelos',
        problem: 'Un país baja sus aranceles y firma tratados de libre comercio. ¿Qué modelo aplica?',
        steps: ['Bajar aranceles abre la economía al exterior.', 'Los TLC buscan expandir exportaciones.', 'Son rasgos del desarrollo hacia afuera.'],
        answer: 'Modelo de desarrollo hacia afuera (neoliberal)',
      },
    ],
    commonMistakes: ['Confundir política fiscal (gasto e impuestos) con política monetaria (tasa de interés, Banco Central).'],
    practice: [
      {
        question: '¿Qué herramienta usa el Banco Central para controlar la inflación?',
        options: ['El presupuesto de la nación', 'La tasa de política monetaria', 'Los aranceles', 'El salario mínimo'],
        correctIndex: 1,
        solution: 'El Banco Central sube o baja la tasa de política monetaria para influir en el crédito y la inflación.',
      },
      {
        question: '¿Qué rasgo caracterizó al modelo de industrialización por sustitución de importaciones?',
        options: ['Apertura total al comercio', 'Protección de la industria nacional con aranceles', 'Privatización de empresas', 'Eliminación del Estado empresario'],
        correctIndex: 1,
        solution: 'El modelo ISI protegía la industria local con aranceles y creaba empresas estatales.',
      },
      {
        question: '¿Qué es una externalidad negativa?',
        options: [
          'Un beneficio para quien produce',
          'Un costo que una actividad impone a terceros sin compensarlos',
          'Un impuesto a las importaciones',
          'Una baja en los precios',
        ],
        correctIndex: 1,
        solution: 'Ejemplo: la contaminación de una industria afecta la salud de vecinos que no participan del negocio.',
      },
    ],
  },

  'H::Derechos laborales': {
    summary:
      'Los **derechos laborales** protegen a quienes trabajan: contrato, salario mínimo, jornada limitada, descanso, seguridad social, sindicalización y huelga. En Chile surgieron como respuesta a la **cuestión social**: las primeras leyes sociales son de 1924 y el **Código del Trabajo** es de 1931.\n\nLos **movimientos sociales y sindicatos** fueron clave para conquistarlos. Hoy el mundo del trabajo enfrenta nuevas tendencias: trabajo por aplicaciones, teletrabajo, automatización e informalidad.',
    keyPoints: [
      'Leyes sociales de 1924: contrato de trabajo, seguro obrero, sindicatos, jornada de 8 horas.',
      'Código del Trabajo de 1931: reúne y ordena la legislación laboral.',
      'La Dirección del Trabajo fiscaliza el cumplimiento de la ley laboral.',
      'Ley de 40 horas (2023): reduce gradualmente la jornada semanal de 45 a 40 horas al año 2028.',
      'Tendencias actuales: trabajo en plataformas digitales, teletrabajo (ley de 2020), informalidad y automatización.',
      'La OIT (Organización Internacional del Trabajo) promueve estándares laborales en el mundo.',
    ],
    formulas: [
      { label: 'Sindicato', value: 'Organización de trabajadores para defender sus intereses y negociar colectivamente.' },
      { label: 'Negociación colectiva', value: 'Proceso en que un sindicato y el empleador acuerdan condiciones de trabajo.' },
      { label: 'Informalidad', value: 'Trabajo sin contrato ni cotizaciones, sin acceso a seguridad social.' },
    ],
    examples: [
      {
        title: 'Relacionar procesos',
        problem: '¿Por qué las leyes sociales de 1924 se relacionan con la cuestión social?',
        steps: [
          'La cuestión social mostraba condiciones laborales extremas y conflictos obreros.',
          'La presión de movimientos obreros y militares jóvenes ("ruido de sables") llevó a aprobar leyes laborales.',
        ],
        answer: 'Fueron una respuesta del Estado a los problemas y demandas que expresaba la cuestión social.',
      },
    ],
    commonMistakes: ['Pensar que los derechos laborales fueron concedidos sin conflicto: fueron resultado de luchas sociales y negociación política.'],
    practice: [
      {
        question: '¿En qué año se promulgó el primer Código del Trabajo en Chile?',
        options: ['1907', '1924', '1931', '1980'],
        correctIndex: 2,
        solution: 'El Código del Trabajo se dictó en 1931, durante el gobierno de Carlos Ibáñez.',
      },
      {
        question: '¿Qué tendencia actual del trabajo plantea nuevos desafíos a los derechos laborales?',
        options: ['El inquilinaje', 'El trabajo en plataformas digitales', 'El salitre', 'El voto censitario'],
        correctIndex: 1,
        solution: 'El trabajo por aplicaciones (reparto, transporte) plantea preguntas sobre contrato, cotizaciones y protección social.',
      },
      {
        question: '¿Qué institución fiscaliza el cumplimiento de la legislación laboral en Chile?',
        options: ['Dirección del Trabajo', 'SERNAC', 'Servel', 'Banco Central'],
        correctIndex: 0,
        solution: 'La Dirección del Trabajo fiscaliza a los empleadores y recibe denuncias.',
      },
    ],
  },
};
