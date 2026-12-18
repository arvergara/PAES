import type { Lesson } from './types';

// Lecciones de Competencia Matemática 2 (M2). M2 incluye todo M1 más estos temas.
export const m2Lessons: Record<string, Lesson> = {
  'M2::Conjunto de los números reales': {
    summary:
      'Los **números reales (ℝ)** son la unión de los racionales y los **irracionales**. Un irracional no se puede escribir como fracción: su expansión decimal es infinita y no periódica. Ejemplos: √2, √3, π.\n\nEn M2 se evalúa operar con raíces (sumar, multiplicar, racionalizar), ordenar números reales y reconocer cuándo un resultado es racional o irracional.',
    keyPoints: [
      'La raíz de un número natural que no es cuadrado perfecto es irracional: √2, √5, √7.',
      'Solo se suman raíces semejantes (mismo índice y mismo radicando): 2√3 + 5√3 = 7√3.',
      'Racionalizar es eliminar la raíz del denominador multiplicando por una expresión conveniente.',
      'Con un binomio en el denominador, multiplica por su conjugado: (a − b) por (a + b).',
      'Racional + irracional = irracional. Pero irracional · irracional puede ser racional: √2 · √2 = 2.',
      'Para ordenar raíces, elévalas al cuadrado o compáralas con decimales conocidos (√2 ≈ 1,41; √3 ≈ 1,73; π ≈ 3,14).',
    ],
    formulas: [
      { label: 'Racionalizar raíz simple', value: 'a/√b = a√b / b' },
      { label: 'Conjugado', value: '(√a + √b)(√a − √b) = a − b' },
      { label: 'Producto de raíces', value: '√a · √b = √(ab)' },
    ],
    examples: [
      {
        title: 'Racionalizar con conjugado',
        problem: 'Racionaliza 6 / (√5 − √3).',
        steps: [
          'Multiplica arriba y abajo por el conjugado (√5 + √3).',
          'Denominador: (√5)² − (√3)² = 5 − 3 = 2.',
          'Resultado: 6(√5 + √3) / 2 = 3(√5 + √3).',
        ],
        answer: '3(√5 + √3)',
      },
      {
        title: 'Ordenar reales',
        problem: 'Ordena de menor a mayor: π, √10 y 3,2.',
        steps: [
          'π ≈ 3,14.',
          '√10 ≈ 3,16 (porque 3,16² ≈ 9,99).',
          '3,2 = 3,2.',
        ],
        answer: 'π < √10 < 3,2',
      },
    ],
    commonMistakes: [
      'Creer que √a + √b = √(a + b).',
      'Olvidar multiplicar también el numerador al racionalizar.',
      'Pensar que todo número con muchos decimales es irracional (0,121212… es racional).',
    ],
    practice: [
      {
        question: '¿Cuál de estos números es irracional?',
        options: ['√16', '0,25', '√7', '3/4'],
        correctIndex: 2,
        solution: '√16 = 4, 0,25 = 1/4 y 3/4 son racionales. 7 no es cuadrado perfecto, así que √7 es irracional.',
      },
      {
        question: '¿Cuánto es √3 · √12?',
        options: ['√15', '6', '36', '2√3'],
        correctIndex: 1,
        solution: '√3 · √12 = √36 = 6.',
      },
      {
        question: '¿Cuál es el valor de (√5 + 1)(√5 − 1)?',
        options: ['4', '6', '√5', '24'],
        correctIndex: 0,
        solution: 'Suma por diferencia: (√5)² − 1² = 5 − 1 = 4.',
      },
    ],
    paesTip: 'Las preguntas de "¿es racional o irracional?" suelen tener trampa: simplifica la expresión antes de decidir.',
  },

  'M2::Matemática financiera': {
    summary:
      'Este tema aplica porcentajes al dinero en el tiempo: ahorros, créditos, AFP y jubilación. Lo central es distinguir **interés simple** (se calcula siempre sobre el capital inicial) de **interés compuesto** (los intereses se suman al capital y generan nuevos intereses).\n\nCasi todos los productos financieros reales (créditos de consumo, hipotecarios, ahorro en AFP) funcionan con interés compuesto.',
    keyPoints: [
      'Interés simple: cada periodo ganas lo mismo.',
      'Interés compuesto: cada periodo ganas sobre lo acumulado. Crece más rápido.',
      'La tasa y el tiempo deben estar en la misma unidad: tasa mensual con meses, anual con años.',
      'AFP: se cotiza un porcentaje del sueldo imponible (10 % obligatorio) más la comisión de la administradora.',
      'En un crédito, el costo total es la suma de todas las cuotas. La diferencia con lo pedido son los intereses y cargos.',
      'La CAE (carga anual equivalente) permite comparar créditos: menor CAE, crédito más barato.',
    ],
    formulas: [
      { label: 'Interés simple', value: 'C_final = C · (1 + i · n)' },
      { label: 'Interés compuesto', value: 'C_final = C · (1 + i)ⁿ' },
      { label: 'Costo de un crédito', value: 'Intereses = cuota · n.º de cuotas − monto pedido' },
    ],
    examples: [
      {
        title: 'Simple contra compuesto',
        problem: 'Inviertes $500.000 al 10 % anual durante 2 años. ¿Cuánto tienes con interés simple y con interés compuesto?',
        steps: [
          'Simple: 500.000 · (1 + 0,10 · 2) = 500.000 · 1,2 = 600.000.',
          'Compuesto: 500.000 · 1,1² = 500.000 · 1,21 = 605.000.',
          'La diferencia de $5.000 son los intereses que ganaron los intereses del primer año.',
        ],
        answer: 'Simple $600.000, compuesto $605.000',
      },
      {
        title: 'Costo de un crédito',
        problem: 'Pides $1.200.000 y pagas 12 cuotas de $115.000. ¿Cuánto pagas en intereses?',
        steps: ['Total pagado: 12 · 115.000 = 1.380.000.', 'Intereses: 1.380.000 − 1.200.000 = 180.000.'],
        answer: '$180.000',
      },
    ],
    commonMistakes: [
      'Usar tasa anual con tiempo en meses.',
      'Aplicar interés simple cuando el enunciado dice "capitalizable" o "compuesto".',
      'Creer que la cuota más baja siempre es el crédito más barato (puede tener más cuotas).',
    ],
    practice: [
      {
        question: 'Un capital de $200.000 se deposita a interés simple del 5 % anual por 4 años. ¿Cuánto hay al final?',
        options: ['$240.000', '$243.101', '$210.000', '$280.000'],
        correctIndex: 0,
        solution: '200.000 · (1 + 0,05 · 4) = 200.000 · 1,2 = 240.000.',
      },
      {
        question: 'Un depósito de $1.000.000 gana 1 % mensual compuesto. ¿Cuánto hay después de 2 meses?',
        options: ['$1.020.000', '$1.020.100', '$1.010.000', '$1.200.000'],
        correctIndex: 1,
        solution: '1.000.000 · 1,01² = 1.000.000 · 1,0201 = 1.020.100.',
      },
      {
        question: 'Una persona con sueldo imponible de $900.000 cotiza el 10 % obligatorio en su AFP. ¿Cuánto va a su cuenta cada mes?',
        options: ['$9.000', '$90.000', '$900', '$100.000'],
        correctIndex: 1,
        solution: '10 % de 900.000 = 90.000. (La comisión de la AFP se cobra aparte de ese 10 %.)',
      },
    ],
    paesTip: 'Lee si el interés es simple o compuesto antes de calcular. Las alternativas suelen incluir el resultado del otro tipo.',
  },

  'M2::Logaritmos': {
    summary:
      'El **logaritmo** responde a la pregunta: ¿a qué exponente hay que elevar la base para obtener un número? log_b(a) = c significa que bᶜ = a. Por ejemplo, log₂(8) = 3 porque 2³ = 8.\n\nCuando no se escribe la base, es 10: log(1000) = 3. Los logaritmos, las potencias y las raíces son tres formas de mirar la misma relación.',
    keyPoints: [
      'Definición: log_b(a) = c ⇔ bᶜ = a, con b > 0, b ≠ 1 y a > 0.',
      'log_b(1) = 0 y log_b(b) = 1 para cualquier base válida.',
      'El logaritmo de un producto es la suma de los logaritmos.',
      'El logaritmo de un cociente es la resta de los logaritmos.',
      'Un exponente "baja" multiplicando: log(aⁿ) = n · log(a).',
      'No existe el logaritmo de un número negativo ni de cero.',
    ],
    formulas: [
      { label: 'Definición', value: 'log_b(a) = c ⇔ bᶜ = a' },
      { label: 'Producto', value: 'log(a·b) = log a + log b' },
      { label: 'Cociente', value: 'log(a/b) = log a − log b' },
      { label: 'Potencia', value: 'log(aⁿ) = n · log a' },
      { label: 'Cambio de base', value: 'log_b(a) = log a / log b' },
    ],
    examples: [
      {
        title: 'Calcular un logaritmo',
        problem: 'Calcula log₃(81).',
        steps: ['¿3 elevado a qué da 81?', '3⁴ = 81.'],
        answer: '4',
      },
      {
        title: 'Usar propiedades',
        problem: 'Calcula log(2) + log(50).',
        steps: ['Producto: log(2) + log(50) = log(2 · 50) = log(100).', 'log(100) = 2, porque 10² = 100.'],
        answer: '2',
      },
      {
        title: 'Ecuación exponencial',
        problem: 'Resuelve 2ˣ = 32.',
        steps: ['Escribe 32 como potencia de 2: 32 = 2⁵.', '2ˣ = 2⁵ → x = 5. (Equivale a x = log₂ 32.)'],
        answer: 'x = 5',
      },
    ],
    commonMistakes: [
      'Creer que log(a + b) = log a + log b. La propiedad es para productos, no para sumas.',
      'Confundir log(a)/log(b) con log(a/b).',
      'Olvidar que log(1) = 0.',
    ],
    practice: [
      {
        question: '¿Cuál es el valor de log₂(32)?',
        options: ['4', '5', '16', '6'],
        correctIndex: 1,
        solution: '2⁵ = 32, entonces log₂(32) = 5.',
      },
      {
        question: 'Si log(2) ≈ 0,30, ¿cuánto es aproximadamente log(8)?',
        options: ['0,60', '0,90', '2,40', '0,33'],
        correctIndex: 1,
        solution: 'log(8) = log(2³) = 3 · log(2) ≈ 3 · 0,30 = 0,90.',
      },
      {
        question: '¿Cuánto es log(1000) − log(10)?',
        options: ['2', '3', '100', '990'],
        correctIndex: 0,
        solution: 'log(1000) = 3 y log(10) = 1. 3 − 1 = 2. (También: log(1000/10) = log(100) = 2.)',
      },
    ],
    paesTip: 'Si te dan un valor aproximado como log 2 ≈ 0,30, la pregunta casi siempre se resuelve escribiendo el número como producto o potencia de 2 y 10.',
  },

  'M2::Sistemas de ecuaciones lineales (2x2) - casos': {
    summary:
      'Un sistema 2x2 puede tener **una solución**, **infinitas soluciones** o **ninguna**. Gráficamente: dos rectas que se cortan (una solución), dos rectas que coinciden (infinitas) o dos rectas paralelas distintas (ninguna).\n\nEn M2 no se pide tanto resolver el sistema, sino decidir en qué caso estás, muchas veces encontrando el valor de un parámetro (k) que provoca cada caso.',
    keyPoints: [
      'Escribe el sistema como ax + by = c y dx + ey = f.',
      'Una solución: a/d ≠ b/e (pendientes distintas).',
      'Infinitas soluciones: a/d = b/e = c/f (son la misma recta).',
      'Sin solución: a/d = b/e ≠ c/f (paralelas distintas).',
      'Si al resolver llegas a 0 = 0, hay infinitas soluciones. Si llegas a 0 = 5 (algo falso), no hay solución.',
    ],
    formulas: [
      { label: 'Única solución', value: 'a/d ≠ b/e' },
      { label: 'Infinitas', value: 'a/d = b/e = c/f' },
      { label: 'Ninguna', value: 'a/d = b/e ≠ c/f' },
    ],
    examples: [
      {
        title: 'Identificar el caso',
        problem: '¿Cuántas soluciones tiene el sistema 2x + 4y = 6 y x + 2y = 3?',
        steps: ['Razones: 2/1 = 2, 4/2 = 2, 6/3 = 2.', 'Las tres son iguales: es la misma recta escrita dos veces.'],
        answer: 'Infinitas soluciones',
      },
      {
        title: 'Encontrar el parámetro',
        problem: '¿Para qué valor de k el sistema kx + 2y = 5 y 3x + 6y = 1 no tiene solución?',
        steps: [
          'Sin solución exige k/3 = 2/6 y que eso sea distinto de 5/1.',
          'k/3 = 1/3 → k = 1.',
          'Revisa: 5/1 = 5 ≠ 1/3. Se cumple.',
        ],
        answer: 'k = 1',
      },
    ],
    commonMistakes: [
      'Revisar solo los coeficientes de x e y y olvidar comparar los términos libres.',
      'Pensar que "sin solución" e "infinitas soluciones" son lo mismo porque en ambos casos las pendientes son iguales.',
    ],
    practice: [
      {
        question: '¿Cuántas soluciones tiene el sistema x + y = 2 y x + y = 5?',
        options: ['Una', 'Dos', 'Infinitas', 'Ninguna'],
        correctIndex: 3,
        solution: 'Mismos coeficientes pero distinto término libre: rectas paralelas. No hay solución.',
      },
      {
        question: '¿Para qué valor de m el sistema 3x − y = 4 y 6x − 2y = m tiene infinitas soluciones?',
        options: ['m = 4', 'm = 8', 'm = 2', 'm = 12'],
        correctIndex: 1,
        solution: 'La segunda ecuación debe ser el doble de la primera: 6x − 2y = 8. Entonces m = 8.',
      },
      {
        question: 'El sistema 2x + y = 3 y x − y = 0, ¿qué tipo de solución tiene?',
        options: ['Única', 'Infinitas', 'Ninguna', 'No se puede saber'],
        correctIndex: 0,
        solution: '2/1 ≠ 1/(−1): las pendientes son distintas, así que tiene solución única (x = 1, y = 1).',
      },
    ],
    paesTip: 'Despeja y en ambas ecuaciones (y = mx + n). Misma m y distinta n: paralelas. Misma m y misma n: la misma recta.',
  },

  'M2::Función potencia, exponencial y logarítmica': {
    summary:
      'Tres familias de funciones muy usadas para modelar crecimiento:\n**Potencia:** f(x) = a·xⁿ (por ejemplo, el área de un cuadrado según su lado).\n**Exponencial:** f(x) = a·bˣ, donde la variable está en el exponente (bacterias, interés compuesto, decaimiento radiactivo).\n**Logarítmica:** f(x) = log_b(x), la inversa de la exponencial (escala de Richter, pH).',
    keyPoints: [
      'Exponencial f(x) = bˣ: si b > 1 crece; si 0 < b < 1 decrece. Siempre pasa por (0, 1) y nunca toca el eje X.',
      'Logarítmica f(x) = log_b(x): pasa por (1, 0), solo existe para x > 0 y nunca toca el eje Y.',
      'La exponencial y la logarítmica de la misma base son simétricas respecto a la recta y = x.',
      'Potencia con n par (x², x⁴): forma de U, simétrica respecto al eje Y. Con n impar (x³): pasa por el origen y crece.',
      'Modelo de duplicación: N(t) = N₀ · 2^(t/T), donde T es el tiempo que tarda en duplicarse.',
    ],
    formulas: [
      { label: 'Crecimiento exponencial', value: 'N(t) = N₀ · bᵗ' },
      { label: 'Duplicación', value: 'N(t) = N₀ · 2^(t/T)' },
      { label: 'Vida media', value: 'N(t) = N₀ · (1/2)^(t/T)' },
    ],
    examples: [
      {
        title: 'Crecimiento de bacterias',
        problem: 'Un cultivo parte con 100 bacterias y se duplica cada hora. ¿Cuántas hay a las 5 horas?',
        steps: ['N(t) = 100 · 2ᵗ.', 'N(5) = 100 · 2⁵ = 100 · 32 = 3.200.'],
        answer: '3.200 bacterias',
      },
      {
        title: 'Leer una función logarítmica',
        problem: 'Si f(x) = log₂(x), ¿cuánto vale f(8) y para qué x se cumple f(x) = 0?',
        steps: ['f(8) = log₂ 8 = 3.', 'f(x) = 0 cuando x = 2⁰ = 1.'],
        answer: 'f(8) = 3; f(x) = 0 en x = 1',
      },
    ],
    commonMistakes: [
      'Confundir x² (potencia) con 2ˣ (exponencial): crecen muy distinto.',
      'Creer que una exponencial decreciente llega a cero. Se acerca, pero nunca lo toca.',
      'Evaluar logaritmos en números negativos o cero.',
    ],
    practice: [
      {
        question: '¿Qué punto pertenece al gráfico de f(x) = 3ˣ?',
        options: ['(0, 0)', '(0, 1)', '(1, 0)', '(0, 3)'],
        correctIndex: 1,
        solution: 'f(0) = 3⁰ = 1. Toda exponencial bˣ pasa por (0, 1).',
      },
      {
        question: 'Una sustancia de 80 g pierde la mitad de su masa cada 10 años. ¿Cuánta queda a los 30 años?',
        options: ['40 g', '20 g', '10 g', '26,7 g'],
        correctIndex: 2,
        solution: '30 años son 3 vidas medias: 80 · (1/2)³ = 80/8 = 10 g.',
      },
      {
        question: '¿Cuál de estas funciones es decreciente?',
        options: ['f(x) = 2ˣ', 'f(x) = (0,5)ˣ', 'f(x) = log₃ x', 'f(x) = x³'],
        correctIndex: 1,
        solution: 'Una exponencial con base entre 0 y 1 es decreciente. Las otras crecen.',
      },
    ],
    paesTip: 'Para reconocer un gráfico, busca los puntos fijos: (0, 1) es exponencial y (1, 0) es logarítmica.',
  },

  'M2::Funciones trigonométricas': {
    summary:
      'Las funciones **seno** y **coseno** son periódicas: repiten sus valores cada 2π (360°). Sirven para modelar fenómenos que se repiten: mareas, horas de luz al día, ondas de sonido, ruedas que giran.\n\nEn una función f(x) = A·sen(Bx) + D: |A| es la **amplitud** (qué tan alto sube desde el centro), el **periodo** es 2π/|B| (cada cuánto se repite) y D desplaza la gráfica hacia arriba o abajo.',
    keyPoints: [
      'sen(x) y cos(x) varían entre −1 y 1.',
      'sen(0) = 0, sen(π/2) = 1, sen(π) = 0, sen(3π/2) = −1.',
      'cos(0) = 1, cos(π/2) = 0, cos(π) = −1.',
      'Amplitud = |A|. Periodo = 2π / |B|.',
      'Recorrido de A·sen(x) + D: [D − |A|, D + |A|].',
      'La gráfica del coseno es la del seno desplazada π/2 hacia la izquierda.',
    ],
    formulas: [
      { label: 'Forma general', value: 'f(x) = A·sen(Bx) + D' },
      { label: 'Periodo', value: 'T = 2π / |B|' },
      { label: 'Identidad fundamental', value: 'sen²x + cos²x = 1' },
    ],
    examples: [
      {
        title: 'Amplitud y periodo',
        problem: 'Para f(x) = 3cos(2x), encuentra la amplitud y el periodo.',
        steps: ['Amplitud: |A| = 3.', 'Periodo: 2π / 2 = π.'],
        answer: 'Amplitud 3, periodo π',
      },
      {
        title: 'Modelo de marea',
        problem: 'La altura del mar (m) es h(t) = 2sen(t) + 5. ¿Entre qué alturas varía?',
        steps: ['sen(t) va de −1 a 1.', 'Mínimo: 2·(−1) + 5 = 3. Máximo: 2·1 + 5 = 7.'],
        answer: 'Entre 3 y 7 metros',
      },
    ],
    commonMistakes: [
      'Calcular el periodo como 2π · B en lugar de 2π / B.',
      'Olvidar sumar el desplazamiento vertical D al calcular máximos y mínimos.',
      'Trabajar en grados cuando el enunciado está en radianes (o al revés).',
    ],
    practice: [
      {
        question: '¿Cuál es el valor de sen(π/2)?',
        options: ['0', '1', '−1', '1/2'],
        correctIndex: 1,
        solution: 'π/2 = 90°. sen(90°) = 1.',
      },
      {
        question: '¿Cuál es el recorrido de f(x) = 2sen(x) + 1?',
        options: ['[−1, 1]', '[−2, 2]', '[−1, 3]', '[1, 3]'],
        correctIndex: 2,
        solution: 'Mínimo: 2·(−1) + 1 = −1. Máximo: 2·1 + 1 = 3. Recorrido [−1, 3].',
      },
      {
        question: '¿Cuál es el periodo de f(x) = sen(4x)?',
        options: ['4π', '8π', 'π/2', 'π/4'],
        correctIndex: 2,
        solution: 'T = 2π / 4 = π/2.',
      },
    ],
    paesTip: 'En gráficos, mide el periodo entre dos máximos consecutivos y la amplitud como la mitad de la distancia entre máximo y mínimo.',
  },

  'M2::Homotecia de figuras planas': {
    summary:
      'Una **homotecia** amplía o reduce una figura desde un punto fijo llamado **centro**, según una **razón k**. A diferencia de las isometrías, cambia el tamaño, pero conserva la forma: la figura original y la imagen son semejantes.\n\nSi el centro es el origen, cada punto (x, y) se transforma en (k·x, k·y).',
    keyPoints: [
      '|k| > 1: la figura se amplía. 0 < |k| < 1: se reduce. |k| = 1: mismo tamaño.',
      'k < 0: la imagen queda al otro lado del centro (invertida).',
      'Las longitudes se multiplican por |k|; las áreas, por k².',
      'Los ángulos no cambian y los lados correspondientes son paralelos.',
      'El centro, un punto y su imagen siempre están alineados.',
    ],
    formulas: [
      { label: 'Centro en el origen', value: '(x, y) → (k·x, k·y)' },
      { label: 'Longitudes', value: "L' = |k| · L" },
      { label: 'Áreas', value: "A' = k² · A" },
    ],
    examples: [
      {
        title: 'Homotecia con razón positiva',
        problem: 'Aplica una homotecia de centro el origen y razón 2 al punto (3, −1).',
        steps: ['(3, −1) → (2·3, 2·(−1)) = (6, −2).'],
        answer: '(6, −2)',
      },
      {
        title: 'Área de la imagen',
        problem: 'Un triángulo de área 10 cm² se transforma con razón k = 3. ¿Cuál es el área de la imagen?',
        steps: ['Las áreas se multiplican por k² = 9.', '10 · 9 = 90 cm².'],
        answer: '90 cm²',
      },
    ],
    commonMistakes: [
      'Multiplicar el área por k en lugar de por k².',
      'Creer que una razón negativa reduce la figura. El signo solo indica que queda al otro lado del centro.',
    ],
    practice: [
      {
        question: 'Con centro en el origen y razón −1/2, ¿dónde queda el punto (4, 6)?',
        options: ['(2, 3)', '(−2, −3)', '(−8, −12)', '(8, 12)'],
        correctIndex: 1,
        solution: '(−1/2 · 4, −1/2 · 6) = (−2, −3).',
      },
      {
        question: 'Un cuadrado de lado 5 cm se transforma con razón 0,4. ¿Cuál es el lado de la imagen?',
        options: ['2 cm', '12,5 cm', '4 cm', '1 cm'],
        correctIndex: 0,
        solution: "L' = 0,4 · 5 = 2 cm.",
      },
      {
        question: 'Si una figura y su imagen tienen áreas 8 y 32, ¿cuál puede ser la razón de homotecia?',
        options: ['4', '2', '1/2', '16'],
        correctIndex: 1,
        solution: 'k² = 32/8 = 4 → |k| = 2.',
      },
    ],
    paesTip: 'Si el centro no es el origen, traslada todo para que el centro quede en (0, 0), aplica la razón y luego devuelve la traslación.',
  },

  'M2::Razones trigonométricas en triángulos rectángulos': {
    summary:
      'En un triángulo rectángulo, las **razones trigonométricas** relacionan un ángulo agudo con los lados. Para un ángulo α: el **seno** es cateto opuesto / hipotenusa, el **coseno** es cateto adyacente / hipotenusa y la **tangente** es cateto opuesto / cateto adyacente.\n\nSirven para calcular alturas y distancias inaccesibles (edificios, árboles, rampas) a partir de un ángulo y una medida.',
    keyPoints: [
      'Regla para recordar: SOH-CAH-TOA (Seno = Opuesto/Hipotenusa, Coseno = Adyacente/Hipotenusa, Tangente = Opuesto/Adyacente).',
      'El seno y el coseno de un ángulo agudo están siempre entre 0 y 1.',
      'sen α = cos(90° − α): el seno de un ángulo es el coseno de su complemento.',
      'Ángulo de elevación: se mira hacia arriba desde la horizontal. Ángulo de depresión: hacia abajo.',
      'Conviene memorizar los valores de 30°, 45° y 60°.',
    ],
    formulas: [
      { label: '30°', value: 'sen = 1/2, cos = √3/2, tan = √3/3' },
      { label: '45°', value: 'sen = cos = √2/2, tan = 1' },
      { label: '60°', value: 'sen = √3/2, cos = 1/2, tan = √3' },
      { label: 'Tangente', value: 'tan α = sen α / cos α' },
    ],
    examples: [
      {
        title: 'Altura de una escalera',
        problem: 'Una escalera de 10 m forma un ángulo de 60° con el suelo. ¿A qué altura llega?',
        steps: [
          'La altura es el cateto opuesto al ángulo y la escalera es la hipotenusa.',
          'sen 60° = h / 10 → h = 10 · √3/2 = 5√3.',
          '5√3 ≈ 8,66 m.',
        ],
        answer: '5√3 ≈ 8,66 m',
      },
      {
        title: 'Calcular otra razón',
        problem: 'Si tan α = 3/4 y α es agudo, ¿cuánto vale sen α?',
        steps: [
          'Opuesto = 3, adyacente = 4.',
          'Hipotenusa por Pitágoras: √(9 + 16) = 5.',
          'sen α = 3/5.',
        ],
        answer: '3/5',
      },
    ],
    commonMistakes: [
      'Confundir cateto opuesto con adyacente. Depende del ángulo que estés mirando.',
      'Usar la calculadora en radianes cuando el ángulo está en grados.',
    ],
    practice: [
      {
        question: 'Un árbol proyecta una sombra de 12 m cuando el ángulo de elevación del sol es 45°. ¿Cuál es la altura del árbol?',
        options: ['6 m', '12 m', '12√2 m', '6√2 m'],
        correctIndex: 1,
        solution: 'tan 45° = h / 12 = 1 → h = 12 m.',
      },
      {
        question: 'En un triángulo rectángulo, la hipotenusa mide 20 y un ángulo agudo es 30°. ¿Cuánto mide el cateto opuesto a ese ángulo?',
        options: ['10', '10√3', '20√3', '40'],
        correctIndex: 0,
        solution: 'sen 30° = x / 20 = 1/2 → x = 10.',
      },
      {
        question: 'Si cos α = 0,6 y α es agudo, ¿cuánto vale sen α?',
        options: ['0,4', '0,8', '0,36', '1,6'],
        correctIndex: 1,
        solution: 'sen²α + cos²α = 1 → sen²α = 1 − 0,36 = 0,64 → sen α = 0,8.',
      },
    ],
    paesTip: 'Dibuja el triángulo y marca el ángulo antes de decidir qué razón usar. La mitad de los errores viene de elegir la razón equivocada.',
  },

  'M2::Relaciones métricas en la circunferencia': {
    summary:
      'Este tema reúne propiedades de ángulos y segmentos en una circunferencia. Los **ángulos** se relacionan con los arcos que abarcan; los **segmentos** (cuerdas, secantes y tangentes) cumplen relaciones de productos iguales.\n\nLa propiedad más usada: un **ángulo inscrito** (vértice en la circunferencia) mide la mitad del **ángulo central** (vértice en el centro) que abarca el mismo arco.',
    keyPoints: [
      'Ángulo central = medida del arco que abarca.',
      'Ángulo inscrito = mitad del arco que abarca.',
      'Todo ángulo inscrito en una semicircunferencia mide 90°.',
      'Ángulos inscritos que abarcan el mismo arco son iguales.',
      'Dos cuerdas que se cortan: el producto de los trozos de una es igual al de la otra.',
      'La tangente es perpendicular al radio en el punto de tangencia.',
    ],
    formulas: [
      { label: 'Inscrito y central', value: 'inscrito = central / 2' },
      { label: 'Cuerdas', value: 'AP · PB = CP · PD' },
      { label: 'Secantes (desde P exterior)', value: 'PA · PB = PC · PD' },
      { label: 'Tangente y secante', value: 'PT² = PA · PB' },
    ],
    examples: [
      {
        title: 'Cuerdas que se cortan',
        problem: 'Dos cuerdas AB y CD se cortan en P. AP = 4, PB = 6 y CP = 3. ¿Cuánto mide PD?',
        steps: ['AP · PB = CP · PD.', '4 · 6 = 3 · PD → 24 = 3 · PD → PD = 8.'],
        answer: 'PD = 8',
      },
      {
        title: 'Tangente y secante',
        problem: 'Desde un punto P exterior se trazan una tangente PT y una secante que corta la circunferencia en A y B, con PA = 4 y PB = 9. ¿Cuánto mide PT?',
        steps: ['PT² = PA · PB = 4 · 9 = 36.', 'PT = 6.'],
        answer: 'PT = 6',
      },
    ],
    commonMistakes: [
      'En secantes, multiplicar el trozo exterior por el trozo interior, en vez de por la secante completa.',
      'Olvidar dividir por 2 al pasar de arco a ángulo inscrito.',
    ],
    practice: [
      {
        question: 'Un ángulo central mide 80°. ¿Cuánto mide un ángulo inscrito que abarca el mismo arco?',
        options: ['160°', '80°', '40°', '20°'],
        correctIndex: 2,
        solution: 'Inscrito = central / 2 = 40°.',
      },
      {
        question: 'AB es diámetro y C es un punto de la circunferencia. ¿Cuánto mide el ángulo ACB?',
        options: ['45°', '60°', '90°', '180°'],
        correctIndex: 2,
        solution: 'Todo ángulo inscrito en una semicircunferencia es recto: 90°.',
      },
      {
        question: 'Desde P se trazan dos secantes: una corta en A y B con PA = 2 y PB = 10; la otra corta en C y D con PC = 4. ¿Cuánto mide PD?',
        options: ['5', '8', '20', '2,5'],
        correctIndex: 0,
        solution: 'PA · PB = PC · PD → 2 · 10 = 4 · PD → PD = 5.',
      },
    ],
    paesTip: 'Si en la figura aparece un diámetro, busca de inmediato un ángulo de 90° inscrito: suele ser la llave del problema.',
  },

  'M2::Medidas de dispersión': {
    summary:
      'Las **medidas de dispersión** indican qué tan separados están los datos de su promedio. Dos cursos pueden tener el mismo promedio (5,0) y ser muy distintos: en uno todos tienen cerca de 5 y en otro hay notas de 2 y de 7.\n\nLas principales son el **rango** (máximo − mínimo), la **varianza** (promedio de las distancias al cuadrado respecto de la media) y la **desviación estándar** (raíz de la varianza, en las mismas unidades que los datos).',
    keyPoints: [
      'Mayor desviación estándar = datos más dispersos (menos homogéneos).',
      'Si todos los datos son iguales, la desviación estándar es 0.',
      'Sumar una constante a todos los datos NO cambia la dispersión.',
      'Multiplicar todos los datos por k multiplica la desviación estándar por |k| y la varianza por k².',
      'El rango es fácil de calcular, pero lo afectan mucho los valores extremos.',
    ],
    formulas: [
      { label: 'Rango', value: 'R = máx − mín' },
      { label: 'Varianza', value: 'σ² = Σ(xᵢ − x̄)² / n' },
      { label: 'Desviación estándar', value: 'σ = √σ²' },
    ],
    examples: [
      {
        title: 'Calcular la desviación estándar',
        problem: 'Datos: 2, 4, 4, 4, 5, 5, 7, 9. Calcula la desviación estándar.',
        steps: [
          'Promedio: (2 + 4 + 4 + 4 + 5 + 5 + 7 + 9) / 8 = 40 / 8 = 5.',
          'Distancias al cuadrado: 9, 1, 1, 1, 0, 0, 4, 16. Suma: 32.',
          'Varianza: 32 / 8 = 4.',
          'Desviación estándar: √4 = 2.',
        ],
        answer: 'σ = 2',
      },
      {
        title: 'Efecto de transformar los datos',
        problem: 'Un grupo de datos tiene σ = 3. Si a cada dato se le suma 10 y luego se multiplica por 2, ¿cuál es la nueva σ?',
        steps: ['Sumar 10 no cambia σ: sigue en 3.', 'Multiplicar por 2 duplica σ: 6.'],
        answer: 'σ = 6',
      },
    ],
    commonMistakes: [
      'Creer que sumar una constante aumenta la dispersión.',
      'Confundir varianza con desviación estándar (olvidar la raíz).',
      'Comparar la homogeneidad de dos grupos mirando solo el promedio.',
    ],
    practice: [
      {
        question: '¿Cuál es la desviación estándar de los datos 7, 7, 7, 7?',
        options: ['7', '1', '0', '28'],
        correctIndex: 2,
        solution: 'Todos los datos son iguales al promedio: no hay dispersión, σ = 0.',
      },
      {
        question: 'Dos cursos tienen promedio 5,5. El curso A tiene σ = 0,4 y el B tiene σ = 1,2. ¿Qué se puede afirmar?',
        options: ['A tiene mejores notas', 'B es más homogéneo', 'A es más homogéneo', 'Tienen la misma dispersión'],
        correctIndex: 2,
        solution: 'Menor desviación estándar significa notas más concentradas cerca del promedio: A es más homogéneo.',
      },
      {
        question: 'Si la varianza de un conjunto es 9 y cada dato se multiplica por 3, ¿cuál es la nueva varianza?',
        options: ['27', '81', '9', '12'],
        correctIndex: 1,
        solution: 'La varianza se multiplica por k² = 9: 9 · 9 = 81.',
      },
    ],
    paesTip: 'Muchas preguntas se responden sin calcular: si un gráfico muestra datos más "apretados", ese grupo tiene menor desviación.',
  },

  'M2::Probabilidad condicional': {
    summary:
      'La **probabilidad condicional** P(A | B) es la probabilidad de que ocurra A sabiendo que ya ocurrió B. Saber que ocurrió B reduce el espacio de casos posibles: ahora solo cuentan los casos donde B es verdad.\n\nSe usa mucho con tablas de doble entrada: "de los que practican deporte, ¿qué probabilidad hay de que sea mujer?".',
    keyPoints: [
      'P(A | B) = P(A ∩ B) / P(B).',
      'Con tablas: P(A | B) = casos con A y B / casos con B.',
      'A y B son independientes si P(A | B) = P(A): saber B no cambia la probabilidad de A.',
      'En general P(A | B) ≠ P(B | A).',
      'Regla de multiplicación: P(A ∩ B) = P(B) · P(A | B).',
    ],
    formulas: [
      { label: 'Condicional', value: 'P(A | B) = P(A ∩ B) / P(B)' },
      { label: 'Multiplicación', value: 'P(A ∩ B) = P(B) · P(A | B)' },
      { label: 'Independencia', value: 'P(A ∩ B) = P(A) · P(B)' },
    ],
    examples: [
      {
        title: 'Tabla de doble entrada',
        problem: 'En un colegio de 100 estudiantes: 60 son mujeres y 40 hombres. Juegan fútbol 30 mujeres y 10 hombres. Si se elige al azar a alguien que juega fútbol, ¿cuál es la probabilidad de que sea mujer?',
        steps: [
          'La condición es "juega fútbol": 30 + 10 = 40 casos.',
          'De esos, mujeres: 30.',
          'P(mujer | fútbol) = 30/40 = 3/4.',
        ],
        answer: '3/4',
      },
      {
        title: 'Dado',
        problem: 'Se lanza un dado y sale un número par. ¿Cuál es la probabilidad de que sea 6?',
        steps: ['Casos posibles ahora: {2, 4, 6}.', 'Favorables: {6}.', 'P = 1/3.'],
        answer: '1/3',
      },
    ],
    commonMistakes: [
      'Dividir por el total en lugar de por los casos de la condición.',
      'Confundir P(A | B) con P(B | A).',
    ],
    practice: [
      {
        question: 'P(A) = 0,5, P(B) = 0,4 y P(A ∩ B) = 0,2. ¿Cuánto vale P(A | B)?',
        options: ['0,2', '0,5', '0,8', '0,4'],
        correctIndex: 1,
        solution: 'P(A | B) = 0,2 / 0,4 = 0,5. Como es igual a P(A), A y B son independientes.',
      },
      {
        question: 'De 50 personas, 20 usan lentes y 8 de ellas son zurdas. Si se elige al azar a alguien que usa lentes, ¿qué probabilidad hay de que sea zurdo?',
        options: ['8/50', '8/20', '20/50', '8/28'],
        correctIndex: 1,
        solution: 'La condición son las 20 personas con lentes. De ellas, 8 son zurdas: 8/20 = 2/5.',
      },
      {
        question: 'Una urna tiene 4 bolitas rojas y 6 azules. Se saca una sin reponer y es roja. ¿Cuál es la probabilidad de que la segunda sea roja?',
        options: ['4/10', '3/10', '3/9', '4/9'],
        correctIndex: 2,
        solution: 'Quedan 9 bolitas, de las cuales 3 son rojas: 3/9 = 1/3.',
      },
    ],
    paesTip: 'Las palabras "dado que", "sabiendo que", "de los que" o "entre los que" indican probabilidad condicional.',
  },

  'M2::Permutación y combinatoria': {
    summary:
      'La combinatoria sirve para **contar** de cuántas formas se puede hacer algo sin escribir todas las opciones. La pregunta clave es: **¿importa el orden?**\nSi importa (podio, claves, cargos distintos), son permutaciones o variaciones. Si no importa (comités, grupos, manos de cartas), son combinaciones.',
    keyPoints: [
      'Principio multiplicativo: si una cosa se hace de m formas y otra de n formas, ambas se hacen de m · n formas.',
      'Factorial: n! = n · (n − 1) · … · 1. Por definición 0! = 1.',
      'Permutación de n elementos (ordenar todos): n!.',
      'Elegir k de n con orden: n! / (n − k)!.',
      'Elegir k de n sin orden: C(n, k) = n! / (k! (n − k)!).',
      'Con repetición permitida (claves, patentes): se multiplica el número de opciones en cada posición.',
    ],
    formulas: [
      { label: 'Permutación', value: 'Pₙ = n!' },
      { label: 'Con orden (variación)', value: 'V(n, k) = n! / (n − k)!' },
      { label: 'Sin orden (combinación)', value: 'C(n, k) = n! / (k!(n − k)!)' },
    ],
    examples: [
      {
        title: 'Importa el orden',
        problem: 'De 10 personas se elige un presidente y un secretario. ¿De cuántas formas?',
        steps: ['El orden importa (cargos distintos).', 'Presidente: 10 opciones. Secretario: 9 opciones.', '10 · 9 = 90.'],
        answer: '90 formas',
      },
      {
        title: 'No importa el orden',
        problem: '¿Cuántos comités de 3 personas se pueden formar con 8 personas?',
        steps: ['El orden no importa: combinación.', 'C(8, 3) = 8! / (3! · 5!) = (8 · 7 · 6) / (3 · 2 · 1) = 336 / 6 = 56.'],
        answer: '56 comités',
      },
    ],
    commonMistakes: [
      'Usar combinación cuando el orden sí importa (o al revés).',
      'Olvidar si se permite repetir elementos.',
      'Calcular mal los factoriales: simplifica antes de multiplicar.',
    ],
    practice: [
      {
        question: '¿Cuántas claves de 4 dígitos (del 0 al 9) se pueden formar si se pueden repetir?',
        options: ['5.040', '10.000', '40', '210'],
        correctIndex: 1,
        solution: '10 opciones en cada una de las 4 posiciones: 10⁴ = 10.000.',
      },
      {
        question: '¿Cuántos anagramas (con o sin sentido) tiene la palabra AMOR?',
        options: ['4', '16', '24', '256'],
        correctIndex: 2,
        solution: '4 letras distintas: 4! = 24.',
      },
      {
        question: 'En una reunión de 6 personas, todas se saludan una vez de mano. ¿Cuántos saludos hay?',
        options: ['30', '36', '15', '12'],
        correctIndex: 2,
        solution: 'Un saludo es un par sin orden: C(6, 2) = 6 · 5 / 2 = 15.',
      },
    ],
    paesTip: 'Pregúntate: si intercambio dos elementos, ¿obtengo algo distinto? Si la respuesta es sí, importa el orden.',
  },

  'M2::Modelos probabilísticos': {
    summary:
      'Dos modelos se evalúan en M2:\nEl **modelo binomial** sirve cuando repites n veces un experimento con dos resultados (éxito o fracaso) y la probabilidad de éxito p es siempre la misma. Responde: ¿cuál es la probabilidad de obtener exactamente k éxitos?\nLa **distribución normal** es la "campana de Gauss": describe variables como estaturas o puntajes, concentradas alrededor de la media μ, con dispersión σ.',
    keyPoints: [
      'Binomial: P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ.',
      'El valor esperado de una binomial es n · p.',
      'La normal es simétrica respecto a la media: P(X < μ) = P(X > μ) = 0,5.',
      'Regla empírica: ≈ 68 % de los datos entre μ ± σ, ≈ 95 % entre μ ± 2σ y ≈ 99,7 % entre μ ± 3σ.',
      'Estandarizar: Z = (X − μ) / σ transforma cualquier normal en la normal estándar (μ = 0, σ = 1).',
    ],
    formulas: [
      { label: 'Binomial', value: 'P(X = k) = C(n,k) · pᵏ · (1 − p)ⁿ⁻ᵏ' },
      { label: 'Esperanza binomial', value: 'E(X) = n · p' },
      { label: 'Estandarización', value: 'Z = (X − μ) / σ' },
    ],
    examples: [
      {
        title: 'Binomial con monedas',
        problem: 'Se lanzan 3 monedas. ¿Cuál es la probabilidad de obtener exactamente 2 caras?',
        steps: [
          'n = 3, k = 2, p = 1/2.',
          'C(3, 2) = 3.',
          'P = 3 · (1/2)² · (1/2)¹ = 3 · 1/8 = 3/8.',
        ],
        answer: '3/8',
      },
      {
        title: 'Normal con regla empírica',
        problem: 'Las estaturas de un grupo siguen una normal con μ = 170 cm y σ = 5 cm. ¿Qué porcentaje mide entre 165 y 175 cm?',
        steps: ['165 = μ − σ y 175 = μ + σ.', 'Entre μ ± σ está aproximadamente el 68 % de los datos.'],
        answer: '≈ 68 %',
      },
    ],
    commonMistakes: [
      'Olvidar el coeficiente C(n, k) en la binomial.',
      'Usar la binomial cuando la probabilidad cambia entre intentos (extracciones sin reposición).',
      'Restar mal al estandarizar: es (X − μ), no (μ − X).',
    ],
    practice: [
      {
        question: 'Se lanza una moneda 4 veces. ¿Cuál es la probabilidad de no obtener ninguna cara?',
        options: ['1/4', '1/8', '1/16', '0'],
        correctIndex: 2,
        solution: 'P(X = 0) = C(4, 0) · (1/2)⁰ · (1/2)⁴ = 1/16.',
      },
      {
        question: 'Un tirador acierta el 30 % de sus tiros. Si dispara 20 veces, ¿cuántos aciertos se esperan?',
        options: ['3', '6', '14', '10'],
        correctIndex: 1,
        solution: 'E(X) = n · p = 20 · 0,3 = 6.',
      },
      {
        question: 'Un puntaje sigue una normal con μ = 70 y σ = 5. ¿Cuál es el valor Z de un puntaje de 80?',
        options: ['1', '2', '10', '−2'],
        correctIndex: 1,
        solution: 'Z = (80 − 70) / 5 = 2.',
      },
    ],
    paesTip: 'En las preguntas de normal, la PAES suele entregar una tabla con valores de Z. Estandariza primero y después busca en la tabla.',
  },
};
