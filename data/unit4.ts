import type { Unit } from '@/types'

/* ------------------------------------------------------------------ */
/*  Módulo 1 – Métodos de Demostración                                */
/* ------------------------------------------------------------------ */
const pool_met: { q: string; a: string; w: string[] }[] = [
  {
    q: 'En una demostración, H ⇒ T significa:',
    a: 'Si la hipótesis es V, la tesis es V',
    w: ['Si la tesis es V, la hipótesis es V', 'H y T son siempre falsas', 'H y T son independientes'],
  },
  {
    q: 'El método directo demuestra H ⇒ T:',
    a: 'Suponiendo H verdadera y llegando a T verdadera',
    w: ['Suponiendo T falsa y llegando a H falsa', 'Negando H y T simultáneamente', 'Sin suponer nada'],
  },
  {
    q: 'El método indirecto demuestra:',
    a: '¬T ⇒ ¬H',
    w: ['H ⇒ T directamente', '¬H ⇒ ¬T', 'T ⇒ H'],
  },
  {
    q: 'La contrarrecíproca de H ⇒ T es:',
    a: '¬T ⇒ ¬H',
    w: ['T ⇒ H', '¬H ⇒ ¬T', 'H ⇒ ¬T'],
  },
  {
    q: 'El método del absurdo supone:',
    a: 'H verdadera y T falsa, buscando contradicción',
    w: ['H falsa y T verdadera', 'H y T verdaderas', 'H y T falsas'],
  },
  {
    q: '¿Cuál es la hipótesis en "si n es par, n² es par"?',
    a: 'n es par',
    w: ['n² es par', 'n es impar', 'n² es impar'],
  },
  {
    q: '¿Cuál es la tesis en "si n es par, n² es par"?',
    a: 'n² es par',
    w: ['n es par', 'n es impar', 'n² es impar'],
  },
  {
    q: 'Para demostrar "si n² es par, n es par", el método indirecto parte de:',
    a: 'Suponer n impar',
    w: ['Suponer n par', 'Suponer n² impar', 'Suponer n = 0'],
  },
  {
    q: 'Una demostración por el absurdo finaliza cuando se encuentra:',
    a: 'Una contradicción',
    w: ['Una tautología', 'Un ejemplo', 'Una equivalencia'],
  },
  {
    q: 'H ⇒ T es falsa solamente cuando:',
    a: 'H es verdadera y T es falsa',
    w: ['H es falsa y T es verdadera', 'Ambas son falsas', 'Ambas son verdaderas'],
  },
  {
    q: '¿Qué método usa la contrarrecíproca para demostrar?',
    a: 'Método indirecto',
    w: ['Método directo', 'Método del absurdo', 'Inducción'],
  },
  {
    q: 'La recíproca de H ⇒ T es:',
    a: 'T ⇒ H',
    w: ['¬T ⇒ ¬H', '¬H ⇒ ¬T', 'H ⇒ ¬T'],
  },
  {
    q: '¿Cuándo H ⇒ T y T ⇒ H son ambas verdaderas?',
    a: 'Cuando H ⇔ T (bicondicional)',
    w: ['Nunca', 'Cuando H es falsa', 'Cuando T es falsa'],
  },
  {
    q: 'En el método directo, se parte de:',
    a: 'La hipótesis como verdadera',
    w: ['La tesis como verdadera', 'La negación de la hipótesis', 'La negación de la tesis'],
  },
  {
    q: 'En el método del absurdo, la suposición inicial es:',
    a: 'La negación de lo que se quiere probar',
    w: ['Lo que se quiere probar', 'Un caso particular', 'La contrarrecíproca'],
  },
  {
    q: '¿Qué se necesita para demostrar un bicondicional H ⇔ T?',
    a: 'Demostrar H ⇒ T y T ⇒ H',
    w: ['Solo demostrar H ⇒ T', 'Solo demostrar T ⇒ H', 'Demostrar ¬H ⇒ ¬T'],
  },
  {
    q: 'La proposición "si llueve, el piso se moja" tiene como contrarrecíproca:',
    a: 'Si el piso no se moja, no llueve',
    w: ['Si el piso se moja, llueve', 'Si no llueve, el piso no se moja', 'Si llueve, el piso no se moja'],
  },
  {
    q: 'El método directo es preferible cuando:',
    a: 'Se puede deducir T directamente desde H',
    w: ['La tesis es difícil de negar', 'No existe contrarrecíproca', 'Solo hay un caso'],
  },
  {
    q: '¿Qué relación tiene H ⇒ T con ¬T ⇒ ¬H?',
    a: 'Son lógicamente equivalentes',
    w: ['Son contradictorias', 'Son independientes', 'Una es más fuerte que la otra'],
  },
  {
    q: 'En una demostración por absurdo de "√2 es irracional" se supone:',
    a: '√2 es racional',
    w: ['√2 es irracional', '√2 es entero', '√2 es negativo'],
  },
  {
    q: 'Si la contrarrecíproca ¬T ⇒ ¬H es verdadera, entonces H ⇒ T es:',
    a: 'Verdadera',
    w: ['Falsa', 'Indeterminada', 'Depende de los valores'],
  },
  {
    q: 'Un contraejemplo sirve para:',
    a: 'Refutar una proposición universal',
    w: ['Demostrar una proposición universal', 'Demostrar un bicondicional', 'Verificar un caso base'],
  },
  {
    q: 'Para refutar "todo número primo es impar" basta con:',
    a: 'Mostrar que 2 es primo y par',
    w: ['Demostrar que 3 es primo', 'Demostrar que 4 no es primo', 'Usar inducción'],
  },
  {
    q: '¿Cuál NO es un método de demostración?',
    a: 'Método de sustitución',
    w: ['Método directo', 'Método indirecto', 'Método del absurdo'],
  },
  {
    q: 'La inversa de H ⇒ T es:',
    a: '¬H ⇒ ¬T',
    w: ['¬T ⇒ ¬H', 'T ⇒ H', 'H ⇒ ¬T'],
  },
  {
    q: 'H ⇒ T es equivalente a:',
    a: '¬H ∨ T',
    w: ['H ∨ T', 'H ∧ T', '¬H ∧ T'],
  },
  {
    q: 'En el método indirecto, si ¬T lleva a ¬H, se concluye que:',
    a: 'H ⇒ T es verdadera',
    w: ['H ⇒ T es falsa', 'T ⇒ H es verdadera', 'No se puede concluir nada'],
  },
]

