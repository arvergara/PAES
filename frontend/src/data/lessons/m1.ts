import type { Lesson } from './types';

// Lecciones de Competencia Matemática 1 (M1). Una por tema del temario DEMRE.
export const m1Lessons: Record<string, Lesson> = {
  'M1::Conjunto de los números enteros y racionales': {
    summary:
      'Los **enteros (ℤ)** son los números sin parte decimal, positivos, negativos y el cero: …, −2, −1, 0, 1, 2, … Los **racionales (ℚ)** son todos los que se pueden escribir como fracción a/b con b ≠ 0: incluye enteros, decimales finitos (0,25) y decimales periódicos (0,333…).\n\nEn la PAES casi nunca te piden la definición: te piden operar sin equivocarte con los signos, ordenar números escritos de formas distintas y resolver problemas de contexto (temperaturas, deudas, recetas).',
    keyPoints: [
      'Regla de signos en multiplicación y división: signos iguales dan positivo, signos distintos dan negativo.',
      'En la recta numérica, un número es mayor mientras más a la derecha esté: −2 > −5.',
      'Para sumar fracciones necesitas el mismo denominador (usa el mínimo común múltiplo).',
      'Para comparar fracciones, llévalas a igual denominador o a decimal.',
      'Todo decimal periódico es racional: 0,333… = 1/3.',
      'Orden de operaciones: paréntesis → potencias → multiplicación y división → suma y resta.',
    ],
    formulas: [
      { label: 'Suma de fracciones', value: 'a/b + c/d = (a·d + b·c) / (b·d)' },
      { label: 'Multiplicación', value: 'a/b · c/d = (a·c) / (b·d)' },
      { label: 'División', value: 'a/b ÷ c/d = a/b · d/c' },
      { label: 'Periódico puro a fracción', value: '0,ababab… = ab/99' },
    ],
    examples: [
      {
        title: 'Operatoria con enteros',
        problem: 'Calcula: −3 · (4 − 7) + (−10) ÷ 2',
        steps: [
          'Primero el paréntesis: 4 − 7 = −3.',
          'Multiplicación: −3 · (−3) = 9 (signos iguales, positivo).',
          'División: (−10) ÷ 2 = −5 (signos distintos, negativo).',
          'Suma final: 9 + (−5) = 4.',
        ],
        answer: '4',
      },
      {
        title: 'Ordenar racionales',
        problem: 'Ordena de menor a mayor: 3/4, 0,7 y 5/8.',
        steps: [
          'Pasa todo a decimal: 3/4 = 0,75 y 5/8 = 0,625.',
          'Compara: 0,625 < 0,7 < 0,75.',
        ],
        answer: '5/8 < 0,7 < 3/4',
      },
      {
        title: 'Problema de contexto',
        problem: 'Un estanque tiene 120 litros. Se gasta 1/3 el lunes y 1/4 de lo que quedaba el martes. ¿Cuántos litros quedan?',
        steps: [
          'Lunes: 1/3 de 120 = 40 litros. Quedan 120 − 40 = 80.',
          'Martes: 1/4 de lo que quedaba, es decir 1/4 de 80 = 20. Quedan 80 − 20 = 60.',
          'Ojo: el 1/4 es de lo que quedaba (80), no del total (120).',
        ],
        answer: '60 litros',
      },
    ],
    commonMistakes: [
      'Sumar numeradores y denominadores por separado: 1/2 + 1/3 NO es 2/5 (es 5/6).',
      'Creer que −8 es mayor que −3 porque 8 > 3.',
      'Olvidar que una fracción "de lo que queda" se calcula sobre el resto, no sobre el total.',
    ],
    practice: [
      {
        question: '¿Cuál es el valor de (−2)·(−3) − 4·(−1)?',
        options: ['2', '10', '−10', '−2'],
        correctIndex: 1,
        solution: '(−2)·(−3) = 6 y 4·(−1) = −4. Entonces 6 − (−4) = 6 + 4 = 10.',
      },
      {
        question: '¿Cuál de estos números es el mayor? 2/3, 0,6, 5/9',
        options: ['2/3', '0,6', '5/9', 'Son iguales'],
        correctIndex: 0,
        solution: '2/3 = 0,666…, 0,6 = 0,6 y 5/9 = 0,555… El mayor es 2/3.',
      },
      {
        question: 'A las 6:00 la temperatura era −4 °C y a las 14:00 era 9 °C. ¿Cuántos grados subió?',
        options: ['5 °C', '9 °C', '13 °C', '−13 °C'],
        correctIndex: 2,
        solution: 'La variación es final − inicial: 9 − (−4) = 9 + 4 = 13 °C.',
      },
    ],
    paesTip: 'Las alternativas suelen incluir el resultado que obtienes si te equivocas en un signo. Si tu respuesta aparece con el signo cambiado, revisa el paso de los paréntesis.',
  },

  'M1::Porcentaje': {
    summary:
      'Un **porcentaje** es una fracción con denominador 100: 25 % = 25/100 = 0,25. Sirve para expresar partes de un total, descuentos, aumentos e impuestos.\n\nLa clave para la PAES es transformar el porcentaje a decimal y multiplicar. Un aumento del 20 % es multiplicar por 1,20; un descuento del 20 % es multiplicar por 0,80.',
    keyPoints: [
      'p % de una cantidad N = (p/100) · N.',
      'Aumentar en p % equivale a multiplicar por (1 + p/100).',
      'Disminuir en p % equivale a multiplicar por (1 − p/100).',
      'Dos variaciones seguidas se multiplican, NO se suman: subir 10 % y luego bajar 10 % no te deja igual.',
      'Para saber qué porcentaje es A de B: (A/B) · 100.',
      'Si conoces el precio final después de un cambio, divide para volver al original.',
    ],
    formulas: [
      { label: 'Parte', value: 'p % de N = p · N / 100' },
      { label: 'Qué % es A de B', value: '(A / B) · 100' },
      { label: 'Aumento', value: 'Final = N · (1 + p/100)' },
      { label: 'Descuento', value: 'Final = N · (1 − p/100)' },
      { label: 'IVA en Chile (19 %)', value: 'Precio con IVA = Neto · 1,19' },
    ],
    examples: [
      {
        title: 'Descuento simple',
        problem: 'Unas zapatillas cuestan $45.000 y tienen 30 % de descuento. ¿Cuánto pagas?',
        steps: [
          'Descuento del 30 % → pagas el 70 %: multiplica por 0,70.',
          '45.000 · 0,70 = 31.500.',
        ],
        answer: '$31.500',
      },
      {
        title: 'Variaciones sucesivas',
        problem: 'Un producto sube 20 % y después baja 20 %. ¿Qué pasó con su precio respecto al inicial?',
        steps: [
          'Supón un precio inicial de 100.',
          'Sube 20 %: 100 · 1,2 = 120.',
          'Baja 20 %: 120 · 0,8 = 96.',
          'Terminó en 96, es decir 4 % menos que al inicio.',
        ],
        answer: 'Bajó 4 %',
      },
      {
        title: 'Volver al precio original',
        problem: 'Pagaste $59.500 por un producto con IVA incluido. ¿Cuál era el precio neto?',
        steps: [
          'Precio con IVA = Neto · 1,19.',
          'Neto = 59.500 ÷ 1,19 = 50.000.',
        ],
        answer: '$50.000',
      },
    ],
    commonMistakes: [
      'Sumar porcentajes sucesivos (+20 % y −20 % = 0 %). Hay que multiplicar.',
      'Para revertir un aumento del 19 %, restar 19 % al precio final. Lo correcto es dividir por 1,19.',
      'Confundir "aumentó en 50 %" (×1,5) con "aumentó al 50 %" (×0,5).',
    ],
    practice: [
      {
        question: '¿Cuánto es el 15 % de 240?',
        options: ['24', '36', '15', '204'],
        correctIndex: 1,
        solution: '0,15 · 240 = 36.',
      },
      {
        question: 'En un curso de 40 estudiantes, 14 usan lentes. ¿Qué porcentaje usa lentes?',
        options: ['14 %', '26 %', '35 %', '40 %'],
        correctIndex: 2,
        solution: '(14 / 40) · 100 = 0,35 · 100 = 35 %.',
      },
      {
        question: 'Un sueldo de $800.000 aumenta 5 % un año y 5 % el siguiente. ¿Cuál es el sueldo final?',
        options: ['$880.000', '$882.000', '$840.000', '$1.200.000'],
        correctIndex: 1,
        solution: '800.000 · 1,05 = 840.000. Luego 840.000 · 1,05 = 882.000. No es 880.000, porque el segundo aumento se calcula sobre el sueldo ya aumentado.',
      },
    ],
    paesTip: 'Cuando no te dan el valor inicial, supón que es 100. Hace las cuentas mucho más rápidas.',
  },

  'M1::Potencias y raíces enésimas': {
    summary:
      'Una **potencia** aⁿ es multiplicar a por sí mismo n veces: 2⁴ = 2·2·2·2 = 16. Una **raíz enésima** es la operación inversa: ⁿ√a es el número que elevado a n da a. Por ejemplo, ³√8 = 2 porque 2³ = 8.\n\nLas raíces se pueden escribir como potencias de exponente fraccionario: ⁿ√a = a^(1/n). Con eso, todas las propiedades de potencias sirven también para raíces.',
    keyPoints: [
      'Misma base, multiplicación: se suman los exponentes.',
      'Misma base, división: se restan los exponentes.',
      'Potencia de potencia: se multiplican los exponentes.',
      'Exponente negativo: invierte la base. 2⁻³ = 1/2³ = 1/8.',
      'Todo número distinto de cero elevado a 0 es 1.',
      'Una raíz de índice par de un número negativo no existe en los reales.',
    ],
    formulas: [
      { label: 'Producto', value: 'aᵐ · aⁿ = aᵐ⁺ⁿ' },
      { label: 'Cociente', value: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ' },
      { label: 'Potencia de potencia', value: '(aᵐ)ⁿ = aᵐ·ⁿ' },
      { label: 'Exponente negativo', value: 'a⁻ⁿ = 1 / aⁿ' },
      { label: 'Raíz como potencia', value: 'ⁿ√(aᵐ) = a^(m/n)' },
      { label: 'Producto de raíces', value: 'ⁿ√a · ⁿ√b = ⁿ√(a·b)' },
    ],
    examples: [
      {
        title: 'Simplificar potencias',
        problem: 'Simplifica: (2³ · 2⁵) ÷ 2⁶',
        steps: [
          'Producto de igual base: 2³ · 2⁵ = 2⁸.',
          'Cociente: 2⁸ ÷ 2⁶ = 2².',
          '2² = 4.',
        ],
        answer: '4',
      },
      {
        title: 'Descomponer una raíz',
        problem: 'Simplifica √72.',
        steps: [
          'Busca el mayor cuadrado perfecto que divide a 72: 72 = 36 · 2.',
          '√72 = √36 · √2 = 6√2.',
        ],
        answer: '6√2',
      },
      {
        title: 'Exponente fraccionario',
        problem: 'Calcula 27^(2/3).',
        steps: [
          '27^(2/3) = (³√27)².',
          '³√27 = 3, porque 3³ = 27.',
          '3² = 9.',
        ],
        answer: '9',
      },
    ],
    commonMistakes: [
      'Creer que 2³ · 3² = 6⁵. Las propiedades solo valen con la misma base.',
      'Pensar que √(a + b) = √a + √b. Ejemplo: √(9 + 16) = 5, pero √9 + √16 = 7.',
      'Confundir −2² (= −4) con (−2)² (= 4).',
    ],
    practice: [
      {
        question: '¿Cuál es el valor de 3⁻²?',
        options: ['−9', '−6', '1/9', '9'],
        correctIndex: 2,
        solution: '3⁻² = 1/3² = 1/9.',
      },
      {
        question: 'Simplifica √50 + √18.',
        options: ['√68', '8√2', '5√2', '2√17'],
        correctIndex: 1,
        solution: '√50 = √(25·2) = 5√2 y √18 = √(9·2) = 3√2. Sumando: 8√2.',
      },
      {
        question: '¿A qué es igual (x²)³ · x?',
        options: ['x⁶', 'x⁷', 'x⁵', 'x⁹'],
        correctIndex: 1,
        solution: '(x²)³ = x⁶. Luego x⁶ · x = x⁷.',
      },
    ],
    paesTip: 'Si ves números grandes como 4⁵ · 8², escribe todo en la misma base (aquí base 2): 2¹⁰ · 2⁶ = 2¹⁶.',
  },

  'M1::Expresiones algebraicas': {
    summary:
      'Una **expresión algebraica** combina números y letras (variables) con operaciones: 3x² − 2xy + 5. Trabajar con ellas significa reducir términos semejantes, multiplicar, factorizar y reconocer productos notables.\n\nLos productos notables son multiplicaciones que aparecen tanto que conviene memorizarlas. Factorizar es hacer el camino inverso: pasar de una suma a una multiplicación.',
    keyPoints: [
      'Términos semejantes tienen la misma parte literal (mismas letras con mismos exponentes): 3x² y −5x² sí; 3x² y 3x no.',
      'Para multiplicar polinomios, multiplica cada término del primero por cada término del segundo.',
      'Factorizar primero buscando factor común; después revisar si es un producto notable.',
      'Diferencia de cuadrados: a² − b² = (a + b)(a − b).',
      'Un cuadrado de binomio siempre tiene tres términos al desarrollarse, no dos.',
    ],
    formulas: [
      { label: 'Cuadrado de binomio', value: '(a ± b)² = a² ± 2ab + b²' },
      { label: 'Suma por diferencia', value: '(a + b)(a − b) = a² − b²' },
      { label: 'Término común', value: '(x + a)(x + b) = x² + (a + b)x + ab' },
      { label: 'Cubo de binomio', value: '(a + b)³ = a³ + 3a²b + 3ab² + b³' },
    ],
    examples: [
      {
        title: 'Desarrollar un cuadrado de binomio',
        problem: 'Desarrolla (2x − 3)².',
        steps: [
          'Usa (a − b)² = a² − 2ab + b² con a = 2x y b = 3.',
          'a² = 4x², 2ab = 2·2x·3 = 12x, b² = 9.',
          'Resultado: 4x² − 12x + 9.',
        ],
        answer: '4x² − 12x + 9',
      },
      {
        title: 'Factorizar un trinomio',
        problem: 'Factoriza x² + 5x + 6.',
        steps: [
          'Busca dos números que sumen 5 y multipliquen 6: son 2 y 3.',
          'x² + 5x + 6 = (x + 2)(x + 3).',
          'Comprueba: (x + 2)(x + 3) = x² + 3x + 2x + 6. ✓',
        ],
        answer: '(x + 2)(x + 3)',
      },
      {
        title: 'Factor común y diferencia de cuadrados',
        problem: 'Factoriza 3x² − 12.',
        steps: [
          'Factor común 3: 3(x² − 4).',
          'x² − 4 es diferencia de cuadrados: (x + 2)(x − 2).',
          'Resultado: 3(x + 2)(x − 2).',
        ],
        answer: '3(x + 2)(x − 2)',
      },
    ],
    commonMistakes: [
      'Escribir (a + b)² = a² + b². Falta el término 2ab.',
      'Sumar términos no semejantes: 2x + 3x² ≠ 5x³.',
      'Olvidar distribuir el signo menos: −(x − 3) = −x + 3.',
    ],
    practice: [
      {
        question: '¿Cuál es el desarrollo de (x + 4)²?',
        options: ['x² + 16', 'x² + 4x + 16', 'x² + 8x + 16', 'x² + 8x + 8'],
        correctIndex: 2,
        solution: '(x + 4)² = x² + 2·x·4 + 4² = x² + 8x + 16.',
      },
      {
        question: 'Factoriza x² − 49.',
        options: ['(x − 7)²', '(x + 7)(x − 7)', 'x(x − 49)', '(x − 49)(x + 1)'],
        correctIndex: 1,
        solution: 'Es diferencia de cuadrados: x² − 7² = (x + 7)(x − 7).',
      },
      {
        question: 'Reduce: 3a − 2b + 5a + 4b − a',
        options: ['7a + 2b', '9a + 2b', '7a − 6b', '8a + 2b'],
        correctIndex: 0,
        solution: 'Términos con a: 3a + 5a − a = 7a. Términos con b: −2b + 4b = 2b. Resultado: 7a + 2b.',
      },
    ],
    paesTip: 'Si una alternativa parece "demasiado fácil" (como x² + 16 para (x + 4)²), casi siempre es el distractor.',
  },

  'M1::Proporcionalidad': {
    summary:
      'Dos magnitudes son **directamente proporcionales** si cuando una aumenta, la otra aumenta en la misma razón: su cociente es constante (y/x = k). Son **inversamente proporcionales** si cuando una aumenta, la otra disminuye en la misma razón: su producto es constante (x·y = k).\n\nEjemplo directo: más kilos de pan, más plata. Ejemplo inverso: más trabajadores, menos días para terminar una obra.',
    keyPoints: [
      'Directa: y = k·x. Su gráfico es una recta que pasa por el origen.',
      'Inversa: x·y = k. Su gráfico es una curva (hipérbola) que nunca toca los ejes.',
      'Para saber cuál es, pregúntate: si duplico una, ¿la otra se duplica (directa) o se reduce a la mitad (inversa)?',
      'Regla de tres directa: se multiplica cruzado. Regla de tres inversa: se multiplica en línea.',
    ],
    formulas: [
      { label: 'Directa', value: 'y₁/x₁ = y₂/x₂ = k' },
      { label: 'Inversa', value: 'x₁·y₁ = x₂·y₂ = k' },
    ],
    examples: [
      {
        title: 'Proporción directa',
        problem: 'Si 3 kg de manzanas cuestan $4.500, ¿cuánto cuestan 5 kg?',
        steps: [
          'Más kilos, más precio: directa.',
          'Precio por kilo: 4.500 ÷ 3 = 1.500.',
          '5 kg: 5 · 1.500 = 7.500.',
        ],
        answer: '$7.500',
      },
      {
        title: 'Proporción inversa',
        problem: '6 obreros construyen un muro en 10 días. ¿Cuántos días tardan 4 obreros?',
        steps: [
          'Menos obreros, más días: inversa. El producto obreros·días es constante.',
          'k = 6 · 10 = 60.',
          '4 · d = 60 → d = 15.',
        ],
        answer: '15 días',
      },
    ],
    commonMistakes: [
      'Aplicar regla de tres directa a un problema inverso (obtendrías 6,7 días en el ejemplo de los obreros, lo que no tiene sentido).',
      'Creer que toda recta es proporción directa. Si no pasa por el origen (y = 2x + 3), no lo es.',
    ],
    practice: [
      {
        question: 'Un auto recorre 240 km con 20 litros de bencina. ¿Cuántos litros necesita para 360 km?',
        options: ['24', '30', '32', '40'],
        correctIndex: 1,
        solution: 'Directa: 240/20 = 12 km por litro. 360 ÷ 12 = 30 litros.',
      },
      {
        question: 'A 60 km/h un viaje dura 3 horas. ¿Cuánto dura a 90 km/h?',
        options: ['2 horas', '4,5 horas', '1,5 horas', '2,5 horas'],
        correctIndex: 0,
        solution: 'Inversa (más velocidad, menos tiempo): 60 · 3 = 180 = 90 · t → t = 2 horas.',
      },
      {
        question: 'Si x e y son inversamente proporcionales y cuando x = 4, y = 6, ¿cuánto vale y cuando x = 8?',
        options: ['12', '3', '2', '6'],
        correctIndex: 1,
        solution: 'k = 4 · 6 = 24. Con x = 8: y = 24 ÷ 8 = 3.',
      },
    ],
    paesTip: 'Fíjate en las tablas: si al multiplicar las columnas siempre da lo mismo, es inversa; si al dividirlas da lo mismo, es directa.',
  },

  'M1::Ecuaciones e inecuaciones de primer grado': {
    summary:
      'Una **ecuación de primer grado** es una igualdad con una incógnita elevada a 1, como 3x + 5 = 20. Resolverla es despejar x haciendo la misma operación en ambos lados.\n\nUna **inecuación** es igual pero con <, >, ≤ o ≥. Se resuelve igual, con una regla extra: si multiplicas o divides por un número negativo, la desigualdad se da vuelta. La solución es un intervalo, no un solo número.',
    keyPoints: [
      'Lo que suma pasa restando, lo que multiplica pasa dividiendo (y viceversa).',
      'Si hay fracciones, multiplica toda la ecuación por el mínimo común múltiplo de los denominadores.',
      'En inecuaciones, al multiplicar o dividir por un negativo se invierte el signo: −2x > 6 → x < −3.',
      'Intervalos: x > 3 es ]3, +∞[; x ≤ 3 es ]−∞, 3]. El corchete hacia adentro incluye el extremo.',
      'En problemas, define bien qué es x antes de plantear la ecuación.',
    ],
    examples: [
      {
        title: 'Ecuación con paréntesis',
        problem: 'Resuelve 3(x − 2) = x + 8.',
        steps: [
          'Distribuye: 3x − 6 = x + 8.',
          'Junta las x a un lado: 3x − x = 8 + 6.',
          '2x = 14 → x = 7.',
        ],
        answer: 'x = 7',
      },
      {
        title: 'Inecuación que invierte el signo',
        problem: 'Resuelve 5 − 2x ≥ 11.',
        steps: [
          'Resta 5: −2x ≥ 6.',
          'Divide por −2 e invierte el signo: x ≤ −3.',
          'Solución: ]−∞, −3].',
        ],
        answer: 'x ≤ −3',
      },
      {
        title: 'Problema planteado',
        problem: 'La suma de tres números consecutivos es 72. ¿Cuál es el mayor?',
        steps: [
          'Sean x, x + 1, x + 2.',
          'x + (x + 1) + (x + 2) = 72 → 3x + 3 = 72.',
          '3x = 69 → x = 23. El mayor es x + 2 = 25.',
        ],
        answer: '25',
      },
    ],
    commonMistakes: [
      'No invertir la desigualdad al dividir por un número negativo.',
      'Distribuir mal: 3(x − 2) = 3x − 2 (falta multiplicar el 2).',
      'Responder x cuando la pregunta pide otra cosa (como el mayor de los números).',
    ],
    practice: [
      {
        question: 'Resuelve: x/2 + x/3 = 10',
        options: ['x = 6', 'x = 12', 'x = 10', 'x = 60'],
        correctIndex: 1,
        solution: 'Multiplica todo por 6: 3x + 2x = 60 → 5x = 60 → x = 12.',
      },
      {
        question: '¿Cuál es la solución de −3x + 4 < 10?',
        options: ['x < −2', 'x > −2', 'x > 2', 'x < 2'],
        correctIndex: 1,
        solution: '−3x < 6. Al dividir por −3 se invierte: x > −2.',
      },
      {
        question: 'Juan tiene el triple de la edad de su hijo. En 10 años, tendrá el doble. ¿Qué edad tiene el hijo hoy?',
        options: ['5', '10', '15', '20'],
        correctIndex: 1,
        solution: 'Hijo: x, Juan: 3x. En 10 años: 3x + 10 = 2(x + 10) → 3x + 10 = 2x + 20 → x = 10.',
      },
    ],
    paesTip: 'En alternativas con números, reemplazar cada opción en la ecuación es una estrategia válida y rápida.',
  },

  'M1::Sistemas de ecuaciones lineales (2x2)': {
    summary:
      'Un **sistema 2x2** son dos ecuaciones con dos incógnitas que deben cumplirse al mismo tiempo. Gráficamente, cada ecuación es una recta y la solución es el punto donde se cruzan.\n\nLos tres métodos más usados son sustitución, igualación y reducción. En la PAES el más rápido suele ser **reducción**: sumar o restar las ecuaciones para eliminar una incógnita.',
    keyPoints: [
      'Sustitución: despeja una incógnita en una ecuación y reemplázala en la otra.',
      'Reducción: multiplica las ecuaciones para que una incógnita tenga coeficientes opuestos y súmalas.',
      'Siempre verifica la solución en ambas ecuaciones.',
      'Muchos problemas de contexto (entradas de niños y adultos, monedas, mezclas) son sistemas 2x2.',
    ],
    examples: [
      {
        title: 'Método de reducción',
        problem: 'Resuelve: x + y = 10 y x − y = 4.',
        steps: [
          'Suma las ecuaciones: 2x = 14 → x = 7.',
          'Reemplaza en la primera: 7 + y = 10 → y = 3.',
          'Verifica: 7 − 3 = 4. ✓',
        ],
        answer: 'x = 7, y = 3',
      },
      {
        title: 'Problema de contexto',
        problem: 'En un cine, 3 entradas de adulto y 2 de niño cuestan $26.000. 1 de adulto y 4 de niño cuestan $22.000. ¿Cuánto cuesta la de adulto?',
        steps: [
          'Adulto = a, niño = n: 3a + 2n = 26.000 y a + 4n = 22.000.',
          'Multiplica la primera por 2: 6a + 4n = 52.000.',
          'Resta la segunda: 5a = 30.000 → a = 6.000.',
          'Comprueba: 6.000 + 4n = 22.000 → n = 4.000. Y 3·6.000 + 2·4.000 = 26.000. ✓',
        ],
        answer: '$6.000',
      },
    ],
    commonMistakes: [
      'Al multiplicar una ecuación, olvidar multiplicar también el lado derecho.',
      'Encontrar una incógnita y no calcular la otra, cuando la pregunta pide la segunda.',
      'Restar mal los signos al aplicar reducción.',
    ],
    practice: [
      {
        question: 'Si 2x + y = 11 y x − y = 1, ¿cuánto vale x?',
        options: ['3', '4', '5', '6'],
        correctIndex: 1,
        solution: 'Suma: 3x = 12 → x = 4. (Luego y = 3.)',
      },
      {
        question: 'En una granja hay gallinas y conejos: 20 cabezas y 56 patas. ¿Cuántos conejos hay?',
        options: ['6', '8', '12', '14'],
        correctIndex: 1,
        solution: 'g + c = 20 y 2g + 4c = 56. Multiplica la primera por 2: 2g + 2c = 40. Restando: 2c = 16 → c = 8.',
      },
      {
        question: 'Si x + y = 8 y x − y = 2, ¿cuánto vale x · y?',
        options: ['10', '15', '16', '12'],
        correctIndex: 1,
        solution: 'Suma: 2x = 10 → x = 5, y = 3. x · y = 15.',
      },
    ],
    paesTip: 'A veces no necesitas x e y por separado: si te piden x + y, sumar o restar las ecuaciones puede darte el resultado directo.',
  },

  'M1::Función lineal y afín': {
    summary:
      'Una **función lineal** tiene la forma f(x) = m·x: su gráfico es una recta que pasa por el origen. Una **función afín** es f(x) = m·x + n: una recta que corta el eje Y en n.\n\n**m** es la pendiente: cuánto sube (o baja) y cuando x aumenta en 1. **n** es el coeficiente de posición: el valor de y cuando x = 0. En contexto, n suele ser un cobro fijo y m un cobro por unidad.',
    keyPoints: [
      'm > 0: la recta sube. m < 0: la recta baja. m = 0: recta horizontal.',
      'Pendiente entre dos puntos: m = (y₂ − y₁) / (x₂ − x₁).',
      'Para graficar basta con dos puntos; usa x = 0 (da n) y otro valor fácil.',
      'Ejemplo de contexto: un taxi cobra $500 fijos más $200 por cada 200 metros. El fijo es n y el cobro por tramo es m.',
      'La lineal es un caso especial de la afín con n = 0, y modela proporción directa.',
    ],
    formulas: [
      { label: 'Función afín', value: 'f(x) = m·x + n' },
      { label: 'Pendiente', value: 'm = (y₂ − y₁) / (x₂ − x₁)' },
      { label: 'Recta por un punto', value: 'y − y₁ = m(x − x₁)' },
    ],
    examples: [
      {
        title: 'Encontrar la función',
        problem: 'Una recta pasa por (1, 5) y (3, 11). ¿Cuál es su ecuación?',
        steps: [
          'm = (11 − 5) / (3 − 1) = 6/2 = 3.',
          'Usa (1, 5): 5 = 3·1 + n → n = 2.',
          'f(x) = 3x + 2.',
        ],
        answer: 'f(x) = 3x + 2',
      },
      {
        title: 'Modelar una situación',
        problem: 'Un plan de celular cobra $8.000 fijos más $50 por cada MB adicional. ¿Cuánto pagas si usas 120 MB adicionales?',
        steps: [
          'f(x) = 50x + 8.000, donde x son los MB adicionales.',
          'f(120) = 50 · 120 + 8.000 = 6.000 + 8.000 = 14.000.',
        ],
        answer: '$14.000',
      },
    ],
    commonMistakes: [
      'Invertir la fórmula de la pendiente: (x₂ − x₁)/(y₂ − y₁).',
      'Confundir n (corte con eje Y) con el corte con el eje X.',
      'Llamar "lineal" a cualquier recta. Si no pasa por el origen, es afín.',
    ],
    practice: [
      {
        question: '¿Cuál es la pendiente de f(x) = −2x + 7?',
        options: ['7', '−2', '2', '−7'],
        correctIndex: 1,
        solution: 'En f(x) = mx + n, la pendiente es m = −2.',
      },
      {
        question: 'Si f(x) = 4x − 3, ¿para qué valor de x se cumple f(x) = 9?',
        options: ['3', '33', '1,5', '−3'],
        correctIndex: 0,
        solution: '4x − 3 = 9 → 4x = 12 → x = 3.',
      },
      {
        question: '¿Cuál de estas funciones es lineal (y no solo afín)?',
        options: ['f(x) = 2x + 1', 'f(x) = 5', 'f(x) = −3x', 'f(x) = x² '],
        correctIndex: 2,
        solution: 'Lineal es f(x) = mx, sin término independiente. Solo f(x) = −3x cumple.',
      },
    ],
    paesTip: 'En gráficos, lee n directamente donde la recta corta el eje Y, y calcula m con dos puntos de coordenadas enteras.',
  },

  'M1::Función cuadrática': {
    summary:
      'La **función cuadrática** es f(x) = ax² + bx + c con a ≠ 0. Su gráfico es una **parábola**. Si a > 0 abre hacia arriba (tiene mínimo); si a < 0 abre hacia abajo (tiene máximo).\n\nLos puntos clave son: el **vértice** (el punto más alto o más bajo), los **ceros** (donde corta el eje X, que son las soluciones de ax² + bx + c = 0) y el corte con el eje Y, que siempre es (0, c).',
    keyPoints: [
      'El signo de a indica hacia dónde abre la parábola.',
      'c es el punto de corte con el eje Y.',
      'El discriminante Δ = b² − 4ac dice cuántos ceros hay: Δ > 0 dos, Δ = 0 uno, Δ < 0 ninguno.',
      'El vértice tiene x = −b/(2a). Su y se obtiene reemplazando en f.',
      'El eje de simetría es la recta vertical x = −b/(2a).',
      'En contexto (lanzamientos, ganancias), el vértice da la altura máxima o la ganancia máxima.',
    ],
    formulas: [
      { label: 'Fórmula general', value: 'x = (−b ± √(b² − 4ac)) / (2a)' },
      { label: 'Discriminante', value: 'Δ = b² − 4ac' },
      { label: 'Vértice', value: 'V = (−b/(2a), f(−b/(2a)))' },
      { label: 'Suma y producto de raíces', value: 'x₁ + x₂ = −b/a,  x₁ · x₂ = c/a' },
    ],
    examples: [
      {
        title: 'Ceros y vértice',
        problem: 'Para f(x) = x² − 6x + 8, encuentra los ceros y el vértice.',
        steps: [
          'Ceros: factoriza x² − 6x + 8 = (x − 2)(x − 4). Ceros en x = 2 y x = 4.',
          'Vértice: x = −(−6)/(2·1) = 3.',
          'f(3) = 9 − 18 + 8 = −1. Vértice (3, −1).',
          'Como a = 1 > 0, la parábola abre hacia arriba y el vértice es un mínimo.',
        ],
        answer: 'Ceros: 2 y 4. Vértice: (3, −1)',
      },
      {
        title: 'Altura máxima',
        problem: 'La altura (m) de una pelota es h(t) = −5t² + 20t, con t en segundos. ¿Cuál es la altura máxima?',
        steps: [
          'a = −5 < 0, así que hay máximo en el vértice.',
          't = −20/(2·(−5)) = 2 segundos.',
          'h(2) = −5·4 + 20·2 = −20 + 40 = 20 m.',
        ],
        answer: '20 metros',
      },
    ],
    commonMistakes: [
      'Olvidar el signo de b en −b/(2a): si b = −6, entonces −b = 6.',
      'Calcular mal b² cuando b es negativo: (−6)² = 36, no −36.',
      'Responder el tiempo del vértice cuando piden la altura (o al revés).',
    ],
    practice: [
      {
        question: '¿Cuántos ceros reales tiene f(x) = x² + 2x + 5?',
        options: ['Ninguno', 'Uno', 'Dos', 'Infinitos'],
        correctIndex: 0,
        solution: 'Δ = 2² − 4·1·5 = 4 − 20 = −16 < 0. No tiene ceros reales.',
      },
      {
        question: '¿Cuáles son las soluciones de x² − 9 = 0?',
        options: ['x = 9', 'x = 3 y x = −3', 'x = 3', 'x = 81'],
        correctIndex: 1,
        solution: 'x² = 9 → x = ±3. Recuerda las dos raíces.',
      },
      {
        question: '¿Cuál es la coordenada x del vértice de f(x) = 2x² − 8x + 1?',
        options: ['−2', '2', '4', '−4'],
        correctIndex: 1,
        solution: 'x = −b/(2a) = −(−8)/(2·2) = 8/4 = 2.',
      },
    ],
    paesTip: 'Para identificar un gráfico, revisa en este orden: hacia dónde abre (signo de a), dónde corta el eje Y (c) y dónde está el vértice.',
  },

  'M1::Figuras geométricas': {
    summary:
      'Este tema cubre el **Teorema de Pitágoras** y el cálculo de **perímetros y áreas** de triángulos, paralelogramos, trapecios y círculos.\n\nEl perímetro es el largo del borde (se mide en cm, m). El área es la superficie encerrada (se mide en cm², m²). Pitágoras sirve en todo triángulo rectángulo para encontrar un lado conociendo los otros dos.',
    keyPoints: [
      'Pitágoras solo vale en triángulos rectángulos: a² + b² = c², donde c es la hipotenusa (el lado opuesto al ángulo recto).',
      'Tríos pitagóricos útiles: (3, 4, 5), (5, 12, 13), (8, 15, 17) y sus múltiplos (6, 8, 10).',
      'La altura de un triángulo es perpendicular a la base, no necesariamente un lado.',
      'Para figuras compuestas, divide en figuras simples y suma o resta áreas.',
      'Si una figura se amplía k veces, su perímetro se multiplica por k y su área por k².',
    ],
    formulas: [
      { label: 'Pitágoras', value: 'a² + b² = c²' },
      { label: 'Triángulo', value: 'A = (base · altura) / 2' },
      { label: 'Rectángulo / paralelogramo', value: 'A = base · altura' },
      { label: 'Trapecio', value: 'A = (B + b) · h / 2' },
      { label: 'Círculo', value: 'A = π r²,  Perímetro = 2π r' },
    ],
    examples: [
      {
        title: 'Pitágoras en contexto',
        problem: 'Una escalera de 10 m se apoya en una pared con su base a 6 m de ella. ¿A qué altura llega?',
        steps: [
          'La escalera es la hipotenusa: 6² + h² = 10².',
          '36 + h² = 100 → h² = 64 → h = 8.',
        ],
        answer: '8 metros',
      },
      {
        title: 'Área compuesta',
        problem: 'Un cuadrado de lado 4 cm tiene un semicírculo apoyado sobre uno de sus lados (hacia afuera). ¿Cuál es el área total? (usa π ≈ 3,14)',
        steps: [
          'Área del cuadrado: 4 · 4 = 16 cm².',
          'El semicírculo tiene diámetro 4, radio 2. Área: π · 2² / 2 = 2π ≈ 6,28 cm².',
          'Total: 16 + 6,28 = 22,28 cm².',
        ],
        answer: '16 + 2π ≈ 22,28 cm²',
      },
    ],
    commonMistakes: [
      'Usar el diámetro en lugar del radio en πr².',
      'Aplicar Pitágoras sumando la hipotenusa como si fuera un cateto.',
      'Olvidar dividir por 2 en el área del triángulo o del trapecio.',
    ],
    practice: [
      {
        question: 'Los catetos de un triángulo rectángulo miden 5 y 12. ¿Cuánto mide la hipotenusa?',
        options: ['13', '17', '√119', '15'],
        correctIndex: 0,
        solution: '5² + 12² = 25 + 144 = 169. √169 = 13.',
      },
      {
        question: 'Un trapecio tiene bases 10 y 6 cm y altura 4 cm. ¿Cuál es su área?',
        options: ['64 cm²', '32 cm²', '40 cm²', '20 cm²'],
        correctIndex: 1,
        solution: 'A = (10 + 6) · 4 / 2 = 16 · 2 = 32 cm².',
      },
      {
        question: 'Si el radio de un círculo se duplica, ¿qué pasa con su área?',
        options: ['Se duplica', 'Se triplica', 'Se cuadruplica', 'No cambia'],
        correctIndex: 2,
        solution: 'A = πr². Con 2r: π(2r)² = 4πr². El área se multiplica por 4.',
      },
    ],
    paesTip: 'Dibuja siempre la figura y marca los datos. Muchos problemas de Pitágoras esconden el triángulo rectángulo dentro de un rectángulo o un rombo.',
  },

  'M1::Cuerpos geométricos': {
    summary:
      'En M1 los cuerpos que se evalúan son el **cubo** y el **paralelepípedo** (una caja rectangular). Hay dos cosas que calcular: el **área de superficie** (cuánto material cubre la caja por fuera, en cm²) y el **volumen** (cuánto cabe adentro, en cm³).\n\nUn paralelepípedo tiene 6 caras rectangulares que vienen en pares iguales. Un cubo es un paralelepípedo con las tres aristas iguales.',
    keyPoints: [
      'Volumen = largo · ancho · alto.',
      'El área total suma las 6 caras: 2 de cada tipo.',
      'Si cada arista se multiplica por k, el área se multiplica por k² y el volumen por k³.',
      '1 litro = 1.000 cm³ = 1 dm³. 1 m³ = 1.000 litros.',
      'Revisa las unidades: si una medida está en metros y otra en centímetros, conviértelas antes.',
    ],
    formulas: [
      { label: 'Volumen paralelepípedo', value: 'V = a · b · c' },
      { label: 'Área paralelepípedo', value: 'A = 2(ab + bc + ac)' },
      { label: 'Volumen cubo', value: 'V = a³' },
      { label: 'Área cubo', value: 'A = 6a²' },
    ],
    examples: [
      {
        title: 'Área y volumen',
        problem: 'Una caja mide 5 cm × 4 cm × 3 cm. Calcula su área total y su volumen.',
        steps: [
          'Volumen: 5 · 4 · 3 = 60 cm³.',
          'Caras: 5·4 = 20, 4·3 = 12, 5·3 = 15.',
          'Área: 2(20 + 12 + 15) = 2 · 47 = 94 cm².',
        ],
        answer: 'Área 94 cm², volumen 60 cm³',
      },
      {
        title: 'Capacidad en litros',
        problem: 'Un estanque mide 2 m × 1 m × 0,5 m. ¿Cuántos litros caben?',
        steps: [
          'V = 2 · 1 · 0,5 = 1 m³.',
          '1 m³ = 1.000 litros.',
        ],
        answer: '1.000 litros',
      },
    ],
    commonMistakes: [
      'Contar solo 3 caras en el área (falta multiplicar por 2).',
      'Mezclar unidades (metros con centímetros).',
      'Pensar que si la arista se duplica, el volumen se duplica. En realidad se multiplica por 8.',
    ],
    practice: [
      {
        question: '¿Cuál es el volumen de un cubo de arista 4 cm?',
        options: ['16 cm³', '48 cm³', '64 cm³', '96 cm³'],
        correctIndex: 2,
        solution: 'V = 4³ = 64 cm³. (96 sería el área: 6 · 16.)',
      },
      {
        question: 'Si la arista de un cubo se triplica, su volumen:',
        options: ['Se triplica', 'Se multiplica por 6', 'Se multiplica por 9', 'Se multiplica por 27'],
        correctIndex: 3,
        solution: '(3a)³ = 27a³.',
      },
      {
        question: 'Una pecera mide 50 cm × 30 cm × 40 cm. ¿Cuántos litros caben?',
        options: ['6 litros', '60 litros', '600 litros', '120 litros'],
        correctIndex: 1,
        solution: 'V = 50 · 30 · 40 = 60.000 cm³. Como 1 litro = 1.000 cm³, son 60 litros.',
      },
    ],
    paesTip: 'Cuando la pregunta habla de "pintar", "forrar" o "envolver", es área. Cuando habla de "llenar" o "capacidad", es volumen.',
  },

  'M1::Transformaciones isométricas': {
    summary:
      'Una **transformación isométrica** mueve una figura sin cambiar su forma ni su tamaño. Son tres: **traslación** (desplazar), **reflexión** (espejo) y **rotación** (girar).\n\nEn el plano cartesiano se trabajan con coordenadas. Un **vector** (a, b) indica una traslación: mover a unidades en x y b en y.',
    keyPoints: [
      'Traslación por el vector (a, b): (x, y) → (x + a, y + b).',
      'Reflexión respecto al eje X: (x, y) → (x, −y).',
      'Reflexión respecto al eje Y: (x, y) → (−x, y).',
      'Reflexión respecto al origen (o rotación de 180°): (x, y) → (−x, −y).',
      'Rotación de 90° antihoraria con centro en el origen: (x, y) → (−y, x).',
      'Las isometrías conservan longitudes, ángulos y áreas.',
    ],
    formulas: [
      { label: 'Traslación', value: '(x, y) + (a, b) = (x + a, y + b)' },
      { label: 'Rotación 90° antihoraria', value: '(x, y) → (−y, x)' },
      { label: 'Rotación 90° horaria', value: '(x, y) → (y, −x)' },
      { label: 'Rotación 180°', value: '(x, y) → (−x, −y)' },
    ],
    examples: [
      {
        title: 'Traslación',
        problem: 'El punto A(2, −1) se traslada según el vector (−3, 4). ¿Dónde queda?',
        steps: ['x: 2 + (−3) = −1.', 'y: −1 + 4 = 3.'],
        answer: "A' = (−1, 3)",
      },
      {
        title: 'Rotación',
        problem: 'Rota el punto P(3, 1) en 90° en sentido antihorario con centro en el origen.',
        steps: ['Regla: (x, y) → (−y, x).', '(3, 1) → (−1, 3).'],
        answer: "P' = (−1, 3)",
      },
    ],
    commonMistakes: [
      'Confundir reflexión en eje X (cambia el signo de y) con reflexión en eje Y (cambia el signo de x).',
      'Confundir rotación horaria con antihoraria. Antihoraria es el sentido positivo.',
      'Aplicar transformaciones compuestas en el orden incorrecto.',
    ],
    practice: [
      {
        question: '¿Cuál es la reflexión del punto (4, −2) respecto al eje Y?',
        options: ['(4, 2)', '(−4, −2)', '(−4, 2)', '(−2, 4)'],
        correctIndex: 1,
        solution: 'Reflexión en eje Y: se cambia el signo de x. (4, −2) → (−4, −2).',
      },
      {
        question: 'El punto (1, 5) se traslada a (4, 2). ¿Cuál es el vector de traslación?',
        options: ['(3, −3)', '(5, 7)', '(−3, 3)', '(3, 3)'],
        correctIndex: 0,
        solution: 'Vector = final − inicial = (4 − 1, 2 − 5) = (3, −3).',
      },
      {
        question: '¿Dónde queda (2, 3) tras una rotación de 180° con centro en el origen?',
        options: ['(3, 2)', '(−2, 3)', '(−2, −3)', '(2, −3)'],
        correctIndex: 2,
        solution: 'Rotación de 180°: (x, y) → (−x, −y) = (−2, −3).',
      },
    ],
    paesTip: 'Si dudas con una rotación, dibuja el punto en una cuadrícula y gira la hoja. Es más confiable que memorizar mal una regla.',
  },

  'M1::Representación de datos a través de tablas y gráficos': {
    summary:
      'Este tema trata de leer e interpretar datos: **tablas de frecuencia**, gráficos (barras, circulares, líneas, histogramas) y el **promedio**.\n\nLa frecuencia absoluta (f) es cuántas veces aparece un dato. La frecuencia relativa es esa cantidad dividida por el total (se puede expresar como fracción, decimal o porcentaje). La frecuencia acumulada suma las frecuencias hasta ese dato.',
    keyPoints: [
      'La suma de las frecuencias absolutas es el total de datos (n).',
      'La suma de las frecuencias relativas es 1 (o 100 %).',
      'En un gráfico circular, el ángulo de cada sector es (frecuencia relativa) · 360°.',
      'El promedio es la suma de los datos dividida por la cantidad de datos.',
      'Con tabla de frecuencias: promedio = Σ(dato · frecuencia) / n.',
      'Lee bien los ejes: una escala que no parte en cero puede exagerar diferencias.',
    ],
    formulas: [
      { label: 'Frecuencia relativa', value: 'fr = f / n' },
      { label: 'Promedio', value: 'x̄ = (x₁ + x₂ + … + xₙ) / n' },
      { label: 'Promedio con tabla', value: 'x̄ = Σ(xᵢ · fᵢ) / n' },
      { label: 'Ángulo circular', value: 'ángulo = (f / n) · 360°' },
    ],
    examples: [
      {
        title: 'Promedio desde tabla',
        problem: 'Notas de un curso: nota 4 (5 alumnos), nota 5 (10 alumnos), nota 6 (5 alumnos). ¿Cuál es el promedio?',
        steps: [
          'n = 5 + 10 + 5 = 20.',
          'Σ(x·f) = 4·5 + 5·10 + 6·5 = 20 + 50 + 30 = 100.',
          'Promedio = 100 / 20 = 5.',
        ],
        answer: '5,0',
      },
      {
        title: 'Gráfico circular',
        problem: 'En una encuesta a 80 personas, 20 prefieren té. ¿Qué ángulo tiene ese sector?',
        steps: ['Frecuencia relativa: 20/80 = 0,25.', 'Ángulo: 0,25 · 360° = 90°.'],
        answer: '90°',
      },
    ],
    commonMistakes: [
      'Promediar los valores de la tabla sin ponderar por su frecuencia.',
      'Confundir frecuencia absoluta con acumulada al leer una tabla.',
      'Sacar conclusiones de un gráfico sin mirar la escala.',
    ],
    practice: [
      {
        question: 'El promedio de 4 números es 7. Si se agrega el número 12, ¿cuál es el nuevo promedio?',
        options: ['8', '9,5', '7,5', '8,5'],
        correctIndex: 0,
        solution: 'Suma original: 4 · 7 = 28. Nueva suma: 28 + 12 = 40. Nuevo promedio: 40 / 5 = 8.',
      },
      {
        question: 'En una tabla, un dato tiene frecuencia 6 y el total de datos es 24. ¿Cuál es su frecuencia relativa porcentual?',
        options: ['6 %', '24 %', '25 %', '4 %'],
        correctIndex: 2,
        solution: '6 / 24 = 0,25 = 25 %.',
      },
      {
        question: 'En un gráfico circular, un sector mide 72°. ¿Qué porcentaje representa?',
        options: ['72 %', '20 %', '25 %', '36 %'],
        correctIndex: 1,
        solution: '72 / 360 = 0,2 = 20 %.',
      },
    ],
    paesTip: 'Muchas preguntas de gráficos se responden sin calcular: lee con calma qué afirma cada alternativa y descarta las que el gráfico contradice.',
  },

  'M1::Medidas de posición': {
    summary:
      'Las **medidas de posición** dividen un conjunto ordenado de datos en partes iguales. Los **cuartiles** lo dividen en 4 partes (Q₁, Q₂, Q₃) y los **percentiles** en 100.\n\nQ₂ es la **mediana**: el dato del medio. Q₁ deja bajo él el 25 % de los datos y Q₃ el 75 %. El **diagrama de cajón** (boxplot) resume todo esto en un dibujo: mínimo, Q₁, mediana, Q₃ y máximo.',
    keyPoints: [
      'Siempre ordena los datos de menor a mayor antes de calcular.',
      'Mediana con n impar: el dato central. Con n par: el promedio de los dos centrales.',
      'Q₁ = percentil 25, Q₂ = percentil 50 = mediana, Q₃ = percentil 75.',
      'Rango intercuartil: Q₃ − Q₁. Mide la dispersión del 50 % central.',
      'En el cajón, la caja va de Q₁ a Q₃ y la línea interior es la mediana.',
      'Estar en el percentil 80 significa que el 80 % de los datos es menor o igual al tuyo.',
    ],
    formulas: [
      { label: 'Posición de la mediana', value: '(n + 1) / 2' },
      { label: 'Rango intercuartil', value: 'RIC = Q₃ − Q₁' },
    ],
    examples: [
      {
        title: 'Mediana y cuartiles',
        problem: 'Datos: 3, 7, 8, 5, 12, 10, 6. Calcula la mediana, Q₁ y Q₃.',
        steps: [
          'Ordena: 3, 5, 6, 7, 8, 10, 12 (n = 7).',
          'Mediana: posición 4 → 7.',
          'Mitad inferior (3, 5, 6): Q₁ = 5.',
          'Mitad superior (8, 10, 12): Q₃ = 10.',
        ],
        answer: 'Mediana 7, Q₁ = 5, Q₃ = 10',
      },
      {
        title: 'Leer un cajón',
        problem: 'Un diagrama de cajón muestra: mínimo 2, Q₁ = 4, mediana 6, Q₃ = 9, máximo 15. ¿Qué porcentaje de datos está entre 4 y 9?',
        steps: ['Entre Q₁ y Q₃ está la caja completa.', 'Eso corresponde al 50 % central de los datos.'],
        answer: '50 %',
      },
    ],
    commonMistakes: [
      'Calcular la mediana sin ordenar los datos.',
      'Confundir mediana con promedio.',
      'Creer que el percentil 90 significa sacar un 90 % de la nota.',
    ],
    practice: [
      {
        question: '¿Cuál es la mediana de 4, 9, 2, 7, 5, 8?',
        options: ['5', '6', '7', '5,8'],
        correctIndex: 1,
        solution: 'Ordenados: 2, 4, 5, 7, 8, 9. n = 6 (par): promedio de los centrales (5 + 7)/2 = 6.',
      },
      {
        question: 'Si Q₁ = 12 y Q₃ = 20, ¿cuál es el rango intercuartil?',
        options: ['8', '16', '32', '4'],
        correctIndex: 0,
        solution: 'RIC = 20 − 12 = 8.',
      },
      {
        question: 'Un estudiante está en el percentil 70 de su curso de 40 alumnos. ¿Cuántos alumnos tienen un puntaje menor o igual al suyo, aproximadamente?',
        options: ['12', '28', '30', '70'],
        correctIndex: 1,
        solution: '70 % de 40 = 28 alumnos.',
      },
    ],
    paesTip: 'En preguntas que comparan dos cajones, compara primero las medianas y después el ancho de las cajas (dispersión).',
  },

  'M1::Reglas de las probabilidades': {
    summary:
      'La **probabilidad** de un evento mide qué tan posible es, de 0 (imposible) a 1 (seguro). Si todos los resultados son igual de probables (regla de Laplace): P(A) = casos favorables / casos totales.\n\nPara combinar eventos se usan dos reglas. La **aditiva** (para "o"): sumar probabilidades. La **multiplicativa** (para "y"): multiplicar probabilidades, cuando los eventos son independientes.',
    keyPoints: [
      'P(A) está siempre entre 0 y 1.',
      'Complemento: P(no A) = 1 − P(A). Útil para "al menos uno".',
      'Regla aditiva para eventos que no pueden ocurrir juntos (excluyentes): P(A o B) = P(A) + P(B).',
      'Si pueden ocurrir juntos: P(A o B) = P(A) + P(B) − P(A y B).',
      'Regla multiplicativa para eventos independientes: P(A y B) = P(A) · P(B).',
      'Extracción sin reposición: el total cambia en la segunda extracción.',
    ],
    formulas: [
      { label: 'Laplace', value: 'P(A) = casos favorables / casos totales' },
      { label: 'Complemento', value: 'P(Aᶜ) = 1 − P(A)' },
      { label: 'Aditiva general', value: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' },
      { label: 'Multiplicativa (indep.)', value: 'P(A ∩ B) = P(A) · P(B)' },
    ],
    examples: [
      {
        title: 'Regla aditiva',
        problem: 'Se lanza un dado. ¿Cuál es la probabilidad de obtener un número par o un número mayor que 4?',
        steps: [
          'Pares: {2, 4, 6} → 3/6. Mayores que 4: {5, 6} → 2/6.',
          'El 6 está en ambos: P(ambos) = 1/6.',
          'P = 3/6 + 2/6 − 1/6 = 4/6 = 2/3.',
        ],
        answer: '2/3',
      },
      {
        title: 'Sin reposición',
        problem: 'Una bolsa tiene 3 bolitas rojas y 2 azules. Se sacan dos sin devolver. ¿Cuál es la probabilidad de que ambas sean rojas?',
        steps: [
          'Primera roja: 3/5.',
          'Segunda roja (quedan 2 rojas de 4): 2/4.',
          'P = 3/5 · 2/4 = 6/20 = 3/10.',
        ],
        answer: '3/10',
      },
    ],
    commonMistakes: [
      'Sumar cuando corresponde multiplicar ("y") o al revés ("o").',
      'Contar dos veces los casos comunes en la regla aditiva.',
      'No ajustar el total en extracciones sin reposición.',
    ],
    practice: [
      {
        question: 'Se lanzan dos monedas. ¿Cuál es la probabilidad de obtener al menos una cara?',
        options: ['1/4', '1/2', '3/4', '1'],
        correctIndex: 2,
        solution: 'Complemento: P(ninguna cara) = 1/2 · 1/2 = 1/4. P(al menos una) = 1 − 1/4 = 3/4.',
      },
      {
        question: 'Se elige al azar un número del 1 al 20. ¿Cuál es la probabilidad de que sea múltiplo de 5?',
        options: ['1/5', '1/4', '1/10', '5/20'],
        correctIndex: 0,
        solution: 'Múltiplos de 5: {5, 10, 15, 20} → 4 casos. 4/20 = 1/5. (5/20 no es correcto: son 4 casos, no 5.)',
      },
      {
        question: 'Se lanza un dado dos veces. ¿Cuál es la probabilidad de obtener 6 en ambos lanzamientos?',
        options: ['1/6', '1/12', '1/36', '2/6'],
        correctIndex: 2,
        solution: 'Lanzamientos independientes: 1/6 · 1/6 = 1/36.',
      },
    ],
    paesTip: 'Cuando aparezca "al menos uno", calcula 1 − P(ninguno). Casi siempre es más corto.',
  },
};
