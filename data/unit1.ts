import type { Unit } from '@/types'

/* ================================================================== */
/*  Módulo 1 – Proposiciones y Conectivos                             */
/* ================================================================== */

const pool_prop = [
  // Identificación de conectivos
  {
    q: '¿Cuál es el conector lógico principal de "p ∧ q"?',
    a: 'Conjunción',
    w: ['Disyunción', 'Implicación', 'Negación'],
  },
  {
    q: '¿Cuál es el conector lógico principal de "p ∨ q"?',
    a: 'Disyunción',
    w: ['Conjunción', 'Bicondicional', 'Negación'],
  },
  {
    q: '¿Cuál es el conector lógico principal de "p ⇒ q"?',
    a: 'Implicación (condicional)',
    w: ['Bicondicional', 'Conjunción', 'Disyunción exclusiva'],
  },
  {
    q: '¿Cuál es el conector lógico principal de "p ⇔ q"?',
    a: 'Bicondicional',
    w: ['Implicación', 'Conjunción', 'Disyunción'],
  },
  {
    q: '¿Cuál es el conector lógico principal de "¬p"?',
    a: 'Negación',
    w: ['Conjunción', 'Disyunción', 'Implicación'],
  },
  {
    q: '¿Cuál es el conector lógico principal de "p ⊻ q"?',
    a: 'Disyunción exclusiva',
    w: ['Disyunción inclusiva', 'Conjunción', 'Bicondicional'],
  },
  {
    q: 'El símbolo "∧" representa:',
    a: 'La conjunción (y)',
    w: ['La disyunción (o)', 'La negación (no)', 'La implicación (si...entonces)'],
  },
  {
    q: 'El símbolo "∨" representa:',
    a: 'La disyunción (o)',
    w: ['La conjunción (y)', 'La implicación', 'El bicondicional'],
  },

  // Proposiciones simples vs compuestas
  {
    q: '¿Cuál de las siguientes es una proposición simple?',
    a: 'El número 5 es primo',
    w: ['5 es primo y 4 es par', 'Si llueve entonces hay nubes', 'No es cierto que 3 sea par'],
  },
  {
    q: '¿Cuál de las siguientes es una proposición compuesta?',
    a: 'Llueve y hace frío',
    w: ['El sol es una estrella', 'La Tierra es redonda', '2 + 2 = 4'],
  },
  {
    q: '¿Cuál de las siguientes NO es una proposición?',
    a: '¿Qué hora es?',
    w: ['2 es par', 'La luna es un planeta', 'Buenos Aires es capital de Argentina'],
  },
  {
    q: 'Una proposición es una oración que:',
    a: 'Puede ser verdadera o falsa, pero no ambas',
    w: ['Siempre es verdadera', 'Expresa un deseo', 'Es una pregunta'],
  },

  // Valores de verdad de conectivos
  {
    q: 'La negación de una proposición verdadera es:',
    a: 'Falsa',
    w: ['Verdadera', 'Indeterminada', 'Depende del contexto'],
  },
  {
    q: 'p ∧ q es verdadera cuando:',
    a: 'Ambas son verdaderas',
    w: ['Al menos una es verdadera', 'Ambas son falsas', 'Solo una es verdadera'],
  },
  {
    q: 'p ∨ q es falsa cuando:',
    a: 'Ambas son falsas',
    w: ['Ambas son verdaderas', 'Al menos una es falsa', 'Solo una es falsa'],
  },
  {
    q: 'p ⇒ q es falsa únicamente cuando:',
    a: 'p es verdadera y q es falsa',
    w: ['p es falsa y q es verdadera', 'Ambas son falsas', 'Ambas son verdaderas'],
  },
  {
    q: 'p ⇔ q es verdadera cuando:',
    a: 'Ambas tienen el mismo valor de verdad',
    w: ['Ambas son verdaderas solamente', 'Al menos una es verdadera', 'Tienen distinto valor de verdad'],
  },
  {
    q: 'El conector ⊻ (disyunción exclusiva) es V cuando:',
    a: 'Exactamente una proposición es V',
    w: ['Ambas son V', 'Ambas son F', 'Al menos una es V'],
  },
  {
    q: 'Si p es falsa, entonces p ⇒ q es:',
    a: 'Verdadera (sin importar q)',
    w: ['Falsa', 'Depende de q', 'Indeterminada'],
  },
  {
    q: '¬(¬p) es equivalente a:',
    a: 'p',
    w: ['¬p', 'p ∧ q', 'V'],
  },

  // Recíproca, contraria, contrarrecíproca
  {
    q: '¿Cuál es la recíproca de p ⇒ q?',
    a: 'q ⇒ p',
    w: ['¬p ⇒ ¬q', '¬q ⇒ ¬p', 'p ⇔ q'],
  },
  {
    q: '¿Cuál es la contrarrecíproca de p ⇒ q?',
    a: '¬q ⇒ ¬p',
    w: ['q ⇒ p', '¬p ⇒ ¬q', 'p ⇔ q'],
  },
  {
    q: '¿Cuál es la contraria (inversa) de p ⇒ q?',
    a: '¬p ⇒ ¬q',
    w: ['q ⇒ p', '¬q ⇒ ¬p', 'p ∧ ¬q'],
  },
  {
    q: 'La contrarrecíproca de una implicación es siempre:',
    a: 'Lógicamente equivalente a la implicación original',
    w: ['Lógicamente equivalente a la recíproca', 'Una contradicción', 'Una tautología'],
  },
  {
    q: 'En la implicación p ⇒ q, "p" se llama:',
    a: 'Antecedente (o hipótesis)',
    w: ['Consecuente (o tesis)', 'Negación', 'Bicondicional'],
  },
  {
    q: 'En la implicación p ⇒ q, "q" se llama:',
    a: 'Consecuente (o tesis)',
    w: ['Antecedente (o hipótesis)', 'Conjunción', 'Premisa'],
  },
  {
    q: '¿Cuántos conectivos lógicos tiene "(p ∧ q) ⇒ r"?',
    a: '2',
    w: ['1', '3', '4'],
  },
  {
    q: '¿Cuál es el conector principal de "(p ∨ q) ⇒ (r ∧ s)"?',
    a: '⇒ (implicación)',
    w: ['∨ (disyunción)', '∧ (conjunción)', '¬ (negación)'],
  },
]