/* ------------------------------------------------------------------ */
/*  Módulo 2 – Inducción y Sumatoria                                  */
/* ------------------------------------------------------------------ */
const pool_ind: { q: string; a: string; w: string[] }[] = [
  {
    q: 'El primer paso de inducción es:',
    a: 'Verificar el caso base',
    w: ['Suponer la propiedad para n = k', 'Demostrar para k+1', 'Hallar la fórmula cerrada'],
  },
  {
    q: 'En inducción, la hipótesis inductiva supone:',
    a: 'La propiedad vale para n = k',
    w: ['La propiedad vale para n = k+1', 'La propiedad vale para todo n', 'La propiedad vale para n = 1'],
  },
  {
    q: 'El paso inductivo demuestra que:',
    a: 'Si vale para k, vale para k+1',
    w: ['Vale para k = 1', 'Vale para todo k par', 'Si vale para k+1, vale para k'],
  },
  {
    q: 'Σ(i=1 to 5) i =',
    a: '15',
    w: ['10', '20', '25'],
  },
  {
    q: 'Σ(i=1 to n) i =',
    a: 'n(n+1)/2',
    w: ['n²/2', 'n(n−1)/2', '(n+1)²/2'],
  },
  {
    q: 'Σ(i=1 to 4) i² =',
    a: '30',
    w: ['20', '25', '16'],
  },
  {
    q: 'Σ(i=1 to n) i² =',
    a: 'n(n+1)(2n+1)/6',
    w: ['n²(n+1)/2', 'n(n+1)/3', '(n+1)²/6'],
  },
  {
    q: 'Σ(i=1 to 3) 2i =',
    a: '12',
    w: ['6', '8', '10'],
  },
  {
    q: 'El caso base habitual en inducción es:',
    a: 'n = 1 (o n = 0)',
    w: ['n = k', 'n = ∞', 'n = k+1'],
  },
  {
    q: 'Σ(i=0 to 3) 1 =',
    a: '4',
    w: ['3', '0', '1'],
  },
  {
    q: 'Σ(i=1 to 100) i =',
    a: '5050',
    w: ['5000', '5100', '10000'],
  },
  {
    q: 'Si Σ(i=1 to k) i = k(k+1)/2, para el paso inductivo se debe probar:',
    a: 'Σ(i=1 to k+1) i = (k+1)(k+2)/2',
    w: ['Σ(i=1 to k) i = k²/2', 'Σ(i=1 to k−1) i = k(k−1)/2', 'Σ(i=1 to k) i² = k(k+1)/2'],
  },
  {
    q: 'Σ(i=1 to n) c = (c constante)',
    a: 'c·n',
    w: ['c', 'n', 'c+n'],
  },
  {
    q: 'La propiedad de linealidad de Σ dice que Σ(a·f(i)) =',
    a: 'a · Σf(i)',
    w: ['Σa · Σf(i)', 'a + Σf(i)', 'Σ(a + f(i))'],
  },
  {
    q: 'Σ(i=1 to 5) 3 =',
    a: '15',
    w: ['3', '5', '8'],
  },
  {
    q: 'Σ(i=1 to n) (2i−1) =',
    a: 'n²',
    w: ['n(n+1)', '2n−1', 'n(n−1)'],
  },
  {
    q: 'Inducción es un método válido para demostrar proposiciones sobre:',
    a: 'Números naturales',
    w: ['Números reales', 'Números complejos', 'Números irracionales'],
  },
  {
    q: 'Σ(i=0 to n) rⁱ = (para r ≠ 1)',
    a: '(rⁿ⁺¹ − 1)/(r − 1)',
    w: ['rⁿ/(r−1)', 'n·r', '(rⁿ − 1)/r'],
  },
  {
    q: 'Σ(i=1 to 4) (−1)ⁱ =',
    a: '0',
    w: ['1', '−1', '2'],
  },
  {
    q: '¿Qué sucede si el caso base es falso?',
    a: 'La demostración por inducción no es válida',
    w: ['El paso inductivo compensa', 'Se usa otro caso base', 'La propiedad es verdadera igual'],
  },
  {
    q: 'Σ(i=1 to 3) i³ =',
    a: '36',
    w: ['27', '18', '45'],
  },
  {
    q: 'Σ(i=1 to n) i³ =',
    a: '[n(n+1)/2]²',
    w: ['n³(n+1)/2', 'n²(n+1)²/2', 'n(n+1)(2n+1)/6'],
  },
  {
    q: 'Σ(i=1 to 6) i =',
    a: '21',
    w: ['15', '18', '28'],
  },
  {
    q: 'El principio de inducción se basa en la propiedad de los naturales llamada:',
    a: 'Buen orden (o principio del mínimo)',
    w: ['Densidad', 'Completitud', 'Arquimediana'],
  },
  {
    q: 'Σ(i=1 to n) 2ⁱ =',
    a: '2ⁿ⁺¹ − 2',
    w: ['2ⁿ − 1', '2ⁿ', '2ⁿ⁺¹'],
  },
  {
    q: 'En inducción completa, la hipótesis inductiva supone:',
    a: 'La propiedad vale para todo m ≤ k',
    w: ['Solo para m = k', 'Solo para m = k−1', 'Para m = k+1'],
  },
]

