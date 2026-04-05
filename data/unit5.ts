import type { Unit } from '@/types'

/* ------------------------------------------------------------------ */
/*  Módulo 1 – Forma Binómica                                        */
/* ------------------------------------------------------------------ */
const pool_intro: { q: string; a: string; w: string[] }[] = [
  {
    q: 'La unidad imaginaria i cumple que i² =',
    a: '−1',
    w: ['1', 'i', '−i'],
  },
  {
    q: 'Si z = 3 + 4i, Re(z) =',
    a: '3',
    w: ['4', '3 + 4i', '−3'],
  },
  {
    q: 'Si z = 3 + 4i, Im(z) =',
    a: '4',
    w: ['3', '4i', '−4'],
  },
  {
    q: 'El complejo (2, −1) en forma binómica es:',
    a: '2 − i',
    w: ['2 + i', '−1 + 2i', '−2 + i'],
  },
  {
    q: 'i⁴ =',
    a: '1',
    w: ['i', '−1', '−i'],
  },
  {
    q: 'i³ =',
    a: '−i',
    w: ['i', '1', '−1'],
  },
  {
    q: 'i¹ =',
    a: 'i',
    w: ['1', '−1', '−i'],
  },
  {
    q: 'El conjunto de los números complejos se denota:',
    a: 'ℂ',
    w: ['ℝ', 'ℚ', 'ℤ'],
  },
  {
    q: 'Todo número real a se escribe como complejo:',
    a: 'a + 0i',
    w: ['0 + ai', 'a + ai', 'ai'],
  },
  {
    q: 'El complejo (0, 1) corresponde a:',
    a: 'i',
    w: ['1', '−1', '0'],
  },
  {
    q: 'Si z = −5 + 0i, entonces z es:',
    a: 'Un número real',
    w: ['Imaginario puro', 'No es complejo', 'Irracional'],
  },
  {
    q: 'Si z = 0 + 7i, z es:',
    a: 'Imaginario puro',
    w: ['Real', 'Cero', 'Racional'],
  },
  {
    q: 'Re(−2 + 5i) =',
    a: '−2',
    w: ['5', '2', '−5'],
  },
  {
    q: 'Im(6 − 3i) =',
    a: '−3',
    w: ['6', '3', '−6'],
  },
  {
    q: 'El complejo (0, 0) es:',
    a: 'El cero complejo (0 + 0i)',
    w: ['No existe', 'La unidad imaginaria', 'Indefinido'],
  },
  {
    q: 'Dos complejos a+bi y c+di son iguales si y solo si:',
    a: 'a = c y b = d',
    w: ['a = c o b = d', 'a + b = c + d', 'ab = cd'],
  },
  {
    q: '(3, 5) en forma binómica es:',
    a: '3 + 5i',
    w: ['5 + 3i', '3 − 5i', '−3 + 5i'],
  },
  {
    q: 'La parte imaginaria de 8 es:',
    a: '0',
    w: ['8', '8i', 'No tiene'],
  },
  {
    q: 'i⁰ =',
    a: '1',
    w: ['0', 'i', '−1'],
  },
  {
    q: 'El complejo z = a + bi se representa como par ordenado:',
    a: '(a, b)',
    w: ['(b, a)', '(a, bi)', '(ai, b)'],
  },
  {
    q: '¿Qué relación hay entre ℝ y ℂ?',
    a: 'ℝ ⊂ ℂ',
    w: ['ℂ ⊂ ℝ', 'Son iguales', 'Son disjuntos'],
  },
  {
    q: 'Si z = 0 + bi con b ≠ 0, entonces Re(z) =',
    a: '0',
    w: ['b', 'bi', '−b'],
  },
  {
    q: 'La forma binómica de (−4, 2) es:',
    a: '−4 + 2i',
    w: ['4 − 2i', '2 − 4i', '−2 + 4i'],
  },
  {
    q: 'i⁶ =',
    a: '−1',
    w: ['1', 'i', '−i'],
  },
  {
    q: 'i⁵ =',
    a: 'i',
    w: ['−i', '1', '−1'],
  },
  {
    q: 'Im(4) =',
    a: '0',
    w: ['4', '4i', 'No definido'],
  },
]

