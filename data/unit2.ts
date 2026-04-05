import type { Unit } from '@/types'

/* ───────────────────────────────────────────
   Módulo 1 — Conjuntos y Notación
   ─────────────────────────────────────────── */

const pool_conj: { q: string; a: string; w: string[] }[] = [
  {
    q: 'El conjunto A = {x ∈ ℤ / x² = 9} por extensión es:',
    a: '{−3, 3}',
    w: ['{3}', '{−3}', '{9, −9}'],
  },
  {
    q: 'Si A = {1, 2, 3}, el cardinal de A es:',
    a: '3',
    w: ['2', '4', '6'],
  },
  {
    q: '∅ ⊂ A es:',
    a: 'Verdadero para todo conjunto A',
    w: ['Falso para todo conjunto A', 'Solo verdadero si A = ∅', 'Indeterminado'],
  },
  {
    q: '{1} ∈ {1, 2, {1}} es:',
    a: 'Verdadero',
    w: ['Falso', 'Solo si {1} ⊂ {1, 2}', 'Indeterminado'],
  },
  {
    q: 'El conjunto de los números naturales se denota:',
    a: 'ℕ',
    w: ['ℤ', 'ℚ', 'ℝ'],
  },
  {
    q: '¿Cuál es la notación por comprensión de {2, 4, 6, 8}?',
    a: '{x ∈ ℕ / x es par ∧ 1 < x ≤ 8}',
    w: ['{x ∈ ℕ / x < 8}', '{x ∈ ℤ / x es impar ∧ x ≤ 8}', '{x ∈ ℕ / x ≤ 8}'],
  },
  {
    q: 'Si A = {a, b, c}, ¿cuántos subconjuntos tiene A?',
    a: '8',
    w: ['3', '6', '9'],
  },
  {
    q: 'El conjunto potencia de A se denota:',
    a: 'P(A)',
    w: ['A²', '|A|', 'A*'],
  },
  {
    q: 'Si |A| = 4, ¿cuántos elementos tiene P(A)?',
    a: '16',
    w: ['4', '8', '12'],
  },
  {
    q: '¿Cuál de los siguientes es un conjunto vacío?',
    a: '{x ∈ ℕ / x² = −1}',
    w: ['{0}', '{x ∈ ℤ / x < 0}', '{∅}'],
  },
  {
    q: '3 ∈ {1, 2, 3, 4} es:',
    a: 'Verdadero',
    w: ['Falso', 'Solo si 3 ⊂ {1, 2, 3, 4}', 'Indeterminado'],
  },
  {
    q: '{1, 2} ⊂ {1, 2, 3} es:',
    a: 'Verdadero',
    w: ['Falso', 'Solo si son iguales', 'Indeterminado'],
  },
  {
    q: '¿Qué símbolo indica que un elemento pertenece a un conjunto?',
    a: '∈',
    w: ['⊂', '⊃', '≡'],
  },
  {
    q: '¿Qué símbolo indica que un conjunto es subconjunto de otro?',
    a: '⊂',
    w: ['∈', '∪', '∩'],
  },
  {
    q: 'El conjunto ℤ incluye:',
    a: 'Números enteros positivos, negativos y cero',
    w: ['Solo números positivos', 'Solo números naturales', 'Números racionales'],
  },
  {
    q: '¿Cuál de los siguientes pertenece a ℚ pero no a ℤ?',
    a: '3/4',
    w: ['5', '−2', '0'],
  },
  {
    q: 'π pertenece al conjunto:',
    a: 'ℝ − ℚ (irracionales)',
    w: ['ℚ', 'ℤ', 'ℕ'],
  },
  {
    q: '√2 es un número:',
    a: 'Irracional',
    w: ['Racional', 'Entero', 'Natural'],
  },
  {
    q: 'Si A = B, entonces:',
    a: 'A ⊂ B y B ⊂ A',
    w: ['A ∩ B = ∅', '|A| ≠ |B|', 'A ∪ B = ∅'],
  },
  {
    q: '|∅| es igual a:',
    a: '0',
    w: ['1', '∅', 'Indefinido'],
  },
  {
    q: '¿Cuántos elementos tiene el conjunto {a, a, b, b, c}?',
    a: '3',
    w: ['5', '4', '2'],
  },
  {
    q: 'El conjunto {x ∈ ℕ / 2 ≤ x ≤ 5} por extensión es:',
    a: '{2, 3, 4, 5}',
    w: ['{1, 2, 3, 4, 5}', '{2, 3, 4}', '{3, 4, 5}'],
  },
  {
    q: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ es:',
    a: 'Verdadero',
    w: ['Falso', 'Solo válido si incluimos el 0', 'Solo válido para conjuntos finitos'],
  },
  {
    q: '¿Cuál es el conjunto potencia de {a, b}?',
    a: '{∅, {a}, {b}, {a, b}}',
    w: ['{{a}, {b}}', '{a, b, ∅}', '{{a, b}}'],
  },
  {
    q: '{∅} es igual a ∅:',
    a: 'Falso, {∅} tiene un elemento',
    w: ['Verdadero', 'Depende del contexto', 'Solo si ∅ ∈ ∅'],
  },
  {
    q: '¿Qué relación existe entre ℕ y ℤ?',
    a: 'ℕ ⊂ ℤ',
    w: ['ℤ ⊂ ℕ', 'ℕ = ℤ', 'Son disjuntos'],
  },
  {
    q: 'Si A = {1, {2, 3}}, ¿cuántos elementos tiene A?',
    a: '2',
    w: ['3', '1', '4'],
  },
  {
    q: 'La notación A = {x / P(x)} se llama:',
    a: 'Notación por comprensión',
    w: ['Notación por extensión', 'Notación cardinal', 'Notación universal'],
  },
]