/* ------------------------------------------------------------------ */
/*  Módulo 3 – Demostraciones Aplicadas                               */
/* ------------------------------------------------------------------ */
const pool_dem: { q: string; a: string; w: string[] }[] = [
  {
    q: 'La suma de dos pares es:',
    a: 'Par',
    w: ['Impar', 'Primo', 'Indeterminada'],
  },
  {
    q: 'El producto de dos impares es:',
    a: 'Impar',
    w: ['Par', 'Primo', 'Indeterminado'],
  },
  {
    q: '√5 es:',
    a: 'Irracional',
    w: ['Racional', 'Entero', 'Natural'],
  },
  {
    q: 'Si a es múltiplo de 3, entonces a² es múltiplo de:',
    a: '9',
    w: ['3', '6', '12'],
  },
  {
    q: 'La suma de un racional y un irracional es:',
    a: 'Irracional',
    w: ['Racional', 'Entero', 'Puede ser racional o irracional'],
  },
  {
    q: 'La suma de dos impares es:',
    a: 'Par',
    w: ['Impar', 'Primo', 'Indeterminada'],
  },
  {
    q: 'El producto de un par y un impar es:',
    a: 'Par',
    w: ['Impar', 'Primo', 'Depende del valor'],
  },
  {
    q: 'Si n² es par, entonces n es:',
    a: 'Par',
    w: ['Impar', 'Primo', 'No se puede determinar'],
  },
  {
    q: '√2 es irracional. Esto se demuestra usualmente por:',
    a: 'Método del absurdo',
    w: ['Método directo', 'Inducción', 'Contraejemplo'],
  },
  {
    q: 'Si a | b y a | c, entonces a divide a:',
    a: 'b + c',
    w: ['Solo a b', 'Solo a c', 'b · c siempre'],
  },
  {
    q: 'La suma de tres consecutivos es divisible por:',
    a: '3',
    w: ['2', '5', '9'],
  },
  {
    q: 'El producto de dos racionales es:',
    a: 'Racional',
    w: ['Irracional', 'Entero', 'Puede ser irracional'],
  },
  {
    q: 'Si n es impar, n² es:',
    a: 'Impar',
    w: ['Par', 'Primo', 'Múltiplo de 4'],
  },
  {
    q: 'Para demostrar "si n² es múltiplo de 3, n es múltiplo de 3" se usa:',
    a: 'Método indirecto (contrarrecíproca)',
    w: ['Método directo', 'Inducción', 'Definición de primo'],
  },
  {
    q: 'El cuadrado de un número par tiene la forma:',
    a: '4k para algún entero k',
    w: ['2k+1', '3k', '2k'],
  },
  {
    q: 'n² − n es siempre:',
    a: 'Par (pues n²−n = n(n−1))',
    w: ['Impar', 'Primo', 'Múltiplo de 3'],
  },
  {
    q: 'El producto de dos irracionales es:',
    a: 'Puede ser racional o irracional',
    w: ['Siempre irracional', 'Siempre racional', 'Siempre entero'],
  },
  {
    q: 'Si a | b, entonces a | (b·c) para todo entero c:',
    a: 'Verdadero',
    w: ['Falso', 'Solo si c > 0', 'Solo si c es par'],
  },
  {
    q: '√(4) es:',
    a: 'Racional (vale 2)',
    w: ['Irracional', 'No existe', 'Complejo'],
  },
  {
    q: 'Si n es par, se escribe como:',
    a: 'n = 2k para algún entero k',
    w: ['n = 2k+1', 'n = k²', 'n = k/2'],
  },
  {
    q: 'Si n es impar, se escribe como:',
    a: 'n = 2k+1 para algún entero k',
    w: ['n = 2k', 'n = k²+1', 'n = k/2'],
  },
  {
    q: 'La suma de un par y un impar es:',
    a: 'Impar',
    w: ['Par', 'Primo', 'Depende de los valores'],
  },
  {
    q: '¿Es √3 racional?',
    a: 'No, es irracional',
    w: ['Sí, es racional', 'No se puede determinar', 'Es un entero'],
  },
  {
    q: 'Si a² + b² = 0 con a, b reales, entonces:',
    a: 'a = 0 y b = 0',
    w: ['a = b', 'a = −b', 'No se puede determinar'],
  },
  {
    q: 'n(n+1) es siempre divisible por:',
    a: '2',
    w: ['3', '4', '5'],
  },
  {
    q: 'Si 6 | n, entonces también:',
    a: '2 | n y 3 | n',
    w: ['Solo 2 | n', 'Solo 3 | n', '9 | n'],
  },
  {
    q: 'Para todo n natural, n³ − n es divisible por:',
    a: '6',
    w: ['3', '4', '5'],
  },
]