/* ------------------------------------------------------------------ */
/*  Módulo 2 – Conjugado y Módulo                                     */
/* ------------------------------------------------------------------ */
const pool_geo: { q: string; a: string; w: string[] }[] = [
  {
    q: 'El conjugado de 3 + 2i es:',
    a: '3 − 2i',
    w: ['−3 + 2i', '−3 − 2i', '2 + 3i'],
  },
  {
    q: 'El opuesto de 1 − 3i es:',
    a: '−1 + 3i',
    w: ['1 + 3i', '−1 − 3i', '3 − i'],
  },
  {
    q: '|3 + 4i| =',
    a: '5',
    w: ['7', '25', '√7'],
  },
  {
    q: '|z|² = z · z̄ es:',
    a: 'Verdadero',
    w: ['Falso', 'Solo si z es real', 'Solo si z es imaginario puro'],
  },
  {
    q: 'z + z̄ =',
    a: '2·Re(z)',
    w: ['2·Im(z)', '0', '|z|²'],
  },
  {
    q: 'z − z̄ =',
    a: '2i·Im(z)',
    w: ['2·Re(z)', '0', '|z|'],
  },
  {
    q: 'El conjugado de un real a es:',
    a: 'a (él mismo)',
    w: ['−a', 'ai', '0'],
  },
  {
    q: 'El conjugado de 5i es:',
    a: '−5i',
    w: ['5i', '5', '−5'],
  },
  {
    q: '|−3 + 4i| =',
    a: '5',
    w: ['−5', '1', '7'],
  },
  {
    q: 'Si z̄ = z, entonces z es:',
    a: 'Un número real',
    w: ['Imaginario puro', 'Cero', 'Complejo no real'],
  },
  {
    q: 'Si z̄ = −z, entonces z es:',
    a: 'Imaginario puro (o cero)',
    w: ['Real no nulo', 'Cualquier complejo', 'No existe tal z'],
  },
  {
    q: '|i| =',
    a: '1',
    w: ['0', 'i', '−1'],
  },
  {
    q: 'El conjugado del conjugado de z es:',
    a: 'z',
    w: ['−z', 'z̄', '|z|'],
  },
  {
    q: '|z| ≥ 0 para todo z ∈ ℂ es:',
    a: 'Verdadero',
    w: ['Falso', 'Solo para z real', 'Solo si z ≠ 0'],
  },
  {
    q: '|z| = 0 si y solo si:',
    a: 'z = 0',
    w: ['z es real', 'z es imaginario puro', 'Re(z) = 0'],
  },
  {
    q: 'El módulo de 1 + i es:',
    a: '√2',
    w: ['2', '1', '√3'],
  },
  {
    q: 'El conjugado de −2 − 7i es:',
    a: '−2 + 7i',
    w: ['2 + 7i', '2 − 7i', '−2 − 7i'],
  },
  {
    q: '|5 − 12i| =',
    a: '13',
    w: ['17', '7', '√17'],
  },
  {
    q: 'En el plano complejo, el eje horizontal representa:',
    a: 'La parte real',
    w: ['La parte imaginaria', 'El módulo', 'El argumento'],
  },
  {
    q: 'En el plano complejo, el eje vertical representa:',
    a: 'La parte imaginaria',
    w: ['La parte real', 'El módulo', 'El conjugado'],
  },
  {
    q: 'El módulo de z = a + bi se calcula como:',
    a: '√(a² + b²)',
    w: ['a + b', '|a| + |b|', 'a² + b²'],
  },
  {
    q: '|z · w| =',
    a: '|z| · |w|',
    w: ['|z| + |w|', '|z + w|', '|z|²'],
  },
  {
    q: 'El conjugado de (4 + i) es:',
    a: '4 − i',
    w: ['−4 + i', '−4 − i', '4 + i'],
  },
  {
    q: 'Geométricamente, conjugar z equivale a:',
    a: 'Reflejar respecto al eje real',
    w: ['Reflejar respecto al eje imaginario', 'Rotar 90°', 'Duplicar el módulo'],
  },
  {
    q: '|z̄| =',
    a: '|z|',
    w: ['−|z|', '|z|²', '1/|z|'],
  },
  {
    q: 'El opuesto de −4 + 2i es:',
    a: '4 − 2i',
    w: ['−4 − 2i', '4 + 2i', '−4 + 2i'],
  },
]