/* ───────────────────────────────────────────
   Módulo 2 — Operaciones entre Conjuntos
   ─────────────────────────────────────────── */

const pool_ops: { q: string; a: string; w: string[] }[] = [
  {
    q: 'A ∪ B contiene los elementos que están en:',
    a: 'A, en B, o en ambos',
    w: ['Solo en A', 'Solo en B', 'Solo en ambos'],
  },
  {
    q: 'A ∩ B = ∅ significa que:',
    a: 'A y B son disjuntos',
    w: ['A = B', 'A ⊂ B', 'A y B son iguales'],
  },
  {
    q: 'A − B contiene los elementos que:',
    a: 'Están en A pero no en B',
    w: ['Están en B pero no en A', 'Están en ambos', 'No están en ninguno'],
  },
  {
    q: 'Si U = {1,2,3,4,5} y A = {1,3,5}, entonces Ā =',
    a: '{2, 4}',
    w: ['{1, 3, 5}', '{1, 2, 3, 4, 5}', '∅'],
  },
  {
    q: 'A △ B es igual a:',
    a: '(A − B) ∪ (B − A)',
    w: ['A ∩ B', 'A ∪ B', '(A ∪ B) − (A − B)'],
  },
  {
    q: 'Si A = {1,2,3} y B = {3,4,5}, entonces A ∪ B =',
    a: '{1, 2, 3, 4, 5}',
    w: ['{3}', '{1, 2, 4, 5}', '{1, 2, 3}'],
  },
  {
    q: 'Si A = {1,2,3} y B = {3,4,5}, entonces A ∩ B =',
    a: '{3}',
    w: ['{1, 2, 3, 4, 5}', '{1, 2}', '∅'],
  },
  {
    q: 'Si A = {1,2,3} y B = {3,4,5}, entonces A − B =',
    a: '{1, 2}',
    w: ['{4, 5}', '{3}', '{1, 2, 3, 4, 5}'],
  },
  {
    q: 'Si A = {1,2,3} y B = {3,4,5}, entonces B − A =',
    a: '{4, 5}',
    w: ['{1, 2}', '{3}', '∅'],
  },
  {
    q: 'Si A = {1,2,3} y B = {3,4,5}, entonces A △ B =',
    a: '{1, 2, 4, 5}',
    w: ['{3}', '{1, 2, 3, 4, 5}', '∅'],
  },
  {
    q: 'A ∪ ∅ es igual a:',
    a: 'A',
    w: ['∅', 'U', '{A}'],
  },
  {
    q: 'A ∩ ∅ es igual a:',
    a: '∅',
    w: ['A', 'U', '{A}'],
  },
  {
    q: 'A ∪ A es igual a:',
    a: 'A',
    w: ['2A', '∅', 'A²'],
  },
  {
    q: 'A ∩ A es igual a:',
    a: 'A',
    w: ['∅', '2A', 'P(A)'],
  },
  {
    q: 'A ∪ U es igual a:',
    a: 'U',
    w: ['A', '∅', 'Ā'],
  },
  {
    q: 'A ∩ U es igual a:',
    a: 'A',
    w: ['U', '∅', 'Ā'],
  },
  {
    q: 'A ∪ Ā es igual a:',
    a: 'U',
    w: ['∅', 'A', 'Ā'],
  },
  {
    q: 'A ∩ Ā es igual a:',
    a: '∅',
    w: ['U', 'A', 'Ā'],
  },
  {
    q: 'La operación unión es conmutativa, es decir:',
    a: 'A ∪ B = B ∪ A',
    w: ['A ∪ B = A ∩ B', 'A ∪ B ≠ B ∪ A', 'A ∪ B = B − A'],
  },
  {
    q: 'La operación intersección es asociativa, es decir:',
    a: '(A ∩ B) ∩ C = A ∩ (B ∩ C)',
    w: ['A ∩ B = B ∩ A', '(A ∩ B) ∪ C = A ∪ (B ∩ C)', 'A ∩ (B ∪ C) = (A ∩ B) ∪ C'],
  },
  {
    q: 'A ∩ (B ∪ C) es igual a (propiedad distributiva):',
    a: '(A ∩ B) ∪ (A ∩ C)',
    w: ['(A ∪ B) ∩ (A ∪ C)', 'A ∪ (B ∩ C)', 'A ∩ B ∩ C'],
  },
  {
    q: 'A ∪ (B ∩ C) es igual a (propiedad distributiva):',
    a: '(A ∪ B) ∩ (A ∪ C)',
    w: ['(A ∩ B) ∪ (A ∩ C)', 'A ∩ (B ∪ C)', 'A ∪ B ∪ C'],
  },
  {
    q: 'Si A ⊂ B, entonces A ∩ B =',
    a: 'A',
    w: ['B', '∅', 'A ∪ B'],
  },
  {
    q: 'Si A ⊂ B, entonces A ∪ B =',
    a: 'B',
    w: ['A', '∅', 'A − B'],
  },
  {
    q: 'Si U = {1,2,3,4,5,6}, A = {1,2,3}, B = {2,3,4}, entonces (A ∪ B)̄ =',
    a: '{5, 6}',
    w: ['{1, 4}', '{2, 3}', '{1, 2, 3, 4}'],
  },
  {
    q: 'La diferencia simétrica A △ B también se puede escribir como:',
    a: '(A ∪ B) − (A ∩ B)',
    w: ['A ∩ B', '(A − B) ∩ (B − A)', 'A ∪ B'],
  },
  {
    q: 'Si A − B = A, entonces:',
    a: 'A ∩ B = ∅',
    w: ['A = B', 'B ⊂ A', 'A ⊂ B'],
  },
  {
    q: 'El complemento de Ā es:',
    a: 'A',
    w: ['∅', 'U', 'Ā'],
  },
  {
    q: 'Si A = {1,2} y B = {1,2}, entonces A △ B =',
    a: '∅',
    w: ['{1, 2}', '{1}', '{2}'],
  },
]

