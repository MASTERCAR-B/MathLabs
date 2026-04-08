import type { Unit, ProofExercise } from '@/types'

/* ================================================================== */
/*  MÓDULO 1 — MÉTODO DIRECTO                                         */
/* ================================================================== */

const proofs_dir: ProofExercise[] = [
  {
    id: '1a',
    title: 'Ejercicio 1a',
    statement: 'Demostrar que la suma de dos números pares es par.',
    steps: [
      { label: 'Hipótesis', type: 'hypothesis', content: 'Sean a y b dos números pares.' },
      { label: 'Definición de par', type: 'definition', content: 'Por definición, existen k, m ∈ ℤ tales que a = 2k y b = 2m.' },
      { label: 'Desarrollo', type: 'development', content: 'Sumamos:\na + b = 2k + 2m = 2(k + m)' },
      { label: 'Conclusión', type: 'conclusion', content: 'Como k + m ∈ ℤ, entonces a + b = 2(k + m) tiene la forma 2·(entero), por lo tanto a + b es par. ∎' },
    ],
  },
  {
    id: '1b',
    title: 'Ejercicio 1b',
    statement: 'Demostrar que el producto de dos números impares es impar.',
    steps: [
      { label: 'Hipótesis', type: 'hypothesis', content: 'Sean a y b dos números impares.' },
      { label: 'Definición de impar', type: 'definition', content: 'Por definición, existen k, m ∈ ℤ tales que a = 2k + 1 y b = 2m + 1.' },
      { label: 'Desarrollo', type: 'development', content: 'Multiplicamos:\na · b = (2k + 1)(2m + 1)\n     = 4km + 2k + 2m + 1\n     = 2(2km + k + m) + 1' },
      { label: 'Conclusión', type: 'conclusion', content: 'Como 2km + k + m ∈ ℤ, el resultado tiene la forma 2·(entero) + 1, que es impar. ∎' },
    ],
  },
  {
    id: '1c',
    title: 'Ejercicio 1c',
    statement: 'Si un número es múltiplo de 3, su cuadrado también lo es.',
    steps: [
      { label: 'Hipótesis', type: 'hypothesis', content: 'Sea n un número múltiplo de 3.' },
      { label: 'Definición de múltiplo', type: 'definition', content: 'Por definición, existe k ∈ ℤ tal que n = 3k.' },
      { label: 'Desarrollo', type: 'development', content: 'Calculamos el cuadrado:\nn² = (3k)² = 9k² = 3(3k²)' },
      { label: 'Conclusión', type: 'conclusion', content: 'Como 3k² ∈ ℤ, entonces n² = 3(3k²) es múltiplo de 3. ∎\n\n(Nota: de hecho n² es múltiplo de 9, lo cual implica que también es múltiplo de 3.)' },
    ],
  },
  {
    id: '1d',
    title: 'Ejercicio 1d',
    statement: 'El producto entre un número par y uno impar es par.',
    steps: [
      { label: 'Hipótesis', type: 'hypothesis', content: 'Sea a un número par y b un número impar.' },
      { label: 'Definición', type: 'definition', content: 'Existen k, m ∈ ℤ tales que a = 2k y b = 2m + 1.' },
      { label: 'Desarrollo', type: 'development', content: 'Multiplicamos:\na · b = 2k · (2m + 1) = 2 · [k(2m + 1)]' },
      { label: 'Conclusión', type: 'conclusion', content: 'Como k(2m + 1) ∈ ℤ, el producto tiene la forma 2·(entero), por lo tanto es par. ∎\n\n(Propiedad clave: basta que uno de los factores sea par para que el producto sea par.)' },
    ],
  },
]

const theory_dir = [
  {
    t: 'Método Directo — Definición',
    body:
      'Se asume la hipótesis verdadera y se llega a la tesis mediante pasos lógicos.\n\n' +
      'Esquema: H ⇒ P₁ ⇒ P₂ ⇒ … ⇒ T\n\n' +
      'Es el método más intuitivo: partimos de lo que sabemos (hipótesis) y, usando definiciones, propiedades y operaciones válidas, deducimos paso a paso lo que queremos probar (tesis).',
  },
  {
    t: 'Definiciones clave',
    body:
      '• Número par: n = 2k para algún k ∈ ℤ.\n' +
      '• Número impar: n = 2k + 1 para algún k ∈ ℤ.\n' +
      '• Múltiplo de m: n = m·q para algún q ∈ ℤ.\n\n' +
      'La clave del método directo es traducir la hipótesis usando estas definiciones y luego operar algebraicamente hasta obtener la forma deseada.',
  },
]

const pool_dir = [
  { q: 'En una demostración directa de H ⇒ T, ¿qué se asume?', a: 'H es verdadera', w: ['T es verdadera', '¬H es verdadera', '¬T es verdadera'] },
  { q: 'La suma de dos pares 2k y 2m es:', a: '2(k + m), que es par', w: ['2k + m, que es impar', 'km, que es par', '(k + m), que no se puede determinar'] },
  { q: 'El producto (2k+1)(2m+1) se expande a:', a: '4km + 2k + 2m + 1', w: ['4km + 1', '2km + 2k + 2m + 1', '4km + 2k + 2m'] },
  { q: 'El producto de un par y un impar es:', a: 'Par', w: ['Impar', 'Depende del valor', 'Primo'] },
  { q: 'Si n = 3k, entonces n² =', a: '9k² = 3(3k²), múltiplo de 3', w: ['3k², múltiplo de 3', '6k², múltiplo de 6', '3k, múltiplo de 3'] },
  { q: 'La suma de dos impares es:', a: 'Par', w: ['Impar', 'Primo', 'Indeterminada'] },
  { q: '¿Cuál es la forma general de un impar?', a: '2k + 1, con k ∈ ℤ', w: ['2k, con k ∈ ℤ', 'k + 1, con k ∈ ℤ', '2k − 1, solo con k > 0'] },
  { q: 'Para demostrar "suma de dos pares es par", el primer paso es:', a: 'Escribir a = 2k y b = 2m', w: ['Dar un ejemplo numérico', 'Suponer que la suma es impar', 'Negar la hipótesis'] },
  { q: 'El método directo es preferible cuando:', a: 'Se puede deducir T directamente desde H', w: ['T es difícil de negar', 'No existe contrarrecíproca', 'Solo hay un caso'] },
  { q: 'En una demostración, H ⇒ T significa:', a: 'Si la hipótesis es V, la tesis es V', w: ['Si la tesis es V, la hipótesis es V', 'H y T son siempre falsas', 'H y T son independientes'] },
  { q: 'El cuadrado de un número par tiene la forma:', a: '4k² para algún entero k', w: ['2k + 1', '3k', '2k'] },
  { q: 'Si n es impar, n² es:', a: 'Impar', w: ['Par', 'Primo', 'Múltiplo de 4'] },
  { q: 'La suma de un par y un impar es:', a: 'Impar', w: ['Par', 'Primo', 'Depende de los valores'] },
  { q: 'Si a es par, se escribe como:', a: 'a = 2k para algún k ∈ ℤ', w: ['a = 2k + 1', 'a = k²', 'a = k/2'] },
  { q: '¿Qué estructura tiene el esquema del método directo?', a: 'H ⇒ P₁ ⇒ P₂ ⇒ … ⇒ T', w: ['¬T ⇒ ¬H', 'H ∧ ¬T ⇒ contradicción', 'P(n) ⇒ P(n+1)'] },
  { q: 'El producto de dos racionales es:', a: 'Racional', w: ['Irracional', 'Entero', 'Puede ser irracional'] },
]