/* ================================================================== */
/*  Módulo 2 – Tablas de Verdad                                       */
/* ================================================================== */

const pool_tv = [
  // Evaluación con valores dados
  {
    q: 'Si p=V y q=F, ¿cuánto vale p ⇒ q?',
    a: 'F',
    w: ['V', 'No se puede determinar', 'Depende de r'],
  },
  {
    q: 'Si p=V y q=V, ¿cuánto vale p ⇒ q?',
    a: 'V',
    w: ['F', 'Indeterminado', 'Depende del contexto'],
  },
  {
    q: 'Si p=F y q=V, ¿cuánto vale p ⇒ q?',
    a: 'V',
    w: ['F', 'Indeterminado', 'No existe'],
  },
  {
    q: 'Si p=F y q=F, ¿cuánto vale p ⇒ q?',
    a: 'V',
    w: ['F', 'Indeterminado', 'Depende de la proposición'],
  },
  {
    q: 'Si p=V y q=F, ¿cuánto vale p ∧ q?',
    a: 'F',
    w: ['V', 'Depende de r', 'Indeterminado'],
  },
  {
    q: 'Si p=V y q=F, ¿cuánto vale p ∨ q?',
    a: 'V',
    w: ['F', 'Indeterminado', 'Depende de r'],
  },
  {
    q: 'Si p=V y q=F, ¿cuánto vale p ⇔ q?',
    a: 'F',
    w: ['V', 'Indeterminado', 'No se puede evaluar'],
  },
  {
    q: 'Si p=V y q=V, ¿cuánto vale p ⇔ q?',
    a: 'V',
    w: ['F', 'Depende del conector', 'Indeterminado'],
  },
  {
    q: 'Si p=V y q=F, ¿cuánto vale p ⊻ q?',
    a: 'V',
    w: ['F', 'Indeterminado', 'No existe ese conector'],
  },
  {
    q: 'Si p=V y q=V, ¿cuánto vale p ⊻ q?',
    a: 'F',
    w: ['V', 'Indeterminado', 'Depende del contexto'],
  },

  // Evaluación de expresiones compuestas
  {
    q: 'Si p=V, q=F, r=V, ¿cuánto vale (p ∧ q) ∨ r?',
    a: 'V',
    w: ['F', 'Indeterminado', 'Depende del orden'],
  },
  {
    q: 'Si p=V, q=F, ¿cuánto vale ¬(p ∧ q)?',
    a: 'V',
    w: ['F', 'Depende de r', 'Indeterminado'],
  },
  {
    q: 'Si p=V, q=F, ¿cuánto vale ¬p ∨ q?',
    a: 'F',
    w: ['V', 'Indeterminado', 'No se puede calcular'],
  },
  {
    q: 'Si p=F, q=V, ¿cuánto vale ¬p ∧ q?',
    a: 'V',
    w: ['F', 'Indeterminado', 'Depende de ¬q'],
  },
  {
    q: 'Si p=V, q=V, r=F, ¿cuánto vale (p ⇒ q) ∧ r?',
    a: 'F',
    w: ['V', 'Indeterminado', 'Depende de p'],
  },
  {
    q: 'Si p=F, q=F, ¿cuánto vale p ∨ (¬q)?',
    a: 'V',
    w: ['F', 'Indeterminado', 'No se puede evaluar'],
  },
  {
    q: 'Si p=V, q=F, ¿cuánto vale (p ⇒ q) ∧ p?',
    a: 'F',
    w: ['V', 'Indeterminado', 'Depende de r'],
  },

  // Tautologías, contradicciones, contingencias
  {
    q: 'p ∨ ¬p es una:',
    a: 'Tautología',
    w: ['Contradicción', 'Contingencia', 'Proposición simple'],
  },
  {
    q: 'p ∧ ¬p es una:',
    a: 'Contradicción',
    w: ['Tautología', 'Contingencia', 'Equivalencia'],
  },
  {
    q: 'Una tautología es una proposición que es:',
    a: 'Siempre verdadera',
    w: ['Siempre falsa', 'A veces verdadera y a veces falsa', 'Indeterminada'],
  },
  {
    q: 'Una contradicción es una proposición que es:',
    a: 'Siempre falsa',
    w: ['Siempre verdadera', 'A veces verdadera y a veces falsa', 'Indefinida'],
  },
  {
    q: 'Una contingencia es una proposición que:',
    a: 'Es verdadera para algunos valores y falsa para otros',
    w: ['Es siempre verdadera', 'Es siempre falsa', 'No tiene valor de verdad'],
  },
  {
    q: '(p ⇒ q) ∨ (q ⇒ p) es una:',
    a: 'Tautología',
    w: ['Contradicción', 'Contingencia', 'Equivalencia lógica'],
  },
  {
    q: '¿Cuántas filas tiene la tabla de verdad de una proposición con 2 variables?',
    a: '4',
    w: ['2', '8', '16'],
  },
  {
    q: '¿Cuántas filas tiene la tabla de verdad de una proposición con 3 variables?',
    a: '8',
    w: ['3', '6', '16'],
  },
  {
    q: '¿Cuántas filas tiene la tabla de verdad de una proposición con n variables?',
    a: '2ⁿ',
    w: ['n²', '2n', 'n!'],
  },
  {
    q: 'p ⇒ (p ∨ q) es una:',
    a: 'Tautología',
    w: ['Contradicción', 'Contingencia', 'Depende de p y q'],
  },
  {
    q: '¬(p ⇒ q) es lógicamente equivalente a:',
    a: 'p ∧ ¬q',
    w: ['¬p ∨ q', '¬p ∧ q', 'p ∨ ¬q'],
  },
  {
    q: 'p ⇒ q es lógicamente equivalente a:',
    a: '¬p ∨ q',
    w: ['p ∨ ¬q', '¬p ∧ q', 'p ∧ ¬q'],
  },
]

