import type { Lesson } from './types';

// Lecciones de Ciencias, módulo común. Son resúmenes panorámicos de cada disciplina.
export const cLessons: Record<string, Lesson> = {
  'C::Biología': {
    summary:
      'El módulo común de Biología cubre cuatro grandes ejes: la **célula** (unidad básica de la vida), la **genética** (cómo se heredan las características), la **evolución** (cómo cambian las especies en el tiempo) y la **ecología** (cómo se relacionan los seres vivos con su ambiente).\n\nLa PAES de Ciencias da mucho peso a las **habilidades científicas**: leer gráficos, identificar variables en un experimento y distinguir hipótesis, resultados y conclusiones.',
    keyPoints: [
      'Célula procariota: sin núcleo definido (bacterias). Eucariota: con núcleo (animales, plantas, hongos).',
      'Organelos clave: núcleo (ADN), mitocondria (respiración celular, energía), cloroplasto (fotosíntesis, solo en plantas), ribosoma (síntesis de proteínas).',
      'Mitosis: produce 2 células idénticas (crecimiento, reparación). Meiosis: produce 4 gametos con la mitad de cromosomas.',
      'Genética mendeliana: cada rasgo depende de dos alelos; el dominante (A) se expresa sobre el recesivo (a).',
      'Evolución por selección natural (Darwin): sobreviven y se reproducen más los individuos mejor adaptados.',
      'Ecología: las cadenas tróficas van de productores a consumidores; en cada nivel se pierde cerca del 90 % de la energía.',
    ],
    formulas: [
      { label: 'Fotosíntesis', value: '6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂' },
      { label: 'Respiración celular', value: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energía (ATP)' },
      { label: 'Genotipo y fenotipo', value: 'Genotipo: los alelos (AA, Aa, aa). Fenotipo: la característica que se observa.' },
      { label: 'Cruce Aa × Aa', value: 'Genotipos 1 AA : 2 Aa : 1 aa → fenotipos 3 dominante : 1 recesivo' },
    ],
    examples: [
      {
        title: 'Cruce monohíbrido',
        problem: 'En arvejas, el color amarillo (A) domina sobre el verde (a). Si se cruzan dos plantas Aa, ¿qué proporción de la descendencia será verde?',
        steps: [
          'Cuadro de Punnett: A y a de cada progenitor.',
          'Combinaciones: AA, Aa, aA, aa.',
          'Solo aa es verde: 1 de 4.',
        ],
        answer: '1/4 (25 %)',
      },
      {
        title: 'Variables de un experimento',
        problem: 'Se riegan plantas con 0, 50 y 100 mL de agua diarios y se mide su altura después de un mes. ¿Cuáles son las variables?',
        steps: [
          'Variable independiente (la que se manipula): cantidad de agua.',
          'Variable dependiente (la que se mide): altura de la planta.',
          'Variables controladas: tipo de planta, luz, tierra y temperatura deben ser iguales.',
        ],
        answer: 'Independiente: agua. Dependiente: altura.',
      },
    ],
    commonMistakes: [
      'Creer que las plantas no respiran. Hacen fotosíntesis y también respiración celular.',
      'Confundir mitosis con meiosis.',
      'Pensar que un individuo "decide" adaptarse. La selección natural actúa sobre la variación que ya existe en la población.',
    ],
    practice: [
      {
        question: '¿Qué organelo realiza la fotosíntesis?',
        options: ['Mitocondria', 'Cloroplasto', 'Ribosoma', 'Núcleo'],
        correctIndex: 1,
        solution: 'El cloroplasto contiene clorofila y realiza la fotosíntesis. La mitocondria realiza la respiración celular.',
      },
      {
        question: 'Si se cruza un individuo AA con uno aa, ¿qué genotipo tendrá la descendencia?',
        options: ['Todos AA', 'Todos Aa', 'Mitad AA y mitad aa', '3 Aa : 1 aa'],
        correctIndex: 1,
        solution: 'AA solo aporta A y aa solo aporta a: todos los descendientes son Aa.',
      },
      {
        question: 'En una cadena trófica, los productores tienen 10.000 kcal. ¿Cuánta energía llega aproximadamente a los consumidores secundarios?',
        options: ['1.000 kcal', '100 kcal', '10 kcal', '5.000 kcal'],
        correctIndex: 1,
        solution: 'Pasa cerca del 10 % por nivel: 10.000 → 1.000 (primarios) → 100 (secundarios).',
      },
    ],
    paesTip: 'Las preguntas experimentales piden distinguir hipótesis, procedimiento, resultados y conclusión. Identifica primero las variables.',
  },

  'C::Física': {
    summary:
      'El módulo común de Física cubre **movimiento y fuerzas** (cinemática y leyes de Newton), **energía y trabajo**, **ondas y sonido**, y **electricidad y magnetismo**.\n\nCasi todas las preguntas se resuelven con pocas fórmulas bien entendidas y cuidando las **unidades**. También se evalúa interpretar gráficos (posición-tiempo, velocidad-tiempo).',
    keyPoints: [
      'Rapidez media: distancia recorrida dividida por el tiempo.',
      'Primera ley de Newton (inercia): un cuerpo mantiene su estado de reposo o movimiento rectilíneo uniforme si la fuerza neta es cero.',
      'Segunda ley: la fuerza neta es masa por aceleración.',
      'Tercera ley: a toda acción corresponde una reacción de igual magnitud y sentido opuesto, en cuerpos distintos.',
      'La energía mecánica (cinética + potencial) se conserva si no hay roce.',
      'Ondas: el sonido es una onda mecánica (necesita medio); la luz es electromagnética (viaja en el vacío).',
      'Ley de Ohm: el voltaje es la corriente por la resistencia.',
    ],
    formulas: [
      { label: 'Rapidez', value: 'v = d / t' },
      { label: 'Segunda ley de Newton', value: 'F = m · a' },
      { label: 'Peso', value: 'P = m · g (g ≈ 10 m/s²)' },
      { label: 'Energía cinética', value: 'Ec = ½ · m · v²' },
      { label: 'Energía potencial', value: 'Ep = m · g · h' },
      { label: 'Ondas', value: 'v = λ · f' },
      { label: 'Ley de Ohm', value: 'V = I · R' },
    ],
    examples: [
      {
        title: 'Segunda ley de Newton',
        problem: 'Sobre una caja de 5 kg actúa una fuerza neta de 20 N. ¿Cuál es su aceleración?',
        steps: ['F = m · a → a = F / m.', 'a = 20 / 5 = 4 m/s².'],
        answer: '4 m/s²',
      },
      {
        title: 'Conservación de la energía',
        problem: 'Se deja caer una pelota de 2 kg desde 5 m de altura (sin roce, g = 10 m/s²). ¿Con qué rapidez llega al suelo?',
        steps: [
          'Energía potencial inicial: 2 · 10 · 5 = 100 J.',
          'Al llegar al suelo toda es cinética: ½ · 2 · v² = 100.',
          'v² = 100 → v = 10 m/s.',
        ],
        answer: '10 m/s',
      },
    ],
    commonMistakes: [
      'Confundir masa (kg, no cambia) con peso (N, depende de la gravedad).',
      'Creer que un cuerpo en movimiento necesita una fuerza para seguir moviéndose (contradice la inercia).',
      'Aplicar la tercera ley a un mismo cuerpo: acción y reacción actúan sobre cuerpos distintos.',
    ],
    practice: [
      {
        question: 'Un auto recorre 150 km en 2 horas. ¿Cuál es su rapidez media?',
        options: ['300 km/h', '75 km/h', '50 km/h', '152 km/h'],
        correctIndex: 1,
        solution: 'v = 150 / 2 = 75 km/h.',
      },
      {
        question: 'Una onda tiene una frecuencia de 5 Hz y una longitud de onda de 2 m. ¿Cuál es su rapidez?',
        options: ['2,5 m/s', '7 m/s', '10 m/s', '0,4 m/s'],
        correctIndex: 2,
        solution: 'v = λ · f = 2 · 5 = 10 m/s.',
      },
      {
        question: 'En un circuito, una resistencia de 10 Ω recibe un voltaje de 20 V. ¿Qué corriente circula?',
        options: ['200 A', '2 A', '0,5 A', '30 A'],
        correctIndex: 1,
        solution: 'I = V / R = 20 / 10 = 2 A.',
      },
    ],
    paesTip: 'Antes de calcular, revisa las unidades: km/h y m/s, gramos y kilos, minutos y segundos. Muchos distractores salen de no convertir.',
  },

  'C::Química': {
    summary:
      'El módulo común de Química cubre la **estructura atómica** (protones, neutrones y electrones), la **tabla periódica** y sus propiedades, los **enlaces químicos** (cómo se unen los átomos) y las **reacciones químicas** (cómo se transforman las sustancias).\n\nUna idea atraviesa todo: los átomos buscan estabilidad, y eso explica cómo se ordenan en la tabla, cómo se enlazan y cómo reaccionan.',
    keyPoints: [
      'Número atómico (Z): cantidad de protones. Define el elemento.',
      'Número másico (A): protones + neutrones.',
      'Isótopos: mismo Z, distinto número de neutrones (distinto A).',
      'En la tabla periódica, los grupos (columnas) tienen propiedades químicas parecidas porque comparten electrones de valencia.',
      'Enlace iónico: entre metal y no metal, con transferencia de electrones (NaCl). Covalente: entre no metales, compartiendo electrones (H₂O).',
      'Ley de conservación de la masa (Lavoisier): en una reacción, la masa de los reactantes es igual a la de los productos. Por eso se equilibran las ecuaciones.',
    ],
    formulas: [
      { label: 'Neutrones', value: 'n = A − Z' },
      { label: 'Ion', value: 'Catión (+): perdió electrones. Anión (−): ganó electrones.' },
      { label: 'Mol', value: '1 mol = 6,02 · 10²³ partículas' },
      { label: 'Masa molar', value: 'n (moles) = masa / masa molar' },
    ],
    examples: [
      {
        title: 'Partículas de un átomo',
        problem: 'Un átomo de sodio tiene Z = 11 y A = 23. ¿Cuántos protones, neutrones y electrones tiene (neutro)?',
        steps: ['Protones = Z = 11.', 'Neutrones = A − Z = 23 − 11 = 12.', 'Átomo neutro: electrones = protones = 11.'],
        answer: '11 protones, 12 neutrones, 11 electrones',
      },
      {
        title: 'Equilibrar una ecuación',
        problem: 'Equilibra: H₂ + O₂ → H₂O',
        steps: [
          'A la izquierda hay 2 O y a la derecha 1: pon un 2 delante de H₂O.',
          'Ahora hay 4 H a la derecha: pon un 2 delante de H₂.',
          'Resultado: 2H₂ + O₂ → 2H₂O. Revisa: 4 H y 2 O en cada lado.',
        ],
        answer: '2H₂ + O₂ → 2H₂O',
      },
    ],
    commonMistakes: [
      'Confundir número atómico (protones) con número másico (protones + neutrones).',
      'Equilibrar cambiando los subíndices de las fórmulas (H₂O → H₂O₂). Solo se cambian los coeficientes.',
      'Creer que un catión ganó electrones. Un catión es positivo porque los perdió.',
    ],
    practice: [
      {
        question: '¿Cuántos neutrones tiene un átomo con Z = 17 y A = 35?',
        options: ['17', '18', '35', '52'],
        correctIndex: 1,
        solution: 'n = A − Z = 35 − 17 = 18.',
      },
      {
        question: '¿Qué tipo de enlace se forma entre sodio (metal) y cloro (no metal)?',
        options: ['Covalente apolar', 'Iónico', 'Metálico', 'Puente de hidrógeno'],
        correctIndex: 1,
        solution: 'Entre un metal y un no metal hay transferencia de electrones: enlace iónico.',
      },
      {
        question: 'Si 10 g de reactantes reaccionan por completo en un sistema cerrado, ¿cuál es la masa de los productos?',
        options: ['Menos de 10 g', '10 g', 'Más de 10 g', 'Depende del color'],
        correctIndex: 1,
        solution: 'Ley de conservación de la masa: en un sistema cerrado la masa total se mantiene.',
      },
    ],
    paesTip: 'Ten a mano la idea de los electrones de valencia: explica por qué los elementos de un mismo grupo reaccionan parecido.',
  },
};