/* ================================================================== */
/*  MÓDULO 2 — MÉTODO POR CASOS                                       */
/* ================================================================== */

const proofs_cas: ProofExercise[] = [
  {
    id: '1e',
    title: 'Ejercicio 1e',
    statement: 'Para todo x entero, x² + x + 1 es impar.',
    steps: [
      { label: 'Planteo por casos', type: 'hypothesis', content: 'Todo entero x es par o impar. Analizamos ambos casos.' },
      { label: 'Caso 1: x es par', type: 'definition', content: 'Si x = 2k, entonces:\nx² + x + 1 = (2k)² + 2k + 1 = 4k² + 2k + 1' },
      { label: 'Caso 1: Desarrollo', type: 'development', content: '4k² + 2k + 1 = 2(2k² + k) + 1\n\nTiene la forma 2·(entero) + 1 → es impar. ✓' },
      { label: 'Caso 2: x es impar', type: 'definition', content: 'Si x = 2k + 1, entonces:\nx² + x + 1 = (2k+1)² + (2k+1) + 1\n            = 4k² + 4k + 1 + 2k + 1 + 1\n            = 4k² + 6k + 3' },
      { label: 'Caso 2: Desarrollo', type: 'development', content: '4k² + 6k + 3 = 2(2k² + 3k + 1) + 1\n\nTiene la forma 2·(entero) + 1 → es impar. ✓' },
      { label: 'Conclusión', type: 'conclusion', content: 'En ambos casos (x par y x impar), x² + x + 1 resulta impar.\nComo todo entero es par o impar, queda demostrado para todo x ∈ ℤ. ∎' },
    ],
  },
  {
    id: '5a',
    title: 'Ejercicio 5a',
    statement: 'Para todo n natural, n³ + n es par.',
    steps: [
      { label: 'Planteo por casos', type: 'hypothesis', content: 'Todo natural n es par o impar. Analizamos ambos casos.' },
      { label: 'Caso 1: n es par', type: 'definition', content: 'Si n = 2k, entonces:\nn³ + n = (2k)³ + 2k = 8k³ + 2k' },
      { label: 'Caso 1: Desarrollo', type: 'development', content: '8k³ + 2k = 2(4k³ + k)\n\nTiene la forma 2·(entero) → es par. ✓' },
      { label: 'Caso 2: n es impar', type: 'definition', content: 'Si n = 2k + 1, entonces:\nn³ + n = (2k+1)³ + (2k+1)\n       = 8k³ + 12k² + 6k + 1 + 2k + 1\n       = 8k³ + 12k² + 8k + 2' },
      { label: 'Caso 2: Desarrollo', type: 'development', content: '8k³ + 12k² + 8k + 2 = 2(4k³ + 6k² + 4k + 1)\n\nTiene la forma 2·(entero) → es par. ✓' },
      { label: 'Conclusión', type: 'conclusion', content: 'En ambos casos n³ + n es par.\nComo todo natural es par o impar, queda demostrado para todo n ∈ ℕ. ∎\n\n(Nota: también se puede factorizar n³ + n = n(n² + 1) y notar que siempre uno de los factores es par.)' },
    ],
  },
]

const theory_cas = [
  {
    t: 'Método por Casos — Definición',
    body:
      'Se separa en todos los casos posibles y se demuestra la propiedad para cada uno.\n\n' +
      'Es útil cuando la hipótesis puede dividirse en subcasos exhaustivos (que cubren todas las posibilidades).\n\n' +
      'Ejemplo típico: para enteros, se separa en "par" e "impar", que cubre todos los casos.',
  },
  {
    t: '¿Cuándo usar este método?',
    body:
      'Se usa cuando:\n' +
      '• La propiedad depende de la paridad (par / impar).\n' +
      '• Hay una disyunción natural en la hipótesis.\n' +
      '• Un enfoque directo único no funciona para todos los valores.\n\n' +
      'Lo importante es que los casos sean exhaustivos (cubran todo) y se demuestre la tesis en cada caso individual.',
  },
]