/* ================================================================== */
/*  Módulo 3 – Leyes y Cuantificadores                                */
/* ================================================================== */

const pool_leyes = [
  // Leyes de De Morgan
  {
    q: '¬(p ∧ q) es equivalente a:',
    a: '¬p ∨ ¬q',
    w: ['¬p ∧ ¬q', 'p ∨ q', '¬(p ∨ q)'],
  },
  {
    q: '¬(p ∨ q) es equivalente a:',
    a: '¬p ∧ ¬q',
    w: ['¬p ∨ ¬q', 'p ∧ q', '¬(p ∧ q)'],
  },
  {
    q: '¿Qué ley lógica establece que ¬(p ∧ q) ≡ ¬p ∨ ¬q?',
    a: 'Ley de De Morgan',
    w: ['Ley de absorción', 'Ley distributiva', 'Ley de idempotencia'],
  },

  // Idempotencia
  {
    q: 'p ∨ p es equivalente a:',
    a: 'p',
    w: ['p ∧ p', 'V', 'F'],
  },
  {
    q: 'p ∧ p es equivalente a:',
    a: 'p',
    w: ['p ∨ p', 'V', '¬p'],
  },
  {
    q: '¿Qué ley establece que p ∨ p ≡ p?',
    a: 'Idempotencia',
    w: ['Absorción', 'Doble negación', 'Conmutatividad'],
  },

  // Absorción
  {
    q: 'p ∨ (p ∧ q) es equivalente a:',
    a: 'p',
    w: ['q', 'p ∧ q', 'p ∨ q'],
  },
  {
    q: 'p ∧ (p ∨ q) es equivalente a:',
    a: 'p',
    w: ['q', 'p ∨ q', 'p ∧ q'],
  },
  {
    q: '¿Qué ley establece que p ∨ (p ∧ q) ≡ p?',
    a: 'Absorción',
    w: ['Idempotencia', 'Distribución', 'De Morgan'],
  },

  // Doble negación
  {
    q: '¬(¬p) es equivalente a:',
    a: 'p',
    w: ['¬p', 'F', 'V'],
  },
  {
    q: '¿Qué ley establece que ¬(¬p) ≡ p?',
    a: 'Doble negación (involución)',
    w: ['De Morgan', 'Idempotencia', 'Complemento'],
  },

  // Distributiva
  {
    q: 'p ∧ (q ∨ r) es equivalente a:',
    a: '(p ∧ q) ∨ (p ∧ r)',
    w: ['(p ∨ q) ∧ (p ∨ r)', 'p ∧ q ∧ r', '(p ∧ q) ∨ r'],
  },
  {
    q: 'p ∨ (q ∧ r) es equivalente a:',
    a: '(p ∨ q) ∧ (p ∨ r)',
    w: ['(p ∧ q) ∨ (p ∧ r)', 'p ∨ q ∨ r', '(p ∨ q) ∧ r'],
  },
  {
    q: '¿Qué ley establece que p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)?',
    a: 'Ley distributiva',
    w: ['Ley asociativa', 'Ley de De Morgan', 'Ley de absorción'],
  },

  // Conmutatividad y asociatividad
  {
    q: '¿Qué ley establece que p ∧ q ≡ q ∧ p?',
    a: 'Conmutatividad',
    w: ['Asociatividad', 'Idempotencia', 'Absorción'],
  },
  {
    q: '¿Qué ley establece que (p ∧ q) ∧ r ≡ p ∧ (q ∧ r)?',
    a: 'Asociatividad',
    w: ['Conmutatividad', 'Distributividad', 'De Morgan'],
  },

  // Elementos neutros y complemento
  {
    q: 'p ∧ V es equivalente a:',
    a: 'p',
    w: ['V', 'F', '¬p'],
  },
  {
    q: 'p ∨ F es equivalente a:',
    a: 'p',
    w: ['F', 'V', '¬p'],
  },
  {
    q: 'p ∧ F es equivalente a:',
    a: 'F',
    w: ['p', 'V', '¬p'],
  },
  {
    q: 'p ∨ V es equivalente a:',
    a: 'V',
    w: ['p', 'F', '¬p'],
  },
  {
    q: 'p ∧ ¬p es equivalente a:',
    a: 'F (contradicción)',
    w: ['V', 'p', '¬p'],
  },
  {
    q: 'p ∨ ¬p es equivalente a:',
    a: 'V (tautología)',
    w: ['F', 'p', '¬p'],
  },

  // Cuantificadores
  {
    q: 'El símbolo ∀ se lee como:',
    a: 'Para todo',
    w: ['Existe', 'Para ningún', 'Existe un único'],
  },
  {
    q: 'El símbolo ∃ se lee como:',
    a: 'Existe (al menos uno)',
    w: ['Para todo', 'No existe', 'Existe exactamente uno'],
  },
  {
    q: 'La negación de ∀x: P(x) es:',
    a: '∃x: ¬P(x)',
    w: ['∀x: ¬P(x)', '¬∀x: ¬P(x)', '∃x: P(x)'],
  },
  {
    q: 'La negación de ∃x: P(x) es:',
    a: '∀x: ¬P(x)',
    w: ['∃x: ¬P(x)', '¬∃x: ¬P(x)', '∀x: P(x)'],
  },
  {
    q: '¬(∀x: P(x) ⇒ Q(x)) es equivalente a:',
    a: '∃x: P(x) ∧ ¬Q(x)',
    w: ['∀x: ¬P(x) ⇒ ¬Q(x)', '∃x: ¬P(x) ∨ Q(x)', '∀x: P(x) ∧ ¬Q(x)'],
  },
  {
    q: '"Todos los gatos son negros" se formaliza como:',
    a: '∀x: Gato(x) ⇒ Negro(x)',
    w: ['∀x: Gato(x) ∧ Negro(x)', '∃x: Gato(x) ⇒ Negro(x)', '∃x: Gato(x) ∧ Negro(x)'],
  },
  {
    q: '"Existe un número par mayor que 2" se formaliza usando:',
    a: '∃ (cuantificador existencial)',
    w: ['∀ (cuantificador universal)', 'Ningún cuantificador', '¬∀ (negación del universal)'],
  },
  {
    q: '¬(∃x: P(x) ∧ Q(x)) es equivalente a:',
    a: '∀x: ¬P(x) ∨ ¬Q(x)',
    w: ['∃x: ¬P(x) ∧ ¬Q(x)', '∀x: P(x) ∨ Q(x)', '∃x: ¬P(x) ∨ ¬Q(x)'],
  },
]

