import type { Unit } from '@/types'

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
  color: '#7a6abf',
  modules: [
    { id: 'num', title: 'Conjuntos Numéricos', icon: 'ℝ', pool: pool_num },
    { id: 'int', title: 'Intervalos e Inecuaciones', icon: '[a,b]', pool: pool_int },
    { id: 'pot', title: 'Potencias y Valor Absoluto', icon: 'xⁿ', pool: pool_pot },
  ],
}