const pool_cas = [
  { q: 'El método por casos requiere que los casos sean:', a: 'Exhaustivos (cubran todas las posibilidades)', w: ['Solo los más importantes', 'Al menos 3', 'Mutuamente excluyentes solamente'] },
  { q: 'Para demostrar algo "para todo entero", ¿qué casos naturales se usan?', a: 'Par e impar', w: ['Positivo y negativo', 'Primo y compuesto', 'Mayor y menor que 10'] },
  { q: 'En el ejercicio x² + x + 1, ¿por qué se separa en par e impar?', a: 'Porque todo entero es par o impar', w: ['Porque hay infinitos casos', 'Porque la fórmula es cuadrática', 'Porque x puede ser negativo'] },
  { q: 'Si x = 2k, entonces x² + x + 1 =', a: '2(2k² + k) + 1, impar', w: ['2(2k² + k), par', '4k² + 1, impar', '2k² + 2k + 1, impar'] },
  { q: 'n³ + n se puede factorizar como:', a: 'n(n² + 1)', w: ['n²(n + 1)', 'n(n + 1)²', '(n + 1)(n² − 1)'] },
  { q: 'Si n = 2k + 1, entonces n³ + n tiene la forma:', a: '2(4k³ + 6k² + 4k + 1), par', w: ['2k + 1, impar', '4k³ + k, par', '8k³ + 2k + 1, impar'] },
  { q: '¿Cuántos casos se necesitan para cubrir la paridad de un entero?', a: '2 (par e impar)', w: ['1', '3', 'Infinitos'] },
  { q: 'El método por casos es equivalente a demostrar:', a: '(H₁ ⇒ T) ∧ (H₂ ⇒ T) ∧ …, cubriendo todos los subcasos', w: ['H ⇒ T directamente', '¬T ⇒ ¬H', 'H ∧ ¬T ⇒ contradicción'] },
  { q: 'Para todo n entero, n(n+1) es:', a: 'Par (uno de los dos consecutivos es par)', w: ['Impar', 'Primo', 'Múltiplo de 3'] },
  { q: 'Si se demuestra para x par y para x impar, ¿vale para todo x ∈ ℤ?', a: 'Sí, porque par e impar cubren todo ℤ', w: ['No, falta x = 0', 'No, falta el caso negativo', 'Solo vale para ℕ'] },
  { q: 'Para demostrar que |x| ≥ 0, los casos naturales son:', a: 'x ≥ 0 y x < 0', w: ['x par y x impar', 'x = 0 y x ≠ 0', 'x racional y x irracional'] },
  { q: 'En una demostración por casos con 3 subcasos, se deben demostrar:', a: 'Los 3 subcasos', w: ['Solo 2 de 3', 'Solo el caso general', 'El más difícil'] },
  { q: '¿Qué pasa si uno de los casos no se cumple?', a: 'La demostración falla', w: ['Se ignora ese caso', 'Se usa otro método solo para ese caso', 'Se concluye parcialmente'] },
  { q: 'x² ≥ 0 se puede demostrar por casos:', a: 'x ≥ 0 da x² ≥ 0, y x < 0 da x² = (−x)² > 0', w: ['Solo para x > 0', 'Solo por método directo', 'No se puede demostrar por casos'] },
  { q: 'La paridad de n² depende de:', a: 'La paridad de n', w: ['El valor absoluto de n', 'Si n es primo', 'Si n es positivo'] },
]

/* ================================================================== */
/*  MÓDULO 3 — MÉTODO CONTRARRECÍPROCO                                */
/* ================================================================== */

const proofs_ctr: ProofExercise[] = [
  {
    id: '2a',
    title: 'Ejercicio 2a',
    statement: 'Si el cuadrado de un número es par, entonces el número es par.',
    steps: [
      { label: 'Planteo', type: 'hypothesis', content: 'Queremos demostrar: si n² es par ⇒ n es par.\nUsamos la contrarrecíproca: si n es impar ⇒ n² es impar.' },
      { label: 'Hipótesis contrarrecíproca', type: 'definition', content: 'Supongamos que n es impar.\nEntonces n = 2k + 1 para algún k ∈ ℤ.' },
      { label: 'Desarrollo', type: 'development', content: 'n² = (2k + 1)²\n   = 4k² + 4k + 1\n   = 2(2k² + 2k) + 1' },
      { label: 'Conclusión', type: 'conclusion', content: 'n² tiene la forma 2·(entero) + 1, por lo tanto n² es impar.\n\nComo la contrarrecíproca es verdadera, la proposición original también lo es. ∎' },
    ],
  },
  {
    id: '2e',
    title: 'Ejercicio 2e',
    statement: 'Para todo k entero, si k³ es par entonces k es par.',
    steps: [
      { label: 'Planteo', type: 'hypothesis', content: 'Queremos demostrar: si k³ es par ⇒ k es par.\nContrarrecíproca: si k es impar ⇒ k³ es impar.' },
      { label: 'Hipótesis contrarrecíproca', type: 'definition', content: 'Supongamos que k es impar.\nEntonces k = 2m + 1 para algún m ∈ ℤ.' },
      { label: 'Desarrollo', type: 'development', content: 'k³ = (2m + 1)³\n   = 8m³ + 12m² + 6m + 1\n   = 2(4m³ + 6m² + 3m) + 1' },
      { label: 'Conclusión', type: 'conclusion', content: 'k³ tiene la forma 2·(entero) + 1, por lo tanto k³ es impar.\n\nLa contrarrecíproca es verdadera ⇒ la original también. ∎' },
    ],
  },
  {
    id: '5c',
    title: 'Ejercicio 5c',
    statement: 'Para todo n natural, si 5n + 3 es par entonces n es impar.',
    steps: [
      { label: 'Planteo', type: 'hypothesis', content: 'Queremos demostrar: si 5n + 3 es par ⇒ n es impar.\nContrarrecíproca: si n es par ⇒ 5n + 3 es impar.' },
      { label: 'Hipótesis contrarrecíproca', type: 'definition', content: 'Supongamos que n es par.\nEntonces n = 2k para algún k ∈ ℤ.' },
      { label: 'Desarrollo', type: 'development', content: '5n + 3 = 5(2k) + 3\n       = 10k + 3\n       = 10k + 2 + 1\n       = 2(5k + 1) + 1' },
      { label: 'Conclusión', type: 'conclusion', content: '5n + 3 = 2(5k + 1) + 1 tiene forma 2·(entero) + 1, es impar.\n\nLa contrarrecíproca es verdadera ⇒ la original también. ∎' },
    ],
  },
  {
    id: '5e',
    title: 'Ejercicio 5e',
    statement: 'Para todo a entero, si a² no es múltiplo de 4 entonces a es impar.',
    steps: [
      { label: 'Planteo', type: 'hypothesis', content: 'Queremos demostrar: si a² no es múltiplo de 4 ⇒ a es impar.\nContrarrecíproca: si a es par ⇒ a² es múltiplo de 4.' },
      { label: 'Hipótesis contrarrecíproca', type: 'definition', content: 'Supongamos que a es par.\nEntonces a = 2k para algún k ∈ ℤ.' },
      { label: 'Desarrollo', type: 'development', content: 'a² = (2k)² = 4k²' },
      { label: 'Conclusión', type: 'conclusion', content: 'a² = 4k² es claramente múltiplo de 4.\n\nLa contrarrecíproca es verdadera ⇒ la original también. ∎\n\n(Propiedad clave: el cuadrado de todo número par es múltiplo de 4.)' },
    ],
  },
]