/* ================================================================== */
/*  Teoría – Proposiciones y Conectivos                                */
/* ================================================================== */

const theory_prop: { t: string; body: string }[] = [
  {
    t: '¿Qué es una proposición?',
    body:
      'Una proposición es un enunciado declarativo que puede ser verdadero (V) o falso (F), pero no ambos a la vez.\n\n' +
      'Ejemplos de proposiciones:\n' +
      '• "El número 5 es primo" → V\n' +
      '• "La Luna es un planeta" → F\n\n' +
      'NO son proposiciones:\n' +
      '• "¿Qué hora es?" (pregunta)\n' +
      '• "¡Cierra la puerta!" (orden)\n' +
      '• "x + 2 = 5" (depende del valor de x)',
  },
  {
    t: 'Proposiciones simples y compuestas',
    body:
      'Una proposición simple no contiene conectivos lógicos. Se representa con letras minúsculas: p, q, r, …\n\n' +
      'Ejemplo: p = "Hoy llueve"\n\n' +
      'Una proposición compuesta se forma al unir proposiciones simples mediante conectivos lógicos.\n\n' +
      'Ejemplo: "Hoy llueve y hace frío" → p ∧ q',
  },
  {
    t: 'Conectivos lógicos',
    body:
      'Los conectivos lógicos permiten formar proposiciones compuestas:\n\n' +
      '• Negación (¬p): invierte el valor de verdad. Si p es V, ¬p es F y viceversa.\n\n' +
      '• Conjunción (p ∧ q): es V solo si ambas proposiciones son V.\n\n' +
      '• Disyunción inclusiva (p ∨ q): es F solo si ambas proposiciones son F.\n\n' +
      '• Disyunción exclusiva (p ⊻ q): es V cuando exactamente una de las dos es V.\n\n' +
      '• Condicional (p ⇒ q): es F únicamente cuando p es V y q es F. Se lee "si p entonces q".\n\n' +
      '• Bicondicional (p ⇔ q): es V cuando ambas proposiciones tienen el mismo valor de verdad. Se lee "p si y solo si q".',
  },
  {
    t: 'Recíproca, Contraria y Contrarrecíproca',
    body:
      'Dada una implicación p ⇒ q, se definen tres proposiciones relacionadas:\n\n' +
      '• Recíproca: q ⇒ p (se intercambian antecedente y consecuente).\n\n' +
      '• Contraria (inversa): ¬p ⇒ ¬q (se niegan ambas).\n\n' +
      '• Contrarrecíproca: ¬q ⇒ ¬p (se intercambian y se niegan).\n\n' +
      'Dato importante: la contrarrecíproca es siempre lógicamente equivalente a la implicación original.\n' +
      'Es decir: p ⇒ q ≡ ¬q ⇒ ¬p.',
  },
]

