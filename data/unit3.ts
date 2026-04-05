import type { Unit, TheorySection } from '@/types'

/* ------------------------------------------------------------------ */
/*  Teoría – Conjuntos Numéricos                                      */
/* ------------------------------------------------------------------ */
const theory_num: TheorySection[] = [
  {
    t: 'Números Naturales (ℕ)',
    body: 'Los números naturales son los que usamos para contar:\nℕ = {1, 2, 3, 4, ...}\n\nSi incluimos el cero, escribimos:\nℕ₀ = ℕ ∪ {0} = {0, 1, 2, 3, ...}\n\nEjemplo: la cantidad de alumnos en un aula es un número natural.',
  },
  {
    t: 'Números Enteros (ℤ)',
    body: 'Los enteros amplían los naturales incorporando el cero y los negativos:\nℤ = {..., −3, −2, −1, 0, 1, 2, 3, ...}\n\nCada número n tiene un opuesto −n que satisface:\nn + (−n) = 0\n\nEjemplo: el opuesto de 5 es −5, y el opuesto de −3 es 3.',
  },
  {
    t: 'Números Racionales (ℚ)',
    body: 'Un número racional es todo aquel que puede expresarse como fracción:\nℚ = { p/q : p ∈ ℤ, q ∈ ℤ, q ≠ 0 }\n\nIncluye decimales exactos y periódicos.\n\nEjemplos:\n• 3/4 = 0,75 (decimal exacto)\n• 1/3 = 0,333... (decimal periódico)\n• −7 = −7/1 (todo entero es racional)',
  },
  {
    t: 'Números Irracionales (I)',
    body: 'Son decimales infinitos no periódicos; no pueden escribirse como fracción p/q.\n\nEjemplos clásicos:\n• √2 ≈ 1,41421356...\n• π ≈ 3,14159265...\n• e ≈ 2,71828182...\n\nSi una raíz cuadrada no es exacta, el resultado es irracional.',
  },
  {
    t: 'Números Reales (ℝ) y la cadena de inclusión',
    body: 'El conjunto de los números reales reúne racionales e irracionales:\nℝ = ℚ ∪ I\n\nCadena de inclusión:\nℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ\n\nEs decir, todo natural es entero, todo entero es racional y todo racional es real.',
  },
  {
    t: 'Propiedades de las operaciones',
    body: 'Para la suma y la multiplicación en ℝ se cumplen:\n\n• Conmutativa: a + b = b + a ; a · b = b · a\n• Asociativa: (a + b) + c = a + (b + c)\n• Distributiva: a · (b + c) = a·b + a·c\n• Elemento neutro: suma → 0 ; producto → 1\n• Inverso aditivo de a: −a (a + (−a) = 0)\n• Inverso multiplicativo de a (a ≠ 0): 1/a (a · 1/a = 1)',
  },
  {
    t: 'Divisibilidad, MCD y MCM',
    body: 'Un número a es divisible por b si existe k entero tal que a = b·k.\n\nNúmeros primos: solo divisibles por 1 y por sí mismos (2, 3, 5, 7, 11, ...).\n\nMCD (Máximo Común Divisor): el mayor número que divide a ambos.\n• Ejemplo: MCD(12, 18) = 6\n\nMCM (Mínimo Común Múltiplo): el menor múltiplo positivo común.\n• Ejemplo: MCM(4, 6) = 12\n\nRelación útil: MCD(a, b) × MCM(a, b) = a × b',
  },
]

