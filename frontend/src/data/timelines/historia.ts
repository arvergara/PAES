// Líneas de tiempo de Historia PAES: cuatro periodos, cada uno con una línea
// para el mundo (Europa y América) y otra para Chile, para leerlas en paralelo.

export interface TimelineEvent {
  year: string;
  title: string;
  detail: string;
}

export interface TimelinePeriod {
  id: string;
  label: string;
  range: string;
  /** Idea central del periodo, para leer antes de los hitos. */
  overview: string;
  world: TimelineEvent[];
  chile: TimelineEvent[];
}

export const historiaTimelines: TimelinePeriod[] = [
  {
    id: 'xix-1',
    label: '1ª mitad del siglo XIX',
    range: '1800 – 1850',
    overview:
      'Las ideas liberales y republicanas de la Ilustración y la Revolución Francesa se expanden. La invasión de Napoleón a España abre la crisis que lleva a las independencias en América. Chile se independiza y construye un Estado republicano bajo el orden conservador (portaliano) y la Constitución de 1833.',
    world: [
      { year: '1804', title: 'Napoleón se corona emperador', detail: 'Expande por Europa las ideas y códigos de la Revolución Francesa a través de sus conquistas.' },
      { year: '1808', title: 'Invasión napoleónica a España', detail: 'Napoleón captura al rey Fernando VII. En América surgen juntas de gobierno que gobiernan en su nombre: es el detonante de las independencias.' },
      { year: '1810 – 1825', title: 'Independencias hispanoamericanas', detail: 'Se forman las nuevas repúblicas. Líderes como Bolívar y San Martín encabezan campañas continentales.' },
      { year: '1815', title: 'Congreso de Viena', detail: 'Tras la derrota de Napoleón en Waterloo, las monarquías europeas intentan restaurar el orden absolutista anterior.' },
      { year: '1830', title: 'Revoluciones liberales y primer ferrocarril de pasajeros', detail: 'Revolución de Julio en Francia. Se inaugura la línea Liverpool–Manchester: la Revolución Industrial se acelera.' },
      { year: '1848', title: 'Revoluciones de 1848 y Manifiesto Comunista', detail: 'Ola revolucionaria en Europa ("Primavera de los pueblos") con demandas liberales, nacionalistas y sociales. Marx y Engels publican el Manifiesto Comunista.' },
    ],
    chile: [
      { year: '1810', title: 'Primera Junta Nacional de Gobierno', detail: 'El 18 de septiembre se forma una junta que gobierna en nombre de Fernando VII. Comienza la Patria Vieja.' },
      { year: '1814', title: 'Desastre de Rancagua', detail: 'Derrota patriota que inicia la Reconquista española (1814–1817).' },
      { year: '1817 – 1818', title: 'Chacabuco, Independencia y Maipú', detail: 'El Ejército de los Andes vence en Chacabuco (1817). La Independencia se proclama el 12 de febrero de 1818 y se asegura en Maipú (abril de 1818). Gobierno de O\'Higgins.' },
      { year: '1823 – 1830', title: 'Ensayos constitucionales', detail: 'Tras la abdicación de O\'Higgins se prueban varias constituciones (federal, liberal). La guerra civil termina en la batalla de Lircay (1830) con el triunfo conservador.' },
      { year: '1833', title: 'Constitución de 1833', detail: 'Base del orden conservador o portaliano: Ejecutivo fuerte, voto censitario y catolicismo como religión oficial. Rige hasta 1925.' },
      { year: '1836 – 1839', title: 'Guerra contra la Confederación Perú-Boliviana', detail: 'Chile la ve como amenaza a su hegemonía en el Pacífico. Triunfa en Yungay (1839).' },
      { year: '1842 – 1843', title: 'Universidad de Chile y Fuerte Bulnes', detail: 'Se crea la Universidad de Chile (Andrés Bello, primer rector) y se toma posesión del Estrecho de Magallanes.' },
      { year: '1848 – 1850', title: 'Exportación de trigo a California y Australia', detail: 'Las fiebres del oro abren mercados para el trigo chileno: primer gran ciclo exportador agrícola.' },
    ],
  },
  {
    id: 'xix-2',
    label: '2ª mitad del siglo XIX',
    range: '1850 – 1900',
    overview:
      'La Segunda Revolución Industrial transforma la economía mundial y las potencias europeas se reparten África y Asia (imperialismo). Se consolidan los Estados-nación (Italia, Alemania). Chile se inserta en el mercado mundial como exportador de materias primas, gana la Guerra del Pacífico y el salitre pasa a ser la base de su economía.',
    world: [
      { year: '1859', title: 'El origen de las especies', detail: 'Darwin publica su teoría de la evolución. Más tarde se usa (mal) para justificar el racismo del imperialismo (darwinismo social).' },
      { year: '1861 – 1865', title: 'Guerra de Secesión en Estados Unidos', detail: 'Enfrenta al norte industrial con el sur esclavista. Termina con la abolición de la esclavitud.' },
      { year: '1861 / 1871', title: 'Unificación de Italia y de Alemania', detail: 'Nacen dos nuevos Estados-nación. La unificación alemana (1871) altera el equilibrio de poder europeo.' },
      { year: '1870 en adelante', title: 'Segunda Revolución Industrial', detail: 'Electricidad, acero, petróleo y química. Aumenta la demanda de materias primas de América Latina.' },
      { year: '1884 – 1885', title: 'Conferencia de Berlín', detail: 'Las potencias europeas acuerdan las reglas para repartirse África. Auge del imperialismo.' },
      { year: '1898', title: 'Guerra hispano-estadounidense', detail: 'España pierde Cuba, Puerto Rico y Filipinas. Estados Unidos emerge como potencia.' },
    ],
    chile: [
      { year: '1851', title: 'Primer ferrocarril', detail: 'Línea Caldera–Copiapó, financiada por la minería de plata. Ese mismo año, revolución contra la llegada de Manuel Montt.' },
      { year: '1861', title: 'Inicio de la República Liberal', detail: 'Gobiernos que reforman la Constitución de 1833 para limitar el poder presidencial (1871: se prohíbe la reelección inmediata).' },
      { year: '1861 – 1883', title: 'Ocupación de la Araucanía', detail: 'El Estado chileno ocupa militarmente el territorio mapuche y lo integra al país. Pérdida de tierras para el pueblo mapuche.' },
      { year: '1879 – 1884', title: 'Guerra del Pacífico', detail: 'Contra Perú y Bolivia por el salitre. Chile incorpora Tarapacá y Antofagasta.' },
      { year: '1880 – 1930', title: 'Ciclo del salitre', detail: 'El salitre aporta gran parte de los ingresos fiscales. Crecen las oficinas salitreras y el proletariado minero.' },
      { year: '1883 – 1884', title: 'Leyes laicas', detail: 'Cementerios laicos, matrimonio civil y registro civil: el Estado asume funciones que tenía la Iglesia.' },
      { year: '1888', title: 'Incorporación de Rapa Nui', detail: 'Acuerdo de voluntades entre el Estado chileno y autoridades rapanui.' },
      { year: '1891', title: 'Guerra civil y fin de Balmaceda', detail: 'Enfrenta al presidente con el Congreso. Triunfa el Congreso y comienza la República Parlamentaria (1891–1925).' },
    ],
  },
  {
    id: 'xx-1',
    label: '1ª mitad del siglo XX',
    range: '1900 – 1950',
    overview:
      'Dos guerras mundiales y la crisis de 1929 hacen colapsar el Estado liberal. Surgen alternativas: totalitarismos en Europa, populismos en América Latina y el Estado de bienestar. En Chile estalla la "cuestión social", se dicta la Constitución de 1925 y el Estado pasa a promover la industrialización (modelo ISI).',
    world: [
      { year: '1914 – 1918', title: 'Primera Guerra Mundial', detail: 'Primera guerra total. Caen cuatro imperios (alemán, austrohúngaro, ruso y otomano).' },
      { year: '1917', title: 'Revolución Rusa', detail: 'Los bolcheviques toman el poder. En 1922 nace la URSS, primer Estado socialista.' },
      { year: '1922 / 1933', title: 'Fascismo y nazismo', detail: 'Mussolini llega al poder en Italia (1922) y Hitler en Alemania (1933). Totalitarismos con partido único, culto al líder y represión.' },
      { year: '1929', title: 'Crac de Wall Street y Gran Depresión', detail: 'Crisis económica mundial. Desprestigia el liberalismo económico y fortalece la intervención del Estado.' },
      { year: '1930 – 1950', title: 'Populismos latinoamericanos', detail: 'Getúlio Vargas en Brasil (1930) y Juan Domingo Perón en Argentina (1946): líderes carismáticos con apoyo de masas urbanas.' },
      { year: '1933', title: 'New Deal en Estados Unidos', detail: 'Roosevelt aplica inversión pública y regulación para salir de la crisis. Antecedente del Estado de bienestar.' },
      { year: '1939 – 1945', title: 'Segunda Guerra Mundial', detail: 'Termina con la derrota del Eje, el Holocausto como crimen sin precedentes y las bombas atómicas sobre Japón.' },
      { year: '1945 / 1948', title: 'ONU y Declaración Universal de DD.HH.', detail: 'Nuevo marco para regular las relaciones internacionales y proteger los derechos humanos.' },
    ],
    chile: [
      { year: '1907', title: 'Matanza de la Escuela Santa María', detail: 'Represión de una huelga de obreros del salitre en Iquique. Símbolo de la cuestión social.' },
      { year: '1920', title: 'Arturo Alessandri presidente', detail: 'Llega con apoyo de sectores medios y populares, prometiendo reformas sociales.' },
      { year: '1924 – 1925', title: '"Ruido de sables" y Constitución de 1925', detail: 'Presión militar aprueba leyes sociales. La Constitución de 1925 establece un régimen presidencial y separa Iglesia y Estado.' },
      { year: '1930 – 1932', title: 'Gran Depresión en Chile', detail: 'Colapsan el salitre y el cobre: Chile está entre los países más golpeados del mundo. Inestabilidad política (República Socialista, 1932).' },
      { year: '1931', title: 'Código del Trabajo', detail: 'Reúne la legislación laboral y regula sindicatos y contratos.' },
      { year: '1938', title: 'Frente Popular', detail: 'Pedro Aguirre Cerda ("gobernar es educar") gana con radicales, socialistas y comunistas. Inicio de los gobiernos radicales.' },
      { year: '1939', title: 'Creación de la CORFO', detail: 'Tras el terremoto de Chillán, el Estado crea la CORFO para impulsar la industrialización (modelo ISI): ENDESA, CAP, ENAP.' },
      { year: '1949', title: 'Voto femenino pleno', detail: 'Las mujeres obtienen el derecho a votar en elecciones presidenciales y parlamentarias (lo ejercen por primera vez en 1952).' },
    ],
  },
  {
    id: 'xx-2',
    label: '2ª mitad del siglo XX',
    range: '1950 – 2000',
    overview:
      'La Guerra Fría divide el mundo entre Estados Unidos y la URSS, y se descolonizan Asia y África. En Chile crecen las ciudades por la migración campo-ciudad, se suceden proyectos de cambio (Frei, Allende), ocurre el golpe de 1973, la Dictadura impone el modelo neoliberal y en 1990 se recupera la democracia.',
    world: [
      { year: '1947 – 1991', title: 'Guerra Fría', detail: 'Enfrentamiento ideológico, político y militar entre EE.UU. (capitalismo) y la URSS (comunismo) sin guerra directa entre ambos.' },
      { year: '1950 – 1970', title: 'Descolonización', detail: 'Asia y África se independizan (1960, "año de África"). Surge el Tercer Mundo y el Movimiento de Países No Alineados.' },
      { year: '1959', title: 'Revolución Cubana', detail: 'Fidel Castro llega al poder. La Guerra Fría entra en América Latina; EE.UU. responde con la Alianza para el Progreso.' },
      { year: '1961 / 1962', title: 'Muro de Berlín y crisis de los misiles', detail: 'Se levanta el muro (1961). En 1962 el mundo queda al borde de una guerra nuclear por los misiles soviéticos en Cuba.' },
      { year: '1973', title: 'Crisis del petróleo', detail: 'Fin de los "años dorados" del crecimiento. Se cuestiona el Estado de bienestar y ganan terreno las ideas neoliberales.' },
      { year: '1989', title: 'Caída del Muro de Berlín', detail: 'Se derrumban los regímenes comunistas de Europa del Este.' },
      { year: '1991', title: 'Disolución de la URSS', detail: 'Fin de la Guerra Fría. Comienza un orden unipolar y la globalización se acelera.' },
    ],
    chile: [
      { year: '1950 – 1970', title: 'Migración campo-ciudad', detail: 'Santiago crece rápido. Aparecen poblaciones callampa y tomas de terreno; pobreza y precariedad urbana.' },
      { year: '1960', title: 'Terremoto de Valdivia', detail: 'El sismo más grande registrado en la historia (9,5).' },
      { year: '1964 – 1970', title: 'Eduardo Frei Montalva: "Revolución en Libertad"', detail: 'Reforma agraria (ley de 1967), sindicalización campesina y "chilenización" del cobre.' },
      { year: '1970 – 1973', title: 'Salvador Allende y la Unidad Popular', detail: '"Vía chilena al socialismo": nacionalización del cobre (1971, aprobada por unanimidad), profundización de la reforma agraria y área de propiedad social. Fuerte polarización y crisis económica.' },
      { year: '1973', title: 'Golpe de Estado', detail: 'El 11 de septiembre las FF.AA. derrocan a Allende. Comienza la Dictadura Militar (1973–1990), con violaciones sistemáticas a los derechos humanos.' },
      { year: '1975 – 1980', title: 'Modelo neoliberal y Constitución de 1980', detail: 'Los "Chicago boys" aplican apertura comercial, privatizaciones y reducción del Estado. La Constitución de 1980 se aprueba en un plebiscito sin registros electorales.' },
      { year: '1982 – 1983', title: 'Crisis económica y protestas nacionales', detail: 'La crisis de la deuda dispara el desempleo. Desde 1983, jornadas de protesta reactivan a la oposición.' },
      { year: '1988 – 1990', title: 'Plebiscito y retorno a la democracia', detail: 'El "No" gana el 5 de octubre de 1988. Patricio Aylwin asume en 1990; en 1991 el Informe Rettig documenta las violaciones a los DD.HH.' },
    ],
  },
];