/* ───────────────────────────────────────────
   Módulo 3 — Cardinal y Venn
   ─────────────────────────────────────────── */

const pool_venn: { q: string; a: string; w: string[] }[] = [
  {
    q: 'Si |A| = 10, |B| = 8, |A ∩ B| = 3, entonces |A ∪ B| =',
    a: '15',
    w: ['18', '21', '13'],
  },
  {
    q: 'En un diagrama de Venn, Ā ∩ B̄ representa:',
    a: 'Lo que está fuera de A y de B',
    w: ['Lo que está en A o en B', 'Solo lo que está en A', 'Lo que está en A y en B'],
  },
  {
    q: 'Ā ∩ B̄ = (A ∪ B)̄ es la ley de:',
    a: 'De Morgan',
    w: ['Distributiva', 'Asociativa', 'Conmutativa'],
  },
  {
    q: 'Ā ∪ B̄ = (A ∩ B)̄ es la ley de:',
    a: 'De Morgan',
    w: ['Distributiva', 'Idempotencia', 'Absorción'],
  },
  {
    q: 'La fórmula de inclusión-exclusión para dos conjuntos es:',
    a: '|A ∪ B| = |A| + |B| − |A ∩ B|',
    w: ['|A ∪ B| = |A| + |B|', '|A ∪ B| = |A| × |B|', '|A ∪ B| = |A| + |B| + |A ∩ B|'],
  },
  {
    q: 'Si |A| = 20, |B| = 15, |A ∪ B| = 30, entonces |A ∩ B| =',
    a: '5',
    w: ['10', '35', '15'],
  },
  {
    q: 'En una encuesta, 40 personas hablan inglés, 30 hablan francés y 10 hablan ambos. ¿Cuántas hablan al menos un idioma?',
    a: '60',
    w: ['70', '80', '40'],
  },
  {
    q: 'En un curso de 50 alumnos, 30 aprueban Matemáticas, 25 aprueban Física y 10 aprueban ambas. ¿Cuántos no aprueban ninguna?',
    a: '5',
    w: ['10', '15', '0'],
  },
  {
    q: 'Si |U| = 100, |A| = 60, entonces |Ā| =',
    a: '40',
    w: ['60', '100', '160'],
  },
  {
    q: 'En un diagrama de Venn de dos conjuntos, ¿cuántas regiones se forman?',
    a: '4',
    w: ['2', '3', '5'],
  },
  {
    q: 'En un diagrama de Venn de tres conjuntos, ¿cuántas regiones se forman?',
    a: '8',
    w: ['6', '7', '9'],
  },
  {
    q: 'Si |A| = 12, |B| = 10, |C| = 8, |A ∩ B| = 4, |A ∩ C| = 3, |B ∩ C| = 2, |A ∩ B ∩ C| = 1, entonces |A ∪ B ∪ C| =',
    a: '22',
    w: ['30', '20', '24'],
  },
  {
    q: 'La fórmula de inclusión-exclusión para tres conjuntos incluye sumar |A ∩ B ∩ C| porque:',
    a: 'Al restar las intersecciones de pares se restó de más',
    w: ['Es un error de la fórmula', 'Solo se usa si los tres son disjuntos', 'Siempre se suman todas las intersecciones'],
  },
  {
    q: 'De 80 estudiantes, 50 practican fútbol, 35 practican básquet y 20 practican ambos. ¿Cuántos practican solo fútbol?',
    a: '30',
    w: ['50', '15', '45'],
  },
  {
    q: 'De 80 estudiantes, 50 practican fútbol, 35 practican básquet y 20 practican ambos. ¿Cuántos no practican ninguno?',
    a: '15',
    w: ['0', '10', '25'],
  },
  {
    q: 'Si en un diagrama de Venn la zona exclusiva de A tiene 7 elementos y A ∩ B tiene 3, entonces |A| =',
    a: '10',
    w: ['7', '3', '4'],
  },
  {
    q: 'La región sombreada entre dos círculos (sin las partes exclusivas) en un diagrama de Venn representa:',
    a: 'A ∩ B',
    w: ['A ∪ B', 'A − B', 'A △ B'],
  },
  {
    q: 'Si |A ∪ B| = |A| + |B|, entonces:',
    a: 'A y B son disjuntos',
    w: ['A = B', 'A ⊂ B', 'B ⊂ A'],
  },
  {
    q: 'Si |A| = 15, |B| = 10 y A ∩ B = B, entonces |A ∪ B| =',
    a: '15',
    w: ['25', '10', '5'],
  },
  {
    q: 'En una clase de 60 alumnos, 45 les gusta matemáticas, 30 les gusta ciencias y a todos les gusta al menos una. ¿Cuántos gustan de ambas?',
    a: '15',
    w: ['0', '30', '45'],
  },
  {
    q: 'Si |A| = |B| = 10 y |A ∩ B| = 10, entonces:',
    a: 'A = B',
    w: ['A y B son disjuntos', '|A ∪ B| = 20', 'A ∩ B = ∅'],
  },
  {
    q: 'Por De Morgan, el complemento de A ∪ B es:',
    a: 'Ā ∩ B̄',
    w: ['Ā ∪ B̄', 'A ∩ B', 'A ∪ B'],
  },
  {
    q: 'Por De Morgan, el complemento de A ∩ B es:',
    a: 'Ā ∪ B̄',
    w: ['Ā ∩ B̄', 'A ∪ B', 'A − B'],
  },
  {
    q: 'Si |U| = 50, |A ∪ B| = 40, entonces |(A ∪ B)̄| =',
    a: '10',
    w: ['40', '50', '90'],
  },
  {
    q: 'De 100 personas encuestadas, 60 leen periódico A, 45 leen periódico B y 25 leen ambos. ¿Cuántas no leen ninguno?',
    a: '20',
    w: ['30', '5', '75'],
  },
  {
    q: 'En un diagrama de Venn, la zona que pertenece a A pero no a B se representa como:',
    a: 'A − B',
    w: ['A ∩ B', 'B − A', 'A △ B'],
  },
  {
    q: 'Si |A| = 25, |A − B| = 18, entonces |A ∩ B| =',
    a: '7',
    w: ['18', '25', '43'],
  },
  {
    q: 'De 200 personas, 120 hablan español, 80 hablan portugués y 50 hablan ambos. ¿Cuántas hablan solo portugués?',
    a: '30',
    w: ['80', '50', '70'],
  },
]