/* ------------------------------------------------------------------ */
/*  Teoría – Intervalos e Inecuaciones                                */
/* ------------------------------------------------------------------ */
const theory_int: TheorySection[] = [
  {
    t: 'Tipos de intervalos',
    body: 'Un intervalo es un subconjunto de ℝ formado por todos los números entre dos extremos.\n\n• Abierto (a, b): a < x < b — no incluye los extremos.\n• Cerrado [a, b]: a ≤ x ≤ b — incluye ambos extremos.\n• Semiabierto [a, b): a ≤ x < b — incluye solo el izquierdo.\n• Semiabierto (a, b]: a < x ≤ b — incluye solo el derecho.\n\nEjemplo: [2, 5) contiene 2, 3, 4 y todos los reales entre ellos, pero no incluye 5.',
  },
  {
    t: 'Intervalos infinitos',
    body: 'Cuando un extremo se extiende sin límite, usamos el símbolo ∞:\n\n• (−∞, a]: todos los reales menores o iguales a a.\n• [a, +∞): todos los reales mayores o iguales a a.\n• (−∞, a) y (a, +∞): sin incluir el extremo a.\n• (−∞, +∞) = ℝ (toda la recta real).\n\nImportante: ∞ no es un número real, por eso siempre va con paréntesis, nunca con corchete.',
  },
  {
    t: 'Unión e intersección de intervalos',
    body: 'Unión (A ∪ B): todos los elementos que están en A o en B (o en ambos).\nIntersección (A ∩ B): solo los elementos que están en A y en B simultáneamente.\n\nEjemplos:\n• [1, 4] ∪ [3, 7] = [1, 7]\n• (−∞, 3] ∩ [1, +∞) = [1, 3]\n• (1, 3) ∩ (2, 4) = (2, 3)',
  },
  {
    t: 'Inecuaciones lineales',
    body: 'Resolver una inecuación es hallar el conjunto de valores de x que la satisfacen.\n\nReglas clave:\n• Se opera igual que en ecuaciones, pero al multiplicar o dividir por un número negativo se invierte el sentido de la desigualdad.\n\nEjemplo: −3x ≤ 9\nDividimos por −3 (invertimos): x ≥ −3\nSolución: [−3, +∞)\n\nEjemplo: 2x − 1 < 5 → 2x < 6 → x < 3\nSolución: (−∞, 3)',
  },
  {
    t: 'Valor absoluto y distancia',
    body: 'El valor absoluto representa distancia en la recta numérica.\n\n• |x| < a ⟺ −a < x < a (intervalo abierto centrado en 0)\n• |x| > a ⟺ x < −a o x > a\n• |x − c| < r ⟺ c − r < x < c + r (entorno de radio r alrededor de c)\n\nEjemplo: |x − 1| < 2 ⟺ −1 < x < 3, es decir x ∈ (−1, 3).',
  },
  {
    t: 'Representación en la recta numérica',
    body: 'Los intervalos se representan gráficamente sobre una recta:\n\n• Círculo lleno ● en un extremo: el punto está incluido (corchete).\n• Círculo vacío ○ en un extremo: el punto no está incluido (paréntesis).\n• Flecha hacia la derecha o izquierda: el intervalo se extiende al infinito.\n\nEjemplo: (−2, 4] se dibuja con ○ en −2 y ● en 4, sombreando entre ambos.',
  },
]