const theory_ctr = [
  {
    t: 'Método Contrarrecíproco — Definición',
    body:
      'En vez de demostrar "si P entonces Q", se demuestra "si ¬Q entonces ¬P" (que es lógicamente equivalente).\n\n' +
      'Equivalencia lógica: (P ⇒ Q) ⟺ (¬Q ⇒ ¬P)\n\n' +
      'Esto se conoce también como método indirecto.',
  },
  {
    t: '¿Cuándo conviene usar este método?',
    body:
      'Es útil cuando:\n' +
      '• La hipótesis original es difícil de manejar directamente.\n' +
      '• La negación de la tesis (¬Q) lleva a una forma más manejable.\n' +
      '• Típico en demostraciones sobre paridad: "si n² es par ⇒ n es par" se convierte en "si n es impar ⇒ n² es impar".\n\n' +
      'El paso clave es formular correctamente la contrarrecíproca: negar tanto P como Q e invertir la implicación.',
  },
]

const pool_ctr = [
  { q: 'La contrarrecíproca de "si P entonces Q" es:', a: 'Si ¬Q entonces ¬P', w: ['Si Q entonces P', 'Si ¬P entonces ¬Q', 'Si P entonces ¬Q'] },
  { q: '¿Son equivalentes H ⇒ T y ¬T ⇒ ¬H?', a: 'Sí, siempre', w: ['No, nunca', 'Solo si H es verdadera', 'Solo si T es falsa'] },
  { q: 'Para demostrar "si n² es par, n es par", la contrarrecíproca es:', a: 'Si n es impar, n² es impar', w: ['Si n es par, n² es par', 'Si n² es impar, n es impar', 'Si n es impar, n² es par'] },
  { q: 'Si n = 2k+1, entonces n² =', a: '4k² + 4k + 1 = 2(2k² + 2k) + 1, impar', w: ['4k² + 1, par', '2k² + 1, impar', '4k² + 4k, par'] },
  { q: 'El método contrarrecíproco se llama también:', a: 'Método indirecto', w: ['Método del absurdo', 'Método directo', 'Inducción'] },
  { q: 'La contrarrecíproca de "si k³ es par, k es par" es:', a: 'Si k es impar, k³ es impar', w: ['Si k es par, k³ es par', 'Si k³ es impar, k es impar', 'Si k es impar, k³ es par'] },
  { q: 'Si k = 2m+1, entonces k³ =', a: '8m³ + 12m² + 6m + 1, impar', w: ['8m³ + 1, par', '2m³ + 1, impar', '4m³ + 2m + 1, impar'] },
  { q: 'La contrarrecíproca de "si 5n+3 es par, n es impar" es:', a: 'Si n es par, 5n+3 es impar', w: ['Si n es impar, 5n+3 es par', 'Si 5n+3 es impar, n es par', 'Si n es par, 5n+3 es par'] },
  { q: 'Si n = 2k, entonces 5n + 3 =', a: '10k + 3 = 2(5k+1) + 1, impar', w: ['10k + 3, par', '5k + 3, impar', '10k + 2, par'] },
  { q: 'La contrarrecíproca de "si a² no es múlt. de 4, a es impar" es:', a: 'Si a es par, a² es múltiplo de 4', w: ['Si a es impar, a² es múltiplo de 4', 'Si a² es múlt. de 4, a es par', 'Si a es par, a² no es múlt. de 4'] },
  { q: 'Si a = 2k, entonces a² =', a: '4k², múltiplo de 4', w: ['2k², múltiplo de 2', '4k + 1, impar', '2k, par'] },
  { q: 'La recíproca de H ⇒ T es:', a: 'T ⇒ H', w: ['¬T ⇒ ¬H', '¬H ⇒ ¬T', 'H ⇒ ¬T'] },
  { q: 'La inversa de H ⇒ T es:', a: '¬H ⇒ ¬T', w: ['¬T ⇒ ¬H', 'T ⇒ H', 'H ⇒ ¬T'] },
  { q: '¿Son equivalentes la recíproca y la original?', a: 'No necesariamente', w: ['Sí, siempre', 'Solo si H es verdadera', 'Solo si son bicondicionales'] },
  { q: 'Si la contrarrecíproca ¬T ⇒ ¬H es verdadera, entonces H ⇒ T es:', a: 'Verdadera', w: ['Falsa', 'Indeterminada', 'Depende de los valores'] },
]

/* ================================================================== */
/*  MÓDULO 4 — REDUCCIÓN AL ABSURDO                                   */
/* ================================================================== */

const proofs_abs: ProofExercise[] = [
  {
    id: '2b',
    title: 'Ejercicio 2b',
    statement: 'La suma de un número racional y uno irracional es irracional.',
    steps: [
      { label: 'Hipótesis', type: 'hypothesis', content: 'Sean r un número racional y α un número irracional.' },
      { label: 'Suposición (absurdo)', type: 'contradiction', content: 'Supongamos, en busca de una contradicción, que r + α = s, donde s es racional.' },
      { label: 'Desarrollo', type: 'development', content: 'Si r + α = s, entonces:\nα = s − r\n\nComo s es racional y r es racional, la diferencia s − r es racional (los racionales son cerrados bajo la resta).' },
      { label: '¡Contradicción!', type: 'contradiction', content: 'Llegamos a que α es racional, pero por hipótesis α es irracional.\n\nEsto es una contradicción: α no puede ser racional e irracional a la vez.' },
      { label: 'Conclusión', type: 'conclusion', content: 'La suposición de que r + α es racional lleva a una contradicción.\nPor lo tanto, r + α es irracional. ∎' },
    ],
  },
  {
    id: '2d',
    title: 'Ejercicio 2d',
    statement: '√5 es un número irracional.',
    steps: [
      { label: 'Suposición (absurdo)', type: 'contradiction', content: 'Supongamos que √5 es racional.\nEntonces √5 = p/q con p, q ∈ ℤ, q ≠ 0, y la fracción p/q es irreducible (mcd(p,q) = 1).' },
      { label: 'Desarrollo algebraico', type: 'development', content: 'Elevamos al cuadrado:\n5 = p²/q²\np² = 5q²\n\nEntonces p² es múltiplo de 5.' },
      { label: 'Propiedad clave', type: 'definition', content: 'Si p² es múltiplo de 5, entonces p es múltiplo de 5.\n(Esto se demuestra usando que 5 es primo: si 5 | p² y 5 es primo, entonces 5 | p.)\n\nPor lo tanto, p = 5k para algún k ∈ ℤ.' },
      { label: 'Sustitución', type: 'development', content: 'Reemplazamos p = 5k en p² = 5q²:\n(5k)² = 5q²\n25k² = 5q²\nq² = 5k²\n\nEntonces q² es múltiplo de 5, lo que implica que q es múltiplo de 5.' },
      { label: '¡Contradicción!', type: 'contradiction', content: 'Tanto p como q son múltiplos de 5.\nPero dijimos que mcd(p,q) = 1 (fracción irreducible).\nSi ambos son múltiplos de 5, su mcd es al menos 5.\n\n¡Contradicción!' },
      { label: 'Conclusión', type: 'conclusion', content: 'La suposición de que √5 es racional lleva a una contradicción.\nPor lo tanto, √5 es irracional. ∎' },
    ],
  },
]