/* ───────────────────────────────────────────
   Teoría — Conjuntos y Notación
   ─────────────────────────────────────────── */

const theory_conj: { t: string; body: string }[] = [
  {
    t: '¿Qué es un conjunto?',
    body: 'Un conjunto es una colección bien definida de objetos, llamados elementos.\nPor "bien definida" se entiende que, dado cualquier objeto, se puede decidir sin ambigüedad si pertenece o no al conjunto.\n\nEjemplos:\n• El conjunto de los días de la semana.\n• El conjunto de los números naturales pares menores que 10: {2, 4, 6, 8}.',
  },
  {
    t: 'Notación por extensión',
    body: 'Se listan todos los elementos entre llaves, separados por comas.\n\nEjemplo:\nA = {1, 2, 3, 4}\nB = {a, e, i, o, u}\n\nNota: el orden no importa y los elementos no se repiten. {1, 2, 3} = {3, 1, 2}.',
  },
  {
    t: 'Notación por comprensión',
    body: 'Se describe una propiedad que comparten todos los elementos del conjunto.\n\nForma general: A = {x ∈ Referencial / P(x)}\n\nEjemplos:\n• A = {x ∈ ℤ / x² < 10} → por extensión: {−3, −2, −1, 0, 1, 2, 3}\n• B = {x ∈ ℕ / x es par ∧ x ≤ 8} → por extensión: {2, 4, 6, 8}',
  },
  {
    t: 'Cardinal de un conjunto',
    body: 'El cardinal de un conjunto A, denotado |A| o #A, es la cantidad de elementos distintos que contiene.\n\nEjemplos:\n• Si A = {1, 2, 3} → |A| = 3\n• Si B = {a, b} → |B| = 2\n• |∅| = 0',
  },
  {
    t: 'Conjunto vacío',
    body: 'El conjunto vacío, denotado ∅ o { }, es el conjunto que no tiene ningún elemento.\n\nPropiedades importantes:\n• |∅| = 0\n• ∅ ⊂ A para todo conjunto A (el vacío es subconjunto de cualquier conjunto).\n• {∅} ≠ ∅ — el conjunto {∅} tiene un elemento (el propio conjunto vacío).\n\nEjemplo: {x ∈ ℕ / x² = −1} = ∅, porque ningún natural tiene cuadrado negativo.',
  },
  {
    t: 'Pertenencia (∈) vs Inclusión (⊂)',
    body: 'Son relaciones diferentes:\n\n• ∈ (pertenencia): relaciona un elemento con un conjunto.\n  Ejemplo: 3 ∈ {1, 2, 3}\n\n• ⊂ (inclusión): relaciona un conjunto con otro conjunto.\n  Ejemplo: {1, 2} ⊂ {1, 2, 3}\n\nError común: escribir {1} ∈ {1, 2, 3}. Lo correcto es {1} ⊂ {1, 2, 3} o bien 1 ∈ {1, 2, 3}.\n\nExcepción: {1} ∈ {1, 2, {1}} sí es verdadero, porque {1} es un elemento de ese conjunto.',
  },
  {
    t: 'Conjunto universal U',
    body: 'El conjunto universal (U) es el conjunto que contiene a todos los elementos del contexto o problema dado.\n\nTodo conjunto A considerado en un problema es subconjunto de U: A ⊂ U.\n\nEl universal depende del contexto:\n• Si hablamos de números naturales menores que 20, U = {1, 2, ..., 19}.\n• Si hablamos de personas de un país, U = todos los habitantes de ese país.',
  },
  {
    t: 'Conjuntos numéricos',
    body: 'Los principales conjuntos numéricos son:\n\n• ℕ (Naturales): {1, 2, 3, 4, ...} (algunos autores incluyen el 0)\n• ℤ (Enteros): {..., −2, −1, 0, 1, 2, ...}\n• ℚ (Racionales): números que se expresan como fracción p/q con q ≠ 0. Ej: 1/2, −3/4, 5\n• I (Irracionales): números que NO se pueden expresar como fracción. Ej: √2, π, e\n• ℝ (Reales): todos los anteriores juntos. ℝ = ℚ ∪ I\n\nRelación de inclusión:\nℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ\n\nLos irracionales y los racionales son disjuntos: ℚ ∩ I = ∅.',
  },
]