/* ------------------------------------------------------------------ */
/*  Teoría – Potencias y Valor Absoluto                               */
/* ------------------------------------------------------------------ */
const theory_pot: TheorySection[] = [
  {
    t: 'Definición de potencia',
    body: 'La potencia aⁿ significa multiplicar la base a por sí misma n veces:\naⁿ = a × a × ... × a (n factores)\n\nEjemplo: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32\n\nCasos especiales:\n• a¹ = a\n• a⁰ = 1 (siempre que a ≠ 0)\n• 0⁰ queda indefinido.',
  },
  {
    t: 'Propiedades de potencias',
    body: 'Para bases iguales:\n• aᵐ · aⁿ = aᵐ⁺ⁿ (producto → se suman exponentes)\n• aᵐ / aⁿ = aᵐ⁻ⁿ (cociente → se restan exponentes)\n• (aᵐ)ⁿ = aᵐ·ⁿ (potencia de potencia → se multiplican)\n\nPara exponentes iguales:\n• (a · b)ⁿ = aⁿ · bⁿ\n• (a / b)ⁿ = aⁿ / bⁿ\n\nExponente negativo:\n• a⁻ⁿ = 1/aⁿ\n\nEjemplo: 3⁻² = 1/3² = 1/9',
  },
  {
    t: 'Raíces y exponentes fraccionarios',
    body: 'La raíz n-ésima se define como:\nⁿ√a = a^(1/n)\n\nEjemplos:\n• √16 = 16^(1/2) = 4\n• ³√27 = 27^(1/3) = 3\n• 8^(2/3) = (³√8)² = 2² = 4\n\nPropiedades de raíces:\n• √(a · b) = √a · √b\n• √(a / b) = √a / √b\n• ⁿ√(aᵐ) = a^(m/n)',
  },
  {
    t: 'Racionalización',
    body: 'Racionalizar es eliminar raíces del denominador.\n\nCaso 1 — Denominador simple:\n1/√3 = (1 · √3) / (√3 · √3) = √3/3\n\nCaso 2 — Denominador con suma o resta (conjugado):\n2/(√5 − 1): se multiplica por (√5 + 1)/(√5 + 1)\n= 2(√5 + 1) / (5 − 1) = 2(√5 + 1)/4 = (√5 + 1)/2\n\nEl conjugado de (a + √b) es (a − √b), y viceversa.',
  },
  {
    t: 'Valor absoluto',
    body: 'El valor absoluto de a se define:\n|a| = a si a ≥ 0\n|a| = −a si a < 0\n\nEquivalencia útil: |a| = √(a²)\n\nEjemplos:\n• |5| = 5\n• |−7| = 7\n• |0| = 0',
  },
  {
    t: 'Propiedades del valor absoluto',
    body: 'Para todo a, b ∈ ℝ:\n\n• |a| ≥ 0 (siempre no negativo)\n• |a · b| = |a| · |b|\n• |a / b| = |a| / |b| (b ≠ 0)\n• |a + b| ≤ |a| + |b| (desigualdad triangular)\n\nLa desigualdad triangular es fundamental: la \"distancia\" del paso directo nunca supera la suma de las distancias parciales.\n\nEjemplo: |3 − 8| = |−5| = 5 ≤ |3| + |−8| = 11 ✓',
  },
  {
    t: 'Factorial',
    body: 'El factorial de un entero no negativo n es:\nn! = n × (n − 1) × (n − 2) × ... × 2 × 1\n\nCasos:\n• 5! = 5 × 4 × 3 × 2 × 1 = 120\n• 3! = 6\n• 1! = 1\n• 0! = 1 (por convención)\n\nPropiedad útil: n! = n × (n − 1)!\nEjemplo: 6!/5! = 6',
  },
]