/* ================================================================== */
/*  Teoría – Métodos de Demostración                                   */
/* ================================================================== */

const theory_met: { t: string; body: string }[] = [
  {
    t: 'Estructura de una demostración',
    body:
      'Toda demostración formal tiene tres componentes:\n\n' +
      '• Hipótesis (H): lo que se supone verdadero.\n' +
      '• Tesis (T): lo que se quiere demostrar.\n' +
      '• Cuerpo (D): la cadena de razonamientos que conecta H con T.\n\n' +
      'La forma general de un teorema es H ⇒ T ("si H entonces T").',
  },
  {
    t: 'Método directo',
    body:
      'Se parte de la hipótesis H como verdadera y, mediante una cadena de implicaciones válidas, se llega a la tesis T.\n\n' +
      'Esquema: H ⇒ P₁ ⇒ P₂ ⇒ … ⇒ T\n\n' +
      'Ejemplo: "La suma de dos números impares es par".\n' +
      'Sean x = 2k + 1 e y = 2q + 1 (impares).\n' +
      'Entonces x + y = 2k + 1 + 2q + 1 = 2(k + q + 1), que es par. ∎',
  },
  {
    t: 'Método indirecto (contrarrecíproco)',
    body:
      'En lugar de demostrar H ⇒ T, se demuestra su contrarrecíproca ¬T ⇒ ¬H, que es lógicamente equivalente.\n\n' +
      'Esquema: suponer ¬T verdadera y deducir ¬H.\n\n' +
      'Ejemplo: "Si n² es par, entonces n es par".\n' +
      'Contrarrecíproca: "Si n es impar, entonces n² es impar".\n' +
      'Si n = 2k + 1, entonces n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, que es impar. ∎',
  },
  {
    t: 'Método del absurdo (reducción al absurdo)',
    body:
      'Se supone que la hipótesis H es verdadera y la tesis T es falsa (es decir, H ∧ ¬T). A partir de esa suposición se desarrollan deducciones hasta llegar a una contradicción de la forma r ∧ ¬r.\n\n' +
      'Al obtener la contradicción, se concluye que la suposición ¬T era incorrecta, y por lo tanto T es verdadera.\n\n' +
      'Ejemplo: "Si sumamos un múltiplo de 6 y un número impar, el resultado es impar".\n' +
      'Suponer lo contrario (el resultado es par) y deducir una contradicción con la hipótesis de que el sumando es impar. ∎',
  },
]