/* ------------------------------------------------------------------ */
/*  Módulo 3 – Operaciones en ℂ                                       */
/* ------------------------------------------------------------------ */
const pool_calc: { q: string; a: string; w: string[] }[] = [
  {
    q: '(2+i) + (1−3i) =',
    a: '3 − 2i',
    w: ['3 + 2i', '1 − 4i', '3 − 4i'],
  },
  {
    q: '(1+i)(1−i) =',
    a: '2',
    w: ['0', '1 − i²', '2i'],
  },
  {
    q: 'i²³ =',
    a: '−i',
    w: ['i', '1', '−1'],
  },
  {
    q: '(2+3i)(1−i) =',
    a: '5 + i',
    w: ['5 − i', '−1 + 5i', '2 − 3i'],
  },
  {
    q: 'El neutro de la suma en ℂ es:',
    a: '(0, 0)',
    w: ['(1, 0)', '(0, 1)', '(1, 1)'],
  },
  {
    q: 'El neutro del producto en ℂ es:',
    a: '(1, 0)',
    w: ['(0, 0)', '(0, 1)', '(1, 1)'],
  },
  {
    q: '(4 + 2i) − (1 + 5i) =',
    a: '3 − 3i',
    w: ['5 + 7i', '3 + 3i', '5 − 3i'],
  },
  {
    q: '(3i)(2i) =',
    a: '−6',
    w: ['6', '6i', '−6i'],
  },
  {
    q: 'El inverso multiplicativo de i es:',
    a: '−i',
    w: ['i', '1', '1/i'],
  },
  {
    q: '(1+i)² =',
    a: '2i',
    w: ['2', '1 + 2i', '2 + 2i'],
  },
  {
    q: '(2+i)/(1−i) = (simplificado)',
    a: '1/2 + 3i/2',
    w: ['2 − i', '3 + i', '1 + i'],
  },
  {
    q: 'Para dividir complejos se multiplica por:',
    a: 'El conjugado del denominador (arriba y abajo)',
    w: ['El opuesto del numerador', 'El módulo del denominador', 'i'],
  },
  {
    q: '(5 + 0i)(0 + 2i) =',
    a: '10i',
    w: ['10', '−10', '−10i'],
  },
  {
    q: 'i¹⁰⁰ =',
    a: '1',
    w: ['i', '−1', '−i'],
  },
  {
    q: 'i¹⁷ =',
    a: 'i',
    w: ['−i', '1', '−1'],
  },
  {
    q: '(3−2i) + (−3+2i) =',
    a: '0',
    w: ['6 − 4i', '−6 + 4i', '6'],
  },
  {
    q: '(1+2i)(1+2i) =',
    a: '−3 + 4i',
    w: ['3 + 4i', '5', '1 + 4i'],
  },
  {
    q: '(a+bi)(a−bi) =',
    a: 'a² + b²',
    w: ['a² − b²', '2a', '2bi'],
  },
  {
    q: 'i⁵⁰ =',
    a: '−1',
    w: ['1', 'i', '−i'],
  },
  {
    q: '(4+3i) · conjugado(4+3i) =',
    a: '25',
    w: ['7', '16 + 9i', '−7'],
  },
  {
    q: '1/i =',
    a: '−i',
    w: ['i', '1', '−1'],
  },
  {
    q: '(2+i) + conjugado(2+i) =',
    a: '4',
    w: ['2i', '2 + 2i', '0'],
  },
  {
    q: '(6+8i)/2 =',
    a: '3 + 4i',
    w: ['6 + 4i', '3 + 8i', '4 + 3i'],
  },
  {
    q: 'La ecuación z² = −1 tiene como soluciones:',
    a: 'z = i y z = −i',
    w: ['z = 1 y z = −1', 'No tiene solución', 'z = 1+i'],
  },
  {
    q: '(−i)² =',
    a: '−1',
    w: ['1', 'i', '−i'],
  },
  {
    q: 'Si z = 2 + 3i, entonces z + (−z) =',
    a: '0',
    w: ['4 + 6i', '2 + 3i', '−2 − 3i'],
  },
  {
    q: 'i⁴² =',
    a: '−1',
    w: ['1', 'i', '−i'],
  },
]

