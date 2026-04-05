'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useGameStore } from '@/stores/gameStore'
import { makeOpts } from '@/lib/quizUtils'

export default function QuestionCard() {
  const qi = useGameStore((s) => s.qi)
  const qs = useGameStore((s) => s.qs)
  const round = useGameStore((s) => s.round)
  const answers = useGameStore((s) => s.answers)
  const recordAnswer = useGameStore((s) => s.recordAnswer)
  const showRoundResults = useGameStore((s) => s.showRoundResults)

  const [opts, setOpts] = useState<string[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [locked, setLocked] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const q = qs[qi]

  // Setup question options when qi changes
  useEffect(() => {
    if (!q) return
    setOpts(makeOpts(q))
    setSelected(null)
    setIsCorrect(null)
    setLocked(false)
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [qi, round, q])

  const handlePick = useCallback(
    (ans: string) => {
      if (locked || !q) return
      setLocked(true)
      const correct = ans === q.a
      setSelected(ans)
      setIsCorrect(correct)

      recordAnswer(ans, correct, q.a)

      timerRef.current = setTimeout(() => {
        const store = useGameStore.getState()
        const nextQi = store.qi + 1
        if (nextQi >= store.qs.length) {
          store.showRoundResults()
        } else {
          useGameStore.setState({ qi: nextQi })
        }
      }, 1400)
    },
    [locked, q, recordAnswer],
  )

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  if (!q) return null

  return (
    <div>
      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <span className="pxf" style={{ fontSize: '0.3rem', color: 'var(--t3)' }}>
          RONDA {round}
        </span>
        <span className="pxf" style={{ fontSize: '0.3rem', color: 'var(--t3)' }}>
          {qi + 1}/{qs.length}
        </span>
      </div>

      <div className="progress-track" style={{ marginBottom: 16 }}>
        <div
          className="progress-fill"
          style={{ width: `${((qi + (locked ? 1 : 0)) / qs.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div
        className="px-panel"
        style={{ marginBottom: 14, borderColor: 'var(--accent)' + '33' }}
      >
        <div
          style={{
            fontFamily: "var(--font-body), monospace",
            fontSize: '1.1rem',
            color: 'var(--t1)',
            lineHeight: 1.5,
          }}
        >
          {q.q}
        </div>
      </div>

      {/* Options */}
      {opts.map((o, i) => {
        let cls = 'opt-btn'
        if (locked) {
          if (o === q.a) cls += ' correct-reveal'
          if (o === selected && isCorrect) cls += ' correct-pick'
          if (o === selected && !isCorrect) cls += ' wrong-pick'
        }
        return (
          <button
            key={`${qi}-${i}`}
            className={cls}
            onClick={() => handlePick(o)}
            disabled={locked}
          >
            <span style={{ color: 'var(--t3)', marginRight: 8 }}>
              {String.fromCharCode(65 + i)}.
            </span>
            {o}
          </button>
        )
      })}

      {/* Feedback */}
      {locked && (
        <div className={`feedback-bar ${isCorrect ? 'correct' : 'wrong'}`}>
          {isCorrect ? 'CORRECTO' : `INCORRECTO — ${q.a}`}
        </div>
      )}
    </div>
  )
}