/* ───────────────────────────────────────────
   Teoría — Operaciones entre Conjuntos
   ─────────────────────────────────────────── */

const theory_ops: { t: string; body: string }[] = [
  {
    t: 'Unión (A ∪ B)',
    body: 'La unión de A y B es el conjunto de elementos que están en A, en B, o en ambos.\n\nA ∪ B = {x / x ∈ A ∨ x ∈ B}\n\nEjemplo:\nSi A = {1, 2, 3} y B = {3, 4, 5}\nA ∪ B = {1, 2, 3, 4, 5}\n\nNota: los elementos comunes se escriben una sola vez.',
  },
  {
    t: 'Intersección (A ∩ B)',
    body: 'La intersección de A y B es el conjunto de elementos comunes a ambos conjuntos.\n\nA ∩ B = {x / x ∈ A ∧ x ∈ B}\n\nEjemplo:\nSi A = {1, 2, 3} y B = {3, 4, 5}\nA ∩ B = {3}\n\nSi A ∩ B = ∅, los conjuntos se llaman disjuntos.',
  },
  {
    t: 'Diferencia (A − B)',
    body: 'La diferencia A − B (o A \\ B) es el conjunto de elementos que están en A pero NO en B.\n\nA − B = {x / x ∈ A ∧ x ∉ B}\n\nEjemplo:\nSi A = {1, 2, 3} y B = {3, 4, 5}\nA − B = {1, 2}\nB − A = {4, 5}\n\nImportante: A − B ≠ B − A en general (no es conmutativa).',
  },
  {
    t: 'Complemento (Ā)',
    body: 'El complemento de A (escrito Ā, Aᶜ o A\') es el conjunto de elementos del universal U que NO están en A.\n\nĀ = U − A = {x ∈ U / x ∉ A}\n\nEjemplo:\nSi U = {1, 2, 3, 4, 5} y A = {1, 3, 5}\nĀ = {2, 4}\n\nPropiedades:\n• A ∪ Ā = U\n• A ∩ Ā = ∅\n• El complemento del complemento es el conjunto original: (Ā)̄ = A',
  },
  {
    t: 'Diferencia simétrica (A △ B)',
    body: 'La diferencia simétrica contiene los elementos que están en A o en B, pero NO en ambos.\n\nA △ B = (A − B) ∪ (B − A)\nEquivalentemente: A △ B = (A ∪ B) − (A ∩ B)\n\nEjemplo:\nSi A = {1, 2, 3} y B = {3, 4, 5}\nA △ B = {1, 2} ∪ {4, 5} = {1, 2, 4, 5}\n\nSi A = B, entonces A △ B = ∅.',
  },
  {
    t: 'Propiedades de las operaciones',
    body: 'Las operaciones de conjuntos cumplen varias propiedades:\n\nConmutativa:\n• A ∪ B = B ∪ A\n• A ∩ B = B ∩ A\n\nAsociativa:\n• (A ∪ B) ∪ C = A ∪ (B ∪ C)\n• (A ∩ B) ∩ C = A ∩ (B ∩ C)\n\nDistributiva:\n• A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)\n• A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)\n\nIdempotencia:\n• A ∪ A = A\n• A ∩ A = A\n\nElemento neutro:\n• A ∪ ∅ = A\n• A ∩ U = A',
  },
  {
    t: 'Leyes de De Morgan',
    body: 'Las leyes de De Morgan relacionan complemento con unión e intersección:\n\n1.ª ley: (A ∪ B)̄ = Ā ∩ B̄\nEl complemento de la unión es la intersección de los complementos.\n\n2.ª ley: (A ∩ B)̄ = Ā ∪ B̄\nEl complemento de la intersección es la unión de los complementos.\n\nEjemplo:\nSi U = {1,2,3,4,5,6}, A = {1,2,3}, B = {2,3,4}\nA ∪ B = {1,2,3,4} → (A ∪ B)̄ = {5,6}\nĀ = {4,5,6}, B̄ = {1,5,6} → Ā ∩ B̄ = {5,6} ✓',
  },
]