/* ------------------------------------------------------------------ */
/*  Módulo 1 – Conjuntos Numéricos                                    */
/* ------------------------------------------------------------------ */
const pool_num: { q: string; a: string; w: string[] }[] = [
  { q: '√2 pertenece al conjunto:', a: 'Irracionales (I)', w: ['ℕ (Naturales)', 'ℤ (Enteros)', 'ℚ (Racionales)'] },
  { q: '−3/4 pertenece a:', a: 'ℚ (Racionales)', w: ['ℕ (Naturales)', 'ℤ (Enteros)', 'Irracionales (I)'] },
  { q: 'El opuesto de −5 es:', a: '5', w: ['-5', '1/5', '-1/5'] },
  { q: 'El inverso multiplicativo de 2/3 es:', a: '3/2', w: ['-2/3', '2/3', '-3/2'] },
  { q: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ es:', a: 'Verdadero', w: ['Falso', 'Solo si ℕ incluye al 0', 'Depende del contexto'] },
  { q: '0 es un número:', a: 'Racional', w: ['Irracional', 'Solo natural', 'Ninguno de los anteriores'] },
  { q: 'Todo número natural es:', a: 'Entero', w: ['Irracional', 'Negativo', 'Decimal infinito'] },
  { q: 'π pertenece al conjunto:', a: 'Irracionales (I)', w: ['ℚ (Racionales)', 'ℤ (Enteros)', 'ℕ (Naturales)'] },
  { q: 'El MCD de 12 y 18 es:', a: '6', w: ['3', '36', '12'] },
  { q: 'El MCM de 4 y 6 es:', a: '12', w: ['24', '2', '6'] },
  { q: '¿Cuál de los siguientes es un número primo?', a: '13', w: ['9', '15', '21'] },
  { q: '¿Cuántos divisores tiene el número 12?', a: '6', w: ['4', '5', '3'] },
  { q: 'La fracción 6/8 simplificada es:', a: '3/4', w: ['2/4', '6/8', '1/2'] },
  { q: '−7 pertenece al conjunto:', a: 'ℤ (Enteros)', w: ['ℕ (Naturales)', 'Irracionales (I)', 'Solo ℝ'] },
  { q: 'El resultado de (−3) × (−4) es:', a: '12', w: ['-12', '-7', '7'] },
  { q: '¿Cuál es la propiedad de a + b = b + a?', a: 'Conmutativa', w: ['Asociativa', 'Distributiva', 'Identidad'] },
  { q: 'El elemento neutro de la suma es:', a: '0', w: ['1', '-1', 'No existe'] },
  { q: 'El elemento neutro de la multiplicación es:', a: '1', w: ['0', '-1', 'No existe'] },
  { q: '√9 es un número:', a: 'Racional', w: ['Irracional', 'Solo natural', 'Complejo'] },
  { q: '0.333... (periódico) es un número:', a: 'Racional', w: ['Irracional', 'Entero', 'Natural'] },
  { q: 'La descomposición en primos de 60 es:', a: '2² × 3 × 5', w: ['2 × 3 × 10', '4 × 15', '2 × 30'] },
  { q: '¿Cuál NO es un número racional?', a: '√5', w: ['1/3', '0.25', '-7'] },
  { q: 'El inverso aditivo de 8 es:', a: '-8', w: ['1/8', '8', '-1/8'] },
  { q: 'Si a × b = 0, entonces:', a: 'a = 0 o b = 0 (o ambos)', w: ['a = 0 y b = 0', 'a ≠ 0 y b ≠ 0', 'No se puede determinar'] },
  { q: '¿Cuál es la propiedad de a(b + c) = ab + ac?', a: 'Distributiva', w: ['Conmutativa', 'Asociativa', 'Clausura'] },
  { q: 'El número 1 es:', a: 'Natural, entero y racional', w: ['Solo natural', 'Solo entero', 'Irracional'] },
  { q: 'El MCD de 15 y 25 es:', a: '5', w: ['15', '75', '1'] },
  { q: '−√3 pertenece a:', a: 'Irracionales (I)', w: ['ℚ (Racionales)', 'ℤ (Enteros)', 'ℕ (Naturales)'] },
  { q: '¿Cuántos números primos hay entre 1 y 10?', a: '4 (2, 3, 5, 7)', w: ['3', '5', '6'] },
]

/* ------------------------------------------------------------------ */
/*  Módulo 2 – Intervalos e Inecuaciones                              */
/* ------------------------------------------------------------------ */
const pool_int: { q: string; a: string; w: string[] }[] = [
  { q: 'El intervalo [2, 5) contiene:', a: '2 pero no 5', w: ['5 pero no 2', 'Ni 2 ni 5', '2 y 5'] },
  { q: '(−∞, 3] ∩ [1, +∞) =', a: '[1, 3]', w: ['(1, 3)', '(−∞, +∞)', '[1, 3)'] },
  { q: 'Si 2x − 1 < 5, entonces x ∈:', a: '(−∞, 3)', w: ['(−∞, 3]', '(3, +∞)', '[3, +∞)'] },
  { q: 'El conjunto {x ∈ ℝ / |x| < 3} es:', a: '(−3, 3)', w: ['[−3, 3]', '(0, 3)', '[0, 3)'] },
  { q: '[1, 4] ∪ [3, 7] =', a: '[1, 7]', w: ['[3, 4]', '[1, 4] ∪ [3, 7]', '(1, 7)'] },
  { q: 'El intervalo (−2, 2) es:', a: 'Abierto', w: ['Cerrado', 'Semiabierto', 'Acotado y cerrado'] },
  { q: 'El intervalo [0, +∞) es:', a: 'Semiabierto (cerrado a la izquierda)', w: ['Abierto', 'Cerrado', 'Acotado'] },
  { q: 'Si x + 3 > 7, entonces x ∈:', a: '(4, +∞)', w: ['[4, +∞)', '(−∞, 4)', '(−∞, 4]'] },
  { q: '(−∞, 2) ∪ (2, +∞) es igual a:', a: 'ℝ − {2}', w: ['ℝ', '∅', '(−∞, +∞)'] },
  { q: '[−1, 3] ∩ (0, 5) =', a: '(0, 3]', w: ['[0, 3]', '(−1, 5)', '[−1, 3]'] },
  { q: 'Si −3x ≤ 9, entonces x ∈:', a: '[−3, +∞)', w: ['(−∞, −3]', '(−∞, 3]', '[3, +∞)'] },
  { q: 'El complemento de (2, 5) respecto de ℝ es:', a: '(−∞, 2] ∪ [5, +∞)', w: ['[2, 5]', '(−∞, 2) ∪ (5, +∞)', '{2, 5}'] },
  { q: '¿Cuántos enteros contiene el intervalo (−2, 3]?', a: '5 (−1, 0, 1, 2, 3)', w: ['4', '6', '3'] },
  { q: 'Si 1 ≤ 2x + 1 ≤ 5, entonces x ∈:', a: '[0, 2]', w: ['(0, 2)', '[1, 5]', '(−1, 2]'] },
  { q: 'La unión de (−∞, 0) y [0, +∞) es:', a: 'ℝ', w: ['ℝ − {0}', '∅', '[0, +∞)'] },
  { q: 'Si |x| ≤ 5, entonces x ∈:', a: '[−5, 5]', w: ['(−5, 5)', '[0, 5]', '(−5, 5]'] },
  { q: '(1, 3) ∩ (2, 4) =', a: '(2, 3)', w: ['(1, 4)', '{2, 3}', '(1, 3)'] },
  { q: 'Si 3x + 2 ≥ 8, entonces x ∈:', a: '[2, +∞)', w: ['(2, +∞)', '(−∞, 2]', '(−∞, 2)'] },
  { q: 'El intervalo [a, a] representa:', a: 'El conjunto {a}', w: ['El intervalo vacío', 'Todo ℝ', 'No tiene sentido'] },
  { q: '(−∞, −1) ∪ (−1, +∞) =', a: 'ℝ − {−1}', w: ['ℝ', '∅', '(−1, +∞)'] },
  { q: 'Si x/2 − 1 > 0, entonces x ∈:', a: '(2, +∞)', w: ['[2, +∞)', '(−∞, 2)', '(0, +∞)'] },
  { q: '[0, 1] ∪ [2, 3] es un conjunto:', a: 'No conexo (dos piezas separadas)', w: ['Conexo', 'Vacío', 'Igual a [0, 3]'] },
  { q: 'Si −2 < x ≤ 4, el intervalo es:', a: '(−2, 4]', w: ['[−2, 4]', '[−2, 4)', '(−2, 4)'] },
  { q: '{x ∈ ℝ / |x − 1| < 2} =', a: '(−1, 3)', w: ['[−1, 3]', '(1, 3)', '(−2, 2)'] },
  { q: 'Si 5 − x ≥ 3, entonces x ∈:', a: '(−∞, 2]', w: ['[2, +∞)', '(−∞, 2)', '(2, +∞)'] },
  { q: '[−3, 0] ∩ [0, 4] =', a: '{0}', w: ['[−3, 4]', '∅', '[0, 0]'] },
  { q: 'La longitud del intervalo [−2, 5] es:', a: '7', w: ['3', '5', '−7'] },
]

/* ------------------------------------------------------------------ */
/*  Módulo 3 – Potencias y Valor Absoluto                             */
/* ------------------------------------------------------------------ */
const pool_pot: { q: string; a: string; w: string[] }[] = [
  { q: '2³ · 2⁴ =', a: '2⁷ = 128', w: ['2¹² = 4096', '4⁷', '2³ = 8'] },
  { q: '√(a²) =', a: '|a|', w: ['a', '-a', 'a²'] },
  { q: '|−7| =', a: '7', w: ['-7', '0', '1/7'] },
  { q: '(aᵐ)ⁿ =', a: 'aᵐⁿ', w: ['aᵐ⁺ⁿ', 'aᵐ⁻ⁿ', 'nᵃᵐ'] },
  { q: 'a⁰ = (a ≠ 0):', a: '1', w: ['0', 'a', 'Indefinido'] },
  { q: '5! =', a: '120', w: ['25', '60', '720'] },
  { q: 'Para racionalizar 1/√3, se multiplica por:', a: '√3/√3', w: ['3/3', '1/3', '√3'] },
  { q: '(2³)² =', a: '2⁶ = 64', w: ['2⁵ = 32', '2⁹ = 512', '4³ = 64'] },
  { q: '3⁻² =', a: '1/9', w: ['-9', '-6', '9'] },
  { q: '√(49) =', a: '7', w: ['±7', '49/2', '24.5'] },
  { q: '|3 − 8| =', a: '5', w: ['-5', '11', '−11'] },
  { q: 'a⁻ⁿ =', a: '1/aⁿ', w: ['-aⁿ', '(-a)ⁿ', 'a/n'] },
  { q: '(ab)ⁿ =', a: 'aⁿ · bⁿ', w: ['a · bⁿ', 'aⁿ · b', '(a + b)ⁿ'] },
  { q: '4! / 2! =', a: '12', w: ['2', '2!', '6'] },
  { q: '√(50) simplificado es:', a: '5√2', w: ['25√2', '√50', '10√5'] },
  { q: '(a/b)ⁿ =', a: 'aⁿ/bⁿ', w: ['a/bⁿ', 'aⁿ/b', '(a−b)ⁿ'] },
  { q: 'Si |x| = 4, entonces x =', a: '4 o −4', w: ['Solo 4', 'Solo −4', '0'] },
  { q: '2⁵ / 2³ =', a: '2² = 4', w: ['2⁸ = 256', '2¹⁵', '2² = 8'] },
  { q: '√(12) simplificado es:', a: '2√3', w: ['3√2', '4√3', '6'] },
  { q: '|x| ≥ 0 para todo x ∈ ℝ es:', a: 'Verdadero', w: ['Falso', 'Solo si x > 0', 'Solo si x ∈ ℤ'] },
  { q: '(−2)⁴ =', a: '16', w: ['-16', '-8', '8'] },
  { q: '−2⁴ =', a: '-16', w: ['16', '-8', '8'] },
  { q: '0! =', a: '1', w: ['0', 'Indefinido', '∞'] },
  { q: '³√(−8) =', a: '−2', w: ['2', 'No existe en ℝ', '−4'] },
  { q: 'Si |2x − 1| = 5, entonces x =', a: '3 o −2', w: ['Solo 3', 'Solo −2', '5 o −5'] },
  { q: 'Para racionalizar 2/(√5 − 1), se multiplica por:', a: '(√5 + 1)/(√5 + 1)', w: ['√5/√5', '(√5 − 1)/(√5 − 1)', '1/√5'] },
  { q: '(3²)³ / 3⁴ =', a: '3² = 9', w: ['3⁶ = 729', '3¹ = 3', '3³ = 27'] },
  { q: '||−4| − |−9|| =', a: '5', w: ['13', '-5', '−13'] },
  { q: '8^(2/3) =', a: '4', w: ['8', '2', '16'] },
  { q: '6! / 5! =', a: '6', w: ['1!', '30', '720'] },
  { q: '√(a) · √(b) =', a: '√(ab)', w: ['√(a + b)', 'ab', '√a + √b'] },
  { q: '(−3)³ =', a: '−27', w: ['27', '−9', '9'] },
  { q: '27^(1/3) =', a: '3', w: ['9', '27/3', '√27'] },
]

/* ------------------------------------------------------------------ */
/*  Unidad 3                                                          */
/* ------------------------------------------------------------------ */
export const UNIT3: Unit = {
  id: 'u3',
  title: 'NUMEROS REALES',
  color: '#b04848',
  modules: [
    { id: 'num', title: 'Conjuntos Numéricos', icon: 'ℝ', theory: theory_num, pool: pool_num },
    { id: 'int', title: 'Intervalos e Inecuaciones', icon: '[a,b]', theory: theory_int, pool: pool_int },
    { id: 'pot', title: 'Potencias y Valor Absoluto', icon: 'xⁿ', theory: theory_pot, pool: pool_pot },
  ],
}