/* ================================================================== */
/*  Teoría – Tablas de Verdad                                          */
/* ================================================================== */

const theory_tv: { t: string; body: string }[] = [
  {
    t: '¿Qué es una tabla de verdad?',
    body:
      'Una tabla de verdad es una herramienta que muestra todos los posibles valores de verdad de una proposición compuesta, ' +
      'según los valores de sus variables.\n\n' +
      'Si la proposición tiene n variables, la tabla tendrá 2ⁿ filas.\n' +
      '• 1 variable → 2 filas\n' +
      '• 2 variables → 4 filas\n' +
      '• 3 variables → 8 filas\n' +
      '• 4 variables → 16 filas',
  },
  {
    t: 'Cómo construir una tabla de verdad',
    body:
      'Paso 1: Identificar las variables (p, q, r, …).\n' +
      'Paso 2: Crear las 2ⁿ filas con todas las combinaciones de V y F.\n' +
      'Paso 3: Evaluar las sub-expresiones de adentro hacia afuera.\n' +
      'Paso 4: Calcular el valor final de la proposición compuesta.\n\n' +
      'Ejemplo para p ⇒ q:\n' +
      '  p | q | p ⇒ q\n' +
      '  V | V |   V\n' +
      '  V | F |   F\n' +
      '  F | V |   V\n' +
      '  F | F |   V\n\n' +
      'Recordar: p ⇒ q solo es F cuando p es V y q es F.',
  },
  {
    t: 'Tautología, Contradicción y Contingencia',
    body:
      'Según los resultados de la tabla de verdad, una proposición compuesta se clasifica en:\n\n' +
      '• Tautología: la columna final tiene V en todas las filas. Siempre es verdadera sin importar los valores de las variables.\n' +
      '  Ejemplo: p ∨ ¬p es siempre V.\n\n' +
      '• Contradicción: la columna final tiene F en todas las filas. Siempre es falsa.\n' +
      '  Ejemplo: p ∧ ¬p es siempre F.\n\n' +
      '• Contingencia: la columna final tiene tanto V como F. Su valor depende de las variables.\n' +
      '  Ejemplo: p ∧ q es V solo cuando ambas son V.',
  },
]