/* ================================================================== */
/*  Teoría – Forma Binómica                                            */
/* ================================================================== */

const theory_intro: { t: string; body: string }[] = [
  {
    t: 'Motivación: ¿por qué los complejos?',
    body:
      'En los números reales, ecuaciones como x² + 1 = 0 no tienen solución, porque ningún real elevado al cuadrado da un valor negativo.\n\n' +
      'Para resolver este problema se introduce la unidad imaginaria i, definida por la propiedad:\n\n' +
      'i² = −1\n\n' +
      'Con esta definición se construye el conjunto de los números complejos ℂ, que extiende a ℝ.',
  },
  {
    t: 'Definición de número complejo',
    body:
      'Un número complejo z se define como un par ordenado (a, b) con a, b ∈ ℝ.\n\n' +
      'Forma binómica: z = a + bi\n\n' +
      '• Re(z) = a → parte real.\n' +
      '• Im(z) = b → parte imaginaria (es un número real, no incluye la i).\n\n' +
      'Dos complejos son iguales si y solo si sus partes reales y sus partes imaginarias coinciden.',
  },
  {
    t: 'Casos particulares',
    body:
      '• Complejo real: z = (a, 0) = a + 0i = a. Su parte imaginaria es 0.\n' +
      '  Todo número real es un complejo con Im(z) = 0, por lo que ℝ ⊂ ℂ.\n\n' +
      '• Imaginario puro: z = (0, b) = 0 + bi = bi. Su parte real es 0 (con b ≠ 0).\n\n' +
      '• El cero complejo: z = (0, 0) = 0 + 0i = 0.',
  },
  {
    t: 'Potencias de la unidad imaginaria',
    body:
      'Las potencias de i siguen un ciclo de período 4:\n\n' +
      '• i¹ = i\n' +
      '• i² = −1\n' +
      '• i³ = i² · i = −1 · i = −i\n' +
      '• i⁴ = i² · i² = (−1)(−1) = 1\n\n' +
      'A partir de i⁴ = 1, el patrón se repite: i⁵ = i, i⁶ = −1, i⁷ = −i, i⁸ = 1, …\n\n' +
      'Para calcular iⁿ: dividir n entre 4 y usar el resto r → iⁿ = iʳ.',
  },
]

/* ================================================================== */
/*  Teoría – Conjugado y Módulo                                        */
/* ================================================================== */