/* ================================================================== */
/*  Teoría – Inducción y Sumatoria                                     */
/* ================================================================== */

const theory_ind: { t: string; body: string }[] = [
  {
    t: 'Principio de Inducción Matemática',
    body:
      'Para demostrar que una propiedad P(n) vale para todo n ∈ ℕ, se siguen tres pasos:\n\n' +
      '1. Caso base: verificar que P(1) (o P(n₀)) es verdadera.\n' +
      '2. Hipótesis inductiva: suponer que P(k) es verdadera para un k arbitrario.\n' +
      '3. Paso inductivo: demostrar que P(k + 1) es verdadera usando la hipótesis inductiva.\n\n' +
      'Si los tres pasos se cumplen, entonces P(n) es verdadera para todo n ≥ n₀.',
  },
  {
    t: 'Ejemplo de inducción',
    body:
      'Demostrar: 1 + 2 + … + n = n(n + 1)/2.\n\n' +
      'Caso base (n = 1): 1 = 1·2/2 = 1. ✓\n\n' +
      'Hipótesis inductiva: suponer 1 + 2 + … + k = k(k + 1)/2.\n\n' +
      'Paso inductivo: sumar (k + 1) a ambos lados:\n' +
      '1 + 2 + … + k + (k + 1) = k(k + 1)/2 + (k + 1)\n' +
      '= (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2. ∎',
  },
  {
    t: 'Notación de sumatoria (Σ)',
    body:
      'El símbolo Σ (sigma) representa una suma abreviada:\n\n' +
      'Σ(i = 1 hasta n) aᵢ = a₁ + a₂ + … + aₙ\n\n' +
      '• i es el índice de la sumatoria.\n' +
      '• El límite inferior (1) indica dónde comienza.\n' +
      '• El límite superior (n) indica dónde termina.',
  },
  {
    t: 'Propiedades y fórmulas de sumatoria',
    body:
      'Propiedades fundamentales:\n' +
      '• Σ(c · aᵢ) = c · Σ(aᵢ)  (constante que sale de la suma)\n' +
      '• Σ(aᵢ + bᵢ) = Σ(aᵢ) + Σ(bᵢ)  (la suma se distribuye)\n\n' +
      'Fórmulas útiles:\n' +
      '• Σ(i = 1 hasta n) i = n(n + 1)/2\n' +
      '• Σ(i = 1 hasta n) i² = n(n + 1)(2n + 1)/6\n' +
      '• Σ(i = 1 hasta n) i³ = [n(n + 1)/2]²\n' +
      '• Σ(i = 1 hasta n) c = c · n',
  },
]