/* ================================================================== */
/*  Teoría – Leyes y Cuantificadores                                   */
/* ================================================================== */

const theory_leyes: { t: string; body: string }[] = [
  {
    t: 'Leyes de De Morgan',
    body:
      'Estas leyes permiten distribuir la negación sobre conjunciones y disyunciones:\n\n' +
      '• ¬(p ∧ q) ≡ ¬p ∨ ¬q\n' +
      '  "La negación de una conjunción es la disyunción de las negaciones."\n\n' +
      '• ¬(p ∨ q) ≡ ¬p ∧ ¬q\n' +
      '  "La negación de una disyunción es la conjunción de las negaciones."\n\n' +
      'Ejemplo: ¬(Llueve ∧ Hace frío) ≡ No llueve ∨ No hace frío.',
  },
  {
    t: 'Doble negación e Idempotencia',
    body:
      'Doble negación (involución):\n' +
      '• ¬(¬p) ≡ p\n' +
      '  Negar dos veces devuelve el valor original.\n\n' +
      'Idempotencia:\n' +
      '• p ∧ p ≡ p\n' +
      '• p ∨ p ≡ p\n' +
      '  Repetir la misma proposición con ∧ o ∨ no cambia su valor.',
  },
  {
    t: 'Absorción',
    body:
      'Las leyes de absorción simplifican expresiones donde una variable "absorbe" a la otra:\n\n' +
      '• p ∧ (p ∨ q) ≡ p\n' +
      '• p ∨ (p ∧ q) ≡ p\n\n' +
      'Ejemplo: si p = "Estudio" y q = "Apruebo":\n' +
      '  "Estudio y (Estudio o Apruebo)" se simplifica a "Estudio".',
  },
  {
    t: 'Conmutativa, Asociativa y Distributiva',
    body:
      'Conmutativa: el orden no altera el resultado.\n' +
      '• p ∧ q ≡ q ∧ p\n' +
      '• p ∨ q ≡ q ∨ p\n\n' +
      'Asociativa: la agrupación no altera el resultado.\n' +
      '• (p ∧ q) ∧ r ≡ p ∧ (q ∧ r)\n' +
      '• (p ∨ q) ∨ r ≡ p ∨ (q ∨ r)\n\n' +
      'Distributiva: permite distribuir un conectivo sobre otro.\n' +
      '• p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)\n' +
      '• p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)',
  },
  {
    t: 'Elementos neutros y Complemento',
    body:
      'Elementos neutros:\n' +
      '• p ∧ V ≡ p  (V es neutro de la conjunción)\n' +
      '• p ∨ F ≡ p  (F es neutro de la disyunción)\n\n' +
      'Elementos dominantes:\n' +
      '• p ∧ F ≡ F\n' +
      '• p ∨ V ≡ V\n\n' +
      'Complemento:\n' +
      '• p ∧ ¬p ≡ F  (contradicción)\n' +
      '• p ∨ ¬p ≡ V  (tautología)',
  },
  {
    t: 'Cuantificadores',
    body:
      'Los cuantificadores se usan para expresar proposiciones sobre conjuntos de elementos.\n\n' +
      '• Cuantificador universal (∀): "Para todo x se cumple P(x)".\n' +
      '  Ejemplo: ∀x: (x es par ⇒ x es divisible por 2)\n\n' +
      '• Cuantificador existencial (∃): "Existe al menos un x tal que P(x)".\n' +
      '  Ejemplo: ∃x: (x es primo ∧ x es par)  → se cumple con x = 2.\n\n' +
      'Negación de cuantificadores:\n' +
      '• ¬(∀x: P(x)) ≡ ∃x: ¬P(x)\n' +
      '  "No todos cumplen P" equivale a "existe alguno que no cumple P".\n\n' +
      '• ¬(∃x: P(x)) ≡ ∀x: ¬P(x)\n' +
      '  "No existe ninguno que cumpla P" equivale a "todos no cumplen P".',
  },
]

/* ================================================================== */
/*  Unidad 1 — Lógica Proposicional                                   */
/* ================================================================== */

export const UNIT1: Unit = {
  id: 'u1',
  title: 'LOGICA PROPOSICIONAL',
  color: '#c04040',
  modules: [
    { id: 'prop', title: 'Proposiciones y Conectivos', icon: '∧', theory: theory_prop, pool: pool_prop },
    { id: 'tv', title: 'Tablas de Verdad', icon: 'T/F', theory: theory_tv, pool: pool_tv },
    { id: 'leyes', title: 'Leyes y Cuantificadores', icon: '∀', theory: theory_leyes, pool: pool_leyes },
  ],
}
