/* ------------------------------------------------------------------ */
/*  Core types for MathLabs                                           */
/* ------------------------------------------------------------------ */

/** A single generic question: question text + correct answer + wrong answers */
export interface GenericQuestion {
  q: string
  a: string
  w: string[]
}

export type QuestionAny = GenericQuestion

export interface TheorySection {
  t: string
  body: string
}

export interface Module {
  id: string
  title: string
  icon: string
  theory: TheorySection[]
  pool: QuestionAny[]
}

export interface Unit {
  id: string
  title: string
  color: string
  modules: Module[]
}

export interface AnswerRecord {
  q: QuestionAny
  userAns: string
  correct: boolean
  correctAns: string
}

export interface ModuleProgress {
  rounds: [boolean, boolean, boolean]
  scores: [number, number, number]
}

export type GameProgress = Record<string, ModuleProgress>