/* ───────────────────────────────────────────
   Teoría — Cardinal y Venn
   ─────────────────────────────────────────── */

const theory_venn: { t: string; body: string }[] = [
  {
    t: 'Diagramas de Venn',
    body: 'Los diagramas de Venn son representaciones gráficas de conjuntos mediante figuras cerradas (generalmente círculos) dentro de un rectángulo que representa el conjunto universal U.\n\nCada región del diagrama corresponde a una operación entre conjuntos:\n• La zona donde se superponen los círculos → intersección.\n• La zona de un círculo sin superposición → parte exclusiva de ese conjunto.\n• La zona fuera de todos los círculos → complemento de la unión.\n\nPara 2 conjuntos se forman 4 regiones.\nPara 3 conjuntos se forman 8 regiones.',
  },
  {
    t: 'Inclusión-exclusión para 2 conjuntos',
    body: 'La fórmula de inclusión-exclusión permite calcular el cardinal de la unión:\n\n|A ∪ B| = |A| + |B| − |A ∩ B|\n\nSe resta |A ∩ B| porque al sumar |A| + |B| los elementos comunes se cuentan dos veces.\n\nEjemplo:\n|A| = 10, |B| = 8, |A ∩ B| = 3\n|A ∪ B| = 10 + 8 − 3 = 15\n\nDe aquí también se puede despejar cualquier incógnita:\n|A ∩ B| = |A| + |B| − |A ∪ B|',
  },
  {
    t: 'Inclusión-exclusión para 3 conjuntos',
    body: 'Para tres conjuntos A, B y C la fórmula se extiende:\n\n|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|\n\nSe suman los individuales, se restan las intersecciones de pares (porque se contaron doble) y se suma la intersección triple (porque se restó de más).\n\nEjemplo:\n|A| = 12, |B| = 10, |C| = 8\n|A ∩ B| = 4, |A ∩ C| = 3, |B ∩ C| = 2, |A ∩ B ∩ C| = 1\n|A ∪ B ∪ C| = 12 + 10 + 8 − 4 − 3 − 2 + 1 = 22',
  },
  {
    t: 'Problemas de encuesta',
    body: 'Los problemas de encuesta piden distribuir personas en regiones del diagrama de Venn.\n\nEstrategia general:\n1. Empezar siempre por la intersección más interna (centro del diagrama).\n2. Completar las intersecciones de pares restando lo que ya se colocó.\n3. Completar las partes exclusivas de cada conjunto.\n4. Calcular la zona exterior: |U| − |A ∪ B ∪ C|.\n\nEjemplo (2 conjuntos):\nDe 80 estudiantes, 50 practican fútbol, 35 básquet y 20 ambos.\n• Solo fútbol: 50 − 20 = 30\n• Solo básquet: 35 − 20 = 15\n• Ninguno: 80 − (30 + 20 + 15) = 15',
  },
  {
    t: 'Conjuntos disjuntos',
    body: 'Dos conjuntos A y B son disjuntos cuando no tienen elementos en común:\n\nA ∩ B = ∅\n\nEn este caso la fórmula de inclusión-exclusión se simplifica:\n|A ∪ B| = |A| + |B|\n\nEn un diagrama de Venn, los círculos de conjuntos disjuntos no se superponen.\n\nEjemplo:\nA = {1, 2, 3}, B = {4, 5, 6} → A ∩ B = ∅\n|A ∪ B| = 3 + 3 = 6',
  },
]

/* ───────────────────────────────────────────
   Exportación de la unidad
   ─────────────────────────────────────────── */

export const UNIT2: Unit = {
  id: 'u2',
  title: 'TEORIA DE CONJUNTOS',
  color: '#d05a5a',
  modules: [
    { id: 'conj', title: 'Conjuntos y Notación', icon: '{ }', pool: pool_conj, theory: theory_conj },
    { id: 'ops', title: 'Operaciones entre Conjuntos', icon: '∪', pool: pool_ops, theory: theory_ops },
    { id: 'venn', title: 'Cardinal y Venn', icon: '◎', pool: pool_venn, theory: theory_venn },
  ],
}
