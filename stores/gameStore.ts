import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { UNITS } from '@/data/units'
import type {
  Module,
  Unit,
  QuestionAny,
  AnswerRecord,
  GameProgress,
  ModuleProgress,
} from '@/types'
import { pick, makeOpts } from '@/lib/quizUtils'

/* ------------------------------------------------------------------ */
/*  State shape                                                        */
/* ------------------------------------------------------------------ */

interface GameState {
  view:
    | 'splash'
    | 'units'
    | 'home'
    | 'theory'
    | 'practice'
    | 'roundResults'
    | 'moduleResults'
    | 'review'
  ui: number
  mi: number
  round: number
  qi: number
  qs: QuestionAny[]
  answers: AnswerRecord[]
  score: number
  xp: number
  streak: number
  bestStreak: number
  progress: GameProgress
  currentCorrect: string
  currentOpts: string[]

  /* Actions */
  dismissSplash: () => void
  goUnits: () => void
  openUnit: (i: number) => void
  goHome: () => void
  openModule: (i: number) => void
  backToTheory: () => void
  beginPractice: () => void
  startRound: () => void
  recordAnswer: (userAns: string, correct: boolean, correctAns: string) => void
  showRoundResults: () => void
  finishModule: () => void
  resetModule: () => void
  startReview: () => void
  setIndices: (ui: number, mi: number) => void
  getP: (id: string) => ModuleProgress
  cntDone: () => number
  totalMods: () => number
  unitDone: (unitIdx: number) => number
  curMod: () => Module
}

/* ------------------------------------------------------------------ */
/*  Store                                                              */
/* ------------------------------------------------------------------ */

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      view: 'splash',
      ui: 0,
      mi: 0,
      round: 0,
      qi: 0,
      qs: [],
      answers: [],
      score: 0,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      progress: {},
      currentCorrect: '',
      currentOpts: [],

      dismissSplash: () => set({ view: 'units' }),
      goUnits: () => set({ view: 'units', round: 0 }),
      openUnit: (i) => set({ ui: i, view: 'home', round: 0 }),
      goHome: () => set({ view: 'home', round: 0 }),
      openModule: (i) => set({ mi: i, view: 'theory', round: 0 }),
      backToTheory: () => set({ view: 'theory' }),
      setIndices: (ui, mi) => set({ ui, mi }),

      beginPractice: () => {
        const s = get()
        const mod = UNITS[s.ui].modules[s.mi]
        const p = s.getP(mod.id)
        const nr = p.rounds.indexOf(false)
        set({ round: nr >= 0 ? nr : 0, view: 'practice', answers: [], qi: 0 })
        get().startRound()
      },

      startRound: () => {
        const s = get()
        const round = s.round + 1
        const mod = UNITS[s.ui].modules[s.mi]
        const qs = pick(mod.pool, Math.min(5, mod.pool.length))
        set({ round, qs, qi: 0, answers: [], view: 'practice' })
      },

      recordAnswer: (userAns, correct, correctAns) => {
        const s = get()
        const answer: AnswerRecord = {
          q: s.qs[s.qi],
          userAns,
          correct,
          correctAns,
        }
        let streak = correct ? s.streak + 1 : 0
        let bestStreak = streak > s.bestStreak ? streak : s.bestStreak
        let xp = s.xp
        if (correct) {
          xp += 10 + (streak >= 3 ? 5 : 0)
        }
        set({
          answers: [...s.answers, answer],
          streak,
          bestStreak,
          xp,
        })
      },

      showRoundResults: () => {
        const s = get()
        if (s.view === 'review') {
          set({ view: 'units' })
          return
        }
        const mod = UNITS[s.ui].modules[s.mi]
        const p = { ...s.getP(mod.id) }
        const correct = s.answers.filter((a) => a.correct).length
        const pct = Math.round((correct / s.answers.length) * 100)
        const rounds = [...p.rounds] as [boolean, boolean, boolean]
        const scores = [...p.scores] as [number, number, number]
        rounds[s.round - 1] = true
        scores[s.round - 1] = pct
        set({
          view: 'roundResults',
          progress: {
            ...s.progress,
            [mod.id]: { rounds, scores },
          },
        })
      },

      finishModule: () => set({ view: 'moduleResults' }),

      resetModule: () => {
        const s = get()
        const mod = UNITS[s.ui].modules[s.mi]
        set({
          progress: {
            ...s.progress,
            [mod.id]: { rounds: [false, false, false], scores: [0, 0, 0] },
          },
          round: 0,
          view: 'theory',
        })
      },

      startReview: () => {
        const all: QuestionAny[] = []
        UNITS.forEach((u: Unit) =>
          u.modules.forEach((m: Module) => {
            m.pool.forEach((q: QuestionAny) => all.push(q))
          }),
        )
        set({
          view: 'review',
          round: 0,
          qs: pick(all, 10),
          qi: 0,
          answers: [],
        })
      },

      getP: (id) => {
        const s = get()
        if (!s.progress[id]) {
          const fresh: ModuleProgress = {
            rounds: [false, false, false],
            scores: [0, 0, 0],
          }
          set({ progress: { ...s.progress, [id]: fresh } })
          return fresh
        }
        return s.progress[id]
      },

      cntDone: () => {
        const s = get()
        let c = 0
        UNITS.forEach((u: Unit) =>
          u.modules.forEach((m: Module) => {
            const p = s.progress[m.id]
            if (p && p.rounds.every(Boolean)) c++
          }),
        )
        return c
      },

      totalMods: () =>
        UNITS.reduce((sum: number, u: Unit) => sum + u.modules.length, 0),

      unitDone: (unitIdx) => {
        const s = get()
        const u = UNITS[unitIdx]
        return u.modules.filter((m: Module) => {
          const p = s.progress[m.id]
          return p && p.rounds.every(Boolean)
        }).length
      },

      curMod: () => {
        const s = get()
        return UNITS[s.ui].modules[s.mi]
      },
    }),
    {
      name: 'mathlabs_px',
      partialize: (state) => ({
        progress: state.progress,
        xp: state.xp,
        bestStreak: state.bestStreak,
      }),
      skipHydration: true,
    },
  ),
)
