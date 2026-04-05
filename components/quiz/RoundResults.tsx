'use client'

import { useGameStore } from '@/stores/gameStore'
import { UNITS } from '@/data/units'

export default function RoundResults() {
  const answers = useGameStore((s) => s.answers)
  const round = useGameStore((s) => s.round)
  const ui = useGameStore((s) => s.ui)
  const mi = useGameStore((s) => s.mi)
  const progress = useGameStore((s) => s.progress)
  const startRound = useGameStore((s) => s.startRound)
  const finishModule = useGameStore((s) => s.finishModule)

  const mod = UNITS[ui].modules[mi]
  const p = progress[mod.id]
  const correct = answers.filter((a) => a.correct).length
  const total = answers.length
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0

  // How many stars?
  const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1

  // Is module complete?
  const allDone = p && p.rounds.every(Boolean)
  // Next incomplete round
  const nextRound = p ? p.rounds.indexOf(false) : -1

  return (
    <div>
      <div className="px-panel" style={{ textAlign: 'center', padding: 24 }}>
        <div className="pxf" style={{ fontSize: '0.4rem', color: 'var(--t2)', marginBottom: 12 }}>
          RONDA {round} COMPLETADA
        </div>

        <div className="stars" style={{ marginBottom: 16 }}>
          {[1, 2, 3].map((s) => (
            <span key={s} className={s <= stars ? 'on' : 'off'}>&#9733;</span>
          ))}
        </div>

        <div style={{ fontSize: '2rem', fontFamily: "var(--font-body), monospace", color: 'var(--t1)', marginBottom: 8 }}>
          {correct}/{total}
        </div>
        <div className="pxf" style={{ fontSize: '0.35rem', color: 'var(--t2)', marginBottom: 16 }}>
          {pct}% CORRECTO
        </div>

        {/* Round progress dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
          {[0, 1, 2].map((r) => (
            <div
              key={r}
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: p && p.rounds[r] ? 'var(--green)' : 'var(--bg3)',
                border: '2px solid',
                borderColor: p && p.rounds[r] ? 'var(--green)' : 'var(--bdr)',
              }}
            />
          ))}
        </div>

        {/* Answer summary */}
        <div style={{ marginBottom: 20 }}>
          {answers.map((a, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 0',
                borderBottom: '1px solid var(--bdr)',
                fontSize: '0.8rem',
                fontFamily: "var(--font-body), monospace",
              }}
            >
              <span style={{ color: a.correct ? 'var(--green)' : 'var(--red)', fontSize: '0.9rem' }}>
                {a.correct ? '✓' : '✗'}
              </span>
              <span style={{ flex: 1, color: 'var(--t2)' }}>{a.q.q}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        {allDone ? (
          <button className="btn btn-p" onClick={finishModule} style={{ width: '100%' }}>
            VER RESULTADOS DEL MODULO
          </button>
        ) : nextRound >= 0 ? (
          <button className="btn btn-p" onClick={startRound} style={{ width: '100%' }}>
            RONDA {nextRound + 1}
          </button>
        ) : null}
      </div>
    </div>
  )
}