const theory_abs = [
  {
    t: 'Reducción al Absurdo — Definición',
    body:
      'Se supone lo contrario de lo que se quiere demostrar y se llega a una contradicción.\n\n' +
      'Esquema:\n' +
      '1. Suponer H verdadera y ¬T (negar lo que queremos probar).\n' +
      '2. Desarrollar deducciones lógicas.\n' +
      '3. Llegar a una contradicción (algo de la forma r ∧ ¬r).\n' +
      '4. Concluir que ¬T era falsa, por lo tanto T es verdadera.',
  },
  {
    t: '¿Cuándo usar este método?',
    body:
      'Es útil cuando:\n' +
      '• Lo que queremos demostrar no tiene una vía directa obvia.\n' +
      '• Involucra irracionalidad (√2, √5, etc.).\n' +
      '• La negación de la tesis genera una estructura algebraica que se puede explotar.\n\n' +
      'La clave es identificar qué contradicción se va a obtener antes de empezar la demostración.',
  },
]

const pool_abs = [
  { q: 'El método del absurdo supone:', a: 'La negación de lo que se quiere probar', w: ['Lo que se quiere probar', 'Un caso particular', 'La contrarrecíproca'] },
  { q: 'Una demostración por absurdo finaliza cuando se encuentra:', a: 'Una contradicción', w: ['Una tautología', 'Un ejemplo', 'Una equivalencia'] },
  { q: 'Para demostrar "√5 es irracional" por absurdo, se supone:', a: '√5 es racional (√5 = p/q)', w: ['√5 es irracional', '√5 es entero', '√5 es negativo'] },
  { q: 'Si √5 = p/q irreducible, entonces p² =', a: '5q²', w: ['25q²', '√5 · q²', 'q²/5'] },
  { q: 'Si p² = 5q² y 5 es primo, entonces:', a: '5 divide a p', w: ['5 divide a q solamente', 'p = q', 'p es primo'] },
  { q: '¿Cuál es la contradicción en la prueba de √5 irracional?', a: 'p y q ambos múltiplos de 5, pero mcd(p,q) = 1', w: ['p = q', 'p es negativo', 'q = 0'] },
  { q: 'La suma de racional + irracional es:', a: 'Irracional', w: ['Racional', 'Puede ser cualquiera', 'Entero'] },
  { q: 'En la prueba de r + α irracional, la contradicción es:', a: 'α resultaría racional, pero es irracional', w: ['r resultaría irracional', 's resultaría 0', 'r = α'] },
  { q: 'El método del absurdo usa la regla lógica:', a: 'Si H ∧ ¬T lleva a contradicción, entonces H ⇒ T', w: ['Si H ⇒ T, entonces ¬T ⇒ ¬H', 'Si T ⇒ H, entonces H ⇒ T', 'Si H es falsa, T es verdadera'] },
  { q: '¿Es lo mismo absurdo que contrarrecíproco?', a: 'No: absurdo busca contradicción, contrarrecíproco demuestra ¬T ⇒ ¬H', w: ['Sí, son iguales', 'Sí, solo cambia el nombre', 'El absurdo es un caso particular del contrarrecíproco'] },
  { q: '√2 es irracional. Esto se demuestra usualmente por:', a: 'Reducción al absurdo', w: ['Método directo', 'Inducción', 'Contraejemplo'] },
  { q: 'Si la suposición ¬T no lleva a contradicción:', a: 'No se puede concluir nada con este método', w: ['T es falsa', 'T es verdadera', 'Se necesita otro ejemplo'] },
  { q: 'En una prueba por absurdo, ¿qué papel juega la fracción irreducible?', a: 'Garantiza que mcd(p,q) = 1, lo que luego se contradice', w: ['Simplifica los cálculos', 'Es un paso opcional', 'Asegura que p y q son primos'] },
  { q: 'El producto de dos irracionales es:', a: 'Puede ser racional o irracional', w: ['Siempre irracional', 'Siempre racional', 'Siempre entero'] },
  { q: 'La diferencia de dos racionales es:', a: 'Racional', w: ['Irracional', 'Puede ser cualquiera', 'Entera'] },
]

/* ================================================================== */
/*  MÓDULO 5 — INDUCCIÓN COMPLETA                                     */
/* ================================================================== */