/* ================================================================== */
/*  Teoría – Demostraciones Aplicadas                                  */
/* ================================================================== */

const theory_dem: { t: string; body: string }[] = [
  {
    t: 'Paridad de números enteros',
    body:
      'Definiciones fundamentales:\n\n' +
      '• Número par: n = 2k para algún k ∈ ℤ.\n' +
      '• Número impar: n = 2k + 1 para algún k ∈ ℤ.\n' +
      '• Múltiplo de m: n = m·k para algún k ∈ ℤ.',
  },
  {
    t: 'Resultados clásicos de paridad',
    body:
      'Estas propiedades se demuestran usando las definiciones de par e impar:\n\n' +
      '• Par + par = par:  2k + 2q = 2(k + q).\n' +
      '• Impar + impar = par:  (2k + 1) + (2q + 1) = 2(k + q + 1).\n' +
      '• Par + impar = impar:  2k + (2q + 1) = 2(k + q) + 1.\n' +
      '• Par × cualquier entero = par:  2k · n = 2(kn).\n' +
      '• Impar × impar = impar:  (2k + 1)(2q + 1) = 2(2kq + k + q) + 1.',
  },
  {
    t: 'Irracionalidad de √2 (demostración por absurdo)',
    body:
      'Suponer que √2 es racional, es decir √2 = p/q con p, q ∈ ℤ, q ≠ 0 y fracción irreducible.\n\n' +
      'Entonces 2 = p²/q², luego p² = 2q². Esto implica que p² es par, y por lo tanto p es par (p = 2k).\n\n' +
      'Sustituyendo: (2k)² = 2q² → 4k² = 2q² → q² = 2k². Entonces q² es par, y q es par.\n\n' +
      'Contradicción: p y q son ambos pares, pero la fracción era irreducible. Por lo tanto √2 es irracional. ∎\n\n' +
      'El mismo método funciona para demostrar la irracionalidad de √5, √3, etc.',
  },
  {
    t: 'Divisibilidad y otras demostraciones',
    body:
      'Propiedad: si a | b y a | c, entonces a | (b + c).\n' +
      'Demostración: si b = a·k y c = a·m, entonces b + c = a·(k + m), luego a | (b + c). ∎\n\n' +
      'Propiedad: racional + irracional = irracional.\n' +
      'Demostración por absurdo: si r es racional y α es irracional, suponer r + α = s (racional).\n' +
      'Entonces α = s − r, diferencia de racionales, sería racional. Contradicción. ∎',
  },
]

/* ================================================================== */
export const UNIT4: Unit = {
  id: 'u4',
  title: 'METODOS DE DEMOSTRACION',
  color: '#a05050',
  modules: [
    { id: 'met', title: 'Métodos de Demostración', icon: 'H⇒T', theory: theory_met, pool: pool_met },
    { id: 'ind', title: 'Inducción y Sumatoria', icon: 'Σ', theory: theory_ind, pool: pool_ind },
    { id: 'dem', title: 'Demostraciones Aplicadas', icon: '∴', theory: theory_dem, pool: pool_dem },
  ],
}