const theory_geo: { t: string; body: string }[] = [
  {
    t: 'Plano complejo',
    body:
      'Cada número complejo z = a + bi se representa como un punto (a, b) en el plano:\n\n' +
      '• Eje horizontal (eje x) → parte real.\n' +
      '• Eje vertical (eje y) → parte imaginaria.\n\n' +
      'Este plano se llama plano complejo o diagrama de Argand-Gauss.',
  },
  {
    t: 'Conjugado de un complejo',
    body:
      'Dado z = a + bi, su conjugado es z̄ = a − bi.\n\n' +
      'Geométricamente, conjugar equivale a reflejar el punto respecto del eje real.\n\n' +
      'Propiedades importantes:\n' +
      '• z + z̄ = 2·Re(z)\n' +
      '• z − z̄ = 2i·Im(z)\n' +
      '• z · z̄ = a² + b² = |z|²\n' +
      '• El conjugado del conjugado es z: (z̄)̄ = z\n\n' +
      '• Si z̄ = z, entonces z es real.\n' +
      '• Si z̄ = −z, entonces z es imaginario puro (o cero).',
  },
  {
    t: 'Opuesto de un complejo',
    body:
      'El opuesto de z = a + bi es −z = −a − bi.\n\n' +
      'Cumple que z + (−z) = 0 (neutro aditivo).\n\n' +
      'No confundir con el conjugado: el opuesto cambia el signo de ambas partes, mientras que el conjugado solo cambia el signo de la parte imaginaria.',
  },
  {
    t: 'Módulo de un complejo',
    body:
      'El módulo (o valor absoluto) de z = a + bi es:\n\n' +
      '|z| = √(a² + b²)\n\n' +
      'Representa la distancia desde el origen (0, 0) hasta el punto (a, b) en el plano complejo.\n\n' +
      'Propiedades:\n' +
      '• |z| ≥ 0 para todo z ∈ ℂ.\n' +
      '• |z| = 0 si y solo si z = 0.\n' +
      '• |z · w| = |z| · |w|.\n' +
      '• |z̄| = |z|.',
  },
]

/* ================================================================== */
/*  Teoría – Operaciones en ℂ                                          */
/* ================================================================== */

const theory_calc: { t: string; body: string }[] = [
  {
    t: 'Suma y resta de complejos',
    body:
      'Se opera componente a componente:\n\n' +
      '(a + bi) + (c + di) = (a + c) + (b + d)i\n' +
      '(a + bi) − (c + di) = (a − c) + (b − d)i\n\n' +
      'El neutro de la suma es (0, 0) = 0 + 0i.',
  },
  {
    t: 'Producto de complejos',
    body:
      'Se aplica la propiedad distributiva y se usa i² = −1:\n\n' +
      '(a + bi)(c + di) = ac + adi + bci + bdi²\n' +
      '= ac + adi + bci − bd\n' +
      '= (ac − bd) + (ad + bc)i\n\n' +
      'El neutro del producto es (1, 0) = 1 + 0i.',
  },
  {
    t: 'División de complejos',
    body:
      'Para dividir z entre w (con w ≠ 0), se multiplica numerador y denominador por el conjugado del denominador:\n\n' +
      'z/w = (z · w̄) / (w · w̄) = (z · w̄) / |w|²\n\n' +
      'Ejemplo: (2 + i)/(1 − i)\n' +
      '= (2 + i)(1 + i) / ((1 − i)(1 + i))\n' +
      '= (2 + 2i + i + i²) / (1 + 1)\n' +
      '= (2 + 3i − 1) / 2\n' +
      '= (1 + 3i) / 2 = 1/2 + 3i/2.',
  },
  {
    t: 'Potencias y ecuaciones en ℂ',
    body:
      'Para calcular potencias de complejos se puede:\n' +
      '• Usar el binomio y las potencias de i.\n' +
      '• Ejemplo: (1 + i)² = 1 + 2i + i² = 1 + 2i − 1 = 2i.\n\n' +
      'Ecuaciones en ℂ: se igualan las partes reales y las partes imaginarias por separado.\n' +
      'Si a + bi = c + di, entonces a = c y b = d.\n\n' +
      'La ecuación z² = −1 tiene dos soluciones: z = i y z = −i.',
  },
]

/* ================================================================== */
export const UNIT5: Unit = {
  id: 'u5',
  title: 'NUMEROS COMPLEJOS',
  color: '#cc4444',
  modules: [
    { id: 'intro', title: 'Forma Binómica', icon: 'a+bi', theory: theory_intro, pool: pool_intro },
    { id: 'geo', title: 'Conjugado y Módulo', icon: '|z|', theory: theory_geo, pool: pool_geo },
    { id: 'calc', title: 'Operaciones en ℂ', icon: 'ℂ', theory: theory_calc, pool: pool_calc },
  ],
}