const proofs_ind: ProofExercise[] = [
  {
    id: '4a',
    title: 'Ejercicio 4a',
    statement: 'Demostrar que 1 + 2 + 3 + … + n = n(n+1)/2 para todo n natural.',
    steps: [
      { label: 'Caso base (n = 1)', type: 'definition', content: 'Lado izquierdo: 1\nLado derecho: 1·(1+1)/2 = 2/2 = 1\n\n1 = 1 ✓  El caso base se cumple.' },
      { label: 'Hipótesis inductiva', type: 'hypothesis', content: 'Supongamos que para algún k ∈ ℕ se cumple:\n1 + 2 + 3 + … + k = k(k+1)/2\n\n(Esta es la HI que usaremos en el paso siguiente.)' },
      { label: 'Paso inductivo: planteo', type: 'development', content: 'Queremos demostrar que vale para k+1, es decir:\n1 + 2 + … + k + (k+1) = (k+1)(k+2)/2\n\nPartimos del lado izquierdo:' },
      { label: 'Paso inductivo: desarrollo', type: 'development', content: '1 + 2 + … + k + (k+1)\n= [k(k+1)/2] + (k+1)          ← usamos la HI\n= k(k+1)/2 + (k+1)\n= (k+1) · [k/2 + 1]\n= (k+1) · [(k + 2)/2]\n= (k+1)(k+2)/2' },
      { label: 'Conclusión', type: 'conclusion', content: 'Obtuvimos (k+1)(k+2)/2, que es exactamente la fórmula evaluada en n = k+1.\n\nPor el principio de inducción, la fórmula vale para todo n ∈ ℕ. ∎' },
    ],
  },
  {
    id: '4b',
    title: 'Ejercicio 4b',
    statement: 'Demostrar que la suma de los primeros n impares es n².\nEs decir: Σ(i=1 a n) de (2i−1) = n².',
    steps: [
      { label: 'Caso base (n = 1)', type: 'definition', content: 'Lado izquierdo: 2(1) − 1 = 1\nLado derecho: 1² = 1\n\n1 = 1 ✓  El caso base se cumple.' },
      { label: 'Hipótesis inductiva', type: 'hypothesis', content: 'Supongamos que para algún k ∈ ℕ:\n1 + 3 + 5 + … + (2k−1) = k²' },
      { label: 'Paso inductivo: planteo', type: 'development', content: 'Queremos probar:\n1 + 3 + … + (2k−1) + (2(k+1)−1) = (k+1)²\n\nEl siguiente término impar es 2(k+1) − 1 = 2k + 1.' },
      { label: 'Paso inductivo: desarrollo', type: 'development', content: '1 + 3 + … + (2k−1) + (2k+1)\n= k² + (2k + 1)                ← usamos la HI\n= k² + 2k + 1\n= (k + 1)²' },
      { label: 'Conclusión', type: 'conclusion', content: 'Obtuvimos (k+1)², que es la fórmula evaluada en n = k+1.\n\nPor inducción, Σ(i=1 a n)(2i−1) = n² para todo n ∈ ℕ. ∎' },
    ],
  },
  {
    id: '6e',
    title: 'Ejercicio 6e',
    statement: '3^(2n) − 1 es divisible por 4, para todo n natural.',
    steps: [
      { label: 'Caso base (n = 1)', type: 'definition', content: '3^(2·1) − 1 = 3² − 1 = 9 − 1 = 8\n8 = 4 · 2\n\n4 | 8 ✓  El caso base se cumple.' },
      { label: 'Hipótesis inductiva', type: 'hypothesis', content: 'Supongamos que para algún k ∈ ℕ:\n4 | (3^(2k) − 1)\n\nEs decir, existe m ∈ ℤ tal que 3^(2k) − 1 = 4m.\nEquivalentemente: 3^(2k) = 4m + 1.' },
      { label: 'Paso inductivo: planteo', type: 'development', content: 'Queremos probar que 4 | (3^(2(k+1)) − 1).\n\n3^(2(k+1)) = 3^(2k + 2) = 3^(2k) · 3² = 9 · 3^(2k)' },
      { label: 'Paso inductivo: desarrollo', type: 'development', content: '3^(2(k+1)) − 1 = 9 · 3^(2k) − 1\n= 9 · (4m + 1) − 1          ← usamos HI: 3^(2k) = 4m + 1\n= 36m + 9 − 1\n= 36m + 8\n= 4(9m + 2)' },
      { label: 'Conclusión', type: 'conclusion', content: '3^(2(k+1)) − 1 = 4(9m + 2), que es múltiplo de 4.\n\nPor inducción, 4 | (3^(2n) − 1) para todo n ∈ ℕ. ∎' },
    ],
  },
  {
    id: '6f',
    title: 'Ejercicio 6f',
    statement: 'n³ − n es divisible por 3, para todo n natural.',
    steps: [
      { label: 'Caso base (n = 1)', type: 'definition', content: '1³ − 1 = 0\n0 = 3 · 0\n\n3 | 0 ✓  El caso base se cumple.' },
      { label: 'Hipótesis inductiva', type: 'hypothesis', content: 'Supongamos que para algún k ∈ ℕ:\n3 | (k³ − k)\n\nEs decir, k³ − k = 3m para algún m ∈ ℤ.' },
      { label: 'Paso inductivo: planteo', type: 'development', content: 'Queremos probar que 3 | ((k+1)³ − (k+1)).\n\nExpandimos (k+1)³:\n(k+1)³ = k³ + 3k² + 3k + 1' },
      { label: 'Paso inductivo: desarrollo', type: 'development', content: '(k+1)³ − (k+1)\n= k³ + 3k² + 3k + 1 − k − 1\n= k³ − k + 3k² + 3k\n= (k³ − k) + 3(k² + k)\n= 3m + 3(k² + k)              ← usamos HI\n= 3(m + k² + k)' },
      { label: 'Conclusión', type: 'conclusion', content: '(k+1)³ − (k+1) = 3(m + k² + k), que es múltiplo de 3.\n\nPor inducción, 3 | (n³ − n) para todo n ∈ ℕ. ∎\n\n(Nota: de hecho n³ − n = n(n−1)(n+1) es producto de 3 consecutivos, siempre divisible por 6.)' },
    ],
  },
]

const theory_ind = [
  {
    t: 'Principio de Inducción Completa',
    body:
      'Para demostrar que una propiedad P(n) vale para todo n ∈ ℕ:\n\n' +
      '1. Caso base: verificar que P(1) (o P(n₀)) es verdadera.\n' +
      '2. Hipótesis inductiva (HI): suponer que P(k) es verdadera para un k arbitrario.\n' +
      '3. Paso inductivo (PI): demostrar que P(k+1) es verdadera usando la HI.\n\n' +
      'Si los tres pasos se cumplen, P(n) es verdadera para todo n ≥ n₀.',
  },
  {
    t: 'Estrategia general',
    body:
      'En el paso inductivo, la clave es:\n\n' +
      '1. Escribir la expresión para n = k+1.\n' +
      '2. Manipularla hasta que aparezca la expresión para n = k (la HI).\n' +
      '3. Reemplazar usando la HI y simplificar.\n' +
      '4. Verificar que se obtiene la fórmula deseada para k+1.\n\n' +
      'Es fundamental que la HI se use explícitamente en algún paso.',
  },
  {
    t: 'Fórmulas de sumatoria útiles',
    body:
      '• Σ(i=1 a n) i = n(n+1)/2\n' +
      '• Σ(i=1 a n) i² = n(n+1)(2n+1)/6\n' +
      '• Σ(i=1 a n) i³ = [n(n+1)/2]²\n' +
      '• Σ(i=1 a n) (2i−1) = n²\n' +
      '• Σ(i=1 a n) c = c·n\n' +
      '• Σ(i=0 a n) rⁱ = (rⁿ⁺¹ − 1)/(r − 1)  para r ≠ 1',
  },
]

const pool_ind = [
  { q: 'El primer paso de inducción es:', a: 'Verificar el caso base', w: ['Suponer la propiedad para n = k', 'Demostrar para k+1', 'Hallar la fórmula cerrada'] },
  { q: 'En inducción, la hipótesis inductiva supone:', a: 'La propiedad vale para n = k', w: ['La propiedad vale para n = k+1', 'La propiedad vale para todo n', 'La propiedad vale para n = 1'] },
  { q: 'El paso inductivo demuestra que:', a: 'Si vale para k, vale para k+1', w: ['Vale para k = 1', 'Vale para todo k par', 'Si vale para k+1, vale para k'] },
  { q: 'Σ(i=1 to n) i =', a: 'n(n+1)/2', w: ['n²/2', 'n(n−1)/2', '(n+1)²/2'] },
  { q: 'Σ(i=1 to n) (2i−1) =', a: 'n²', w: ['n(n+1)', '2n−1', 'n(n−1)'] },
  { q: 'Si Σ(i=1 to k) i = k(k+1)/2, para el paso inductivo se debe probar:', a: 'Σ(i=1 to k+1) i = (k+1)(k+2)/2', w: ['Σ(i=1 to k) i = k²/2', 'Σ(i=1 to k−1) i = k(k−1)/2', 'Σ(i=1 to k) i² = k(k+1)/2'] },
  { q: 'El caso base habitual en inducción es:', a: 'n = 1 (o n = 0)', w: ['n = k', 'n = ∞', 'n = k+1'] },
  { q: '¿Qué sucede si el caso base es falso?', a: 'La demostración por inducción no es válida', w: ['El paso inductivo compensa', 'Se usa otro caso base', 'La propiedad es verdadera igual'] },
  { q: 'Para 3^(2n)−1 divisible por 4, el caso base (n=1) da:', a: '3² − 1 = 8, y 4|8', w: ['3 − 1 = 2', '9 − 1 = 7', '3² = 9, y 4|9'] },
  { q: 'En la prueba de n³−n divisible por 3, (k+1)³−(k+1) se reescribe como:', a: '(k³−k) + 3(k²+k)', w: ['k³ + 3k', '(k+1)(k²+1)', 'k³ + 3k² − 1'] },
  { q: 'Σ(i=1 to 5) i =', a: '15', w: ['10', '20', '25'] },
  { q: 'Σ(i=1 to 100) i =', a: '5050', w: ['5000', '5100', '10000'] },
  { q: 'Inducción es válida para demostrar proposiciones sobre:', a: 'Números naturales', w: ['Números reales', 'Números complejos', 'Números irracionales'] },
  { q: 'El principio de inducción se basa en:', a: 'Buen orden (o principio del mínimo)', w: ['Densidad', 'Completitud', 'Propiedad arquimediana'] },
  { q: 'En inducción, ¿es obligatorio usar la HI en el paso inductivo?', a: 'Sí, si no se usa no es inducción', w: ['No, es opcional', 'Solo a veces', 'Depende del ejercicio'] },
  { q: '3^(2(k+1)) se puede escribir como:', a: '9 · 3^(2k)', w: ['3 · 3^(2k)', '3^(2k) + 2', '6 · 3^k'] },
]

/* ================================================================== */
/*  MÓDULO 6 — CONTRAEJEMPLOS                                        */
/* ================================================================== */

const proofs_cej: ProofExercise[] = [
  {
    id: '8a',
    title: 'Ejercicio 8a',
    statement: '"Si el producto de dos enteros es par, entonces ambos factores son pares." — Analizar valor de verdad.',
    steps: [
      { label: 'Análisis', type: 'hypothesis', content: 'Debemos determinar si la proposición es verdadera o falsa.\n\nLa proposición afirma: ∀ a,b ∈ ℤ, si a·b es par ⇒ a es par ∧ b es par.' },
      { label: 'Buscar contraejemplo', type: 'development', content: 'Buscamos dos enteros cuyo producto sea par pero donde NO ambos sean pares.\n\nProbamos: a = 2, b = 3\na · b = 6 (par) ✓\n¿Ambos pares? No, 3 es impar. ✗' },
      { label: 'Contraejemplo', type: 'contradiction', content: 'Contraejemplo: 2 × 3 = 6\n\nEl producto es par, pero 3 no es par.' },
      { label: 'Conclusión', type: 'conclusion', content: 'La proposición es FALSA. ✗\n\nBasta que uno de los factores sea par para que el producto sea par; no es necesario que ambos lo sean. ∎' },
    ],
  },
  {
    id: '8b',
    title: 'Ejercicio 8b',
    statement: '"Para todo a, b reales, si a < b entonces a² < b²." — Analizar valor de verdad.',
    steps: [
      { label: 'Análisis', type: 'hypothesis', content: 'Debemos verificar: ∀ a,b ∈ ℝ, a < b ⇒ a² < b².\n\nPensemos si hay casos donde a < b pero a² ≥ b².' },
      { label: 'Buscar contraejemplo', type: 'development', content: 'Con números negativos grandes en valor absoluto:\n\nProbamos: a = −3, b = 1\na < b? −3 < 1 ✓\n¿a² < b²? 9 < 1? No. 9 > 1. ✗' },
      { label: 'Contraejemplo', type: 'contradiction', content: 'Contraejemplo: a = −3, b = 1\n\n−3 < 1 pero (−3)² = 9 > 1 = 1²' },
      { label: 'Conclusión', type: 'conclusion', content: 'La proposición es FALSA. ✗\n\nLa desigualdad a < b implica a² < b² solo cuando ambos son no negativos (a ≥ 0). Con negativos, elevar al cuadrado puede invertir la desigualdad. ∎' },
    ],
  },
  {
    id: '8c',
    title: 'Ejercicio 8c',
    statement: '"La suma de dos números impares es par." — Analizar valor de verdad.',
    steps: [
      { label: 'Análisis', type: 'hypothesis', content: 'Debemos verificar: ∀ a,b impares, a + b es par.\n\nIntuitivamente parece verdadera. Demostrémoslo.' },
      { label: 'Definición', type: 'definition', content: 'Sean a y b dos números impares.\nEntonces existen k, m ∈ ℤ tales que:\na = 2k + 1\nb = 2m + 1' },
      { label: 'Desarrollo', type: 'development', content: 'a + b = (2k + 1) + (2m + 1)\n     = 2k + 2m + 2\n     = 2(k + m + 1)' },
      { label: 'Conclusión', type: 'conclusion', content: 'La proposición es VERDADERA. ✓\n\na + b = 2(k + m + 1) tiene la forma 2·(entero), por lo tanto es par. ∎\n\n(No es contraejemplo; en este caso se demuestra con método directo.)' },
    ],
  },
]

const theory_cej = [
  {
    t: 'Contraejemplos — Definición',
    body:
      'Un contraejemplo es un caso particular que refuta una proposición universal.\n\n' +
      'Si la proposición dice "para todo x, P(x)", basta encontrar un solo x₀ tal que P(x₀) sea falsa para demostrar que la proposición es falsa.\n\n' +
      'Negación: ¬(∀x, P(x)) ⟺ ∃x, ¬P(x)',
  },
  {
    t: 'Analizar valor de verdad',
    body:
      'Ante una proposición, hay dos posibilidades:\n\n' +
      '• Si es VERDADERA: hay que demostrarla (usando método directo, contrarrecíproco, absurdo, etc.).\n' +
      '• Si es FALSA: basta dar un contraejemplo.\n\n' +
      'Consejo: antes de intentar demostrar, probá con algunos valores concretos. Si encontrás uno que falla, ya tenés el contraejemplo.',
  },
  {
    t: 'Errores comunes',
    body:
      '• Un ejemplo no demuestra una proposición universal (que algo funcione para n=5 no prueba que vale para todo n).\n' +
      '• Un contraejemplo sí refuta una proposición universal (basta un caso).\n' +
      '• No confundir: "el producto de dos enteros es par" no implica que ambos sean pares (basta que uno lo sea).\n' +
      '• Cuidado con las desigualdades y los números negativos: elevar al cuadrado puede cambiar el sentido.',
  },
]

const pool_cej = [
  { q: 'Un contraejemplo sirve para:', a: 'Refutar una proposición universal', w: ['Demostrar una proposición universal', 'Demostrar un bicondicional', 'Verificar un caso base'] },
  { q: 'Para refutar "todo número primo es impar" basta con:', a: 'Mostrar que 2 es primo y par', w: ['Demostrar que 3 es primo', 'Demostrar que 4 no es primo', 'Usar inducción'] },
  { q: '"Si a·b es par, ambos son pares" es:', a: 'Falsa (contraejemplo: 2 × 3 = 6)', w: ['Verdadera', 'Indeterminada', 'Verdadera solo para naturales'] },
  { q: 'Un contraejemplo para "a < b ⇒ a² < b²" es:', a: 'a = −3, b = 1', w: ['a = 1, b = 2', 'a = 0, b = 1', 'a = 2, b = 3'] },
  { q: '"La suma de dos impares es par" es:', a: 'Verdadera', w: ['Falsa', 'Indeterminada', 'Solo para naturales'] },
  { q: '¿Cuántos contraejemplos se necesitan para refutar una proposición universal?', a: 'Solo uno', w: ['Al menos dos', 'Infinitos', 'Depende de la proposición'] },
  { q: '¿Un ejemplo demuestra una proposición universal?', a: 'No, un ejemplo no demuestra "para todo"', w: ['Sí, con un ejemplo basta', 'Sí, si el ejemplo es grande', 'Depende del ejemplo'] },
  { q: '¬(∀x, P(x)) es equivalente a:', a: '∃x, ¬P(x)', w: ['∀x, ¬P(x)', '¬∃x, P(x)', '∀x, P(x)'] },
  { q: '"Para todo n natural, n² > n" es:', a: 'Falsa (contraejemplo: n = 1, 1² = 1, no es > 1)', w: ['Verdadera', 'Verdadera para n > 1', 'Indeterminada'] },
  { q: '"Si a² = b², entonces a = b" es:', a: 'Falsa (contraejemplo: a = −2, b = 2)', w: ['Verdadera', 'Verdadera para naturales', 'Indeterminada'] },
  { q: '"Todo múltiplo de 4 es múltiplo de 8" es:', a: 'Falsa (contraejemplo: 4 es múltiplo de 4 pero no de 8)', w: ['Verdadera', 'Verdadera para pares', 'Indeterminada'] },
  { q: '"a < b ⇒ a² < b²" es verdadera cuando:', a: 'Ambos a y b son no negativos (a ≥ 0)', w: ['Siempre', 'Cuando a > 0', 'Cuando b > 0'] },
  { q: '"La suma de dos racionales es racional" es:', a: 'Verdadera', w: ['Falsa', 'Solo para enteros', 'Indeterminada'] },
  { q: '"El producto de dos irracionales es irracional" es:', a: 'Falsa (contraejemplo: √2 · √2 = 2)', w: ['Verdadera', 'Verdadera excepto para √2', 'Indeterminada'] },
  { q: '"Si n es par, n/2 es entero" es:', a: 'Verdadera', w: ['Falsa', 'Solo para positivos', 'Solo para naturales'] },
]

/* ================================================================== */
/*  EXPORT                                                             */
/* ================================================================== */

export const UNIT4: Unit = {
  id: 'u4',
  title: 'METODOS DE DEMOSTRACION',
  color: '#a05050',
  modules: [
    {
      id: 'dir',
      title: 'Método Directo',
      icon: 'H⇒T',
      color: '#4a9eff',
      theory: theory_dir,
      proofs: proofs_dir,
      pool: pool_dir,
    },
    {
      id: 'cas',
      title: 'Método por Casos',
      icon: '⟨⟩',
      color: '#a855f7',
      theory: theory_cas,
      proofs: proofs_cas,
      pool: pool_cas,
    },
    {
      id: 'ctr',
      title: 'Contrarrecíproco',
      icon: '¬T⇒¬H',
      color: '#f59e0b',
      theory: theory_ctr,
      proofs: proofs_ctr,
      pool: pool_ctr,
    },
    {
      id: 'abs',
      title: 'Reducción al Absurdo',
      icon: '⊥',
      color: '#ef4444',
      theory: theory_abs,
      proofs: proofs_abs,
      pool: pool_abs,
    },
    {
      id: 'ind',
      title: 'Inducción Completa',
      icon: 'Σₙ',
      color: '#22c55e',
      theory: theory_ind,
      proofs: proofs_ind,
      pool: pool_ind,
    },
    {
      id: 'cej',
      title: 'Contraejemplos',
      icon: '∃✗',
      color: '#ec4899',
      theory: theory_cej,
      proofs: proofs_cej,
      pool: pool_cej,
    },
  ],
}
