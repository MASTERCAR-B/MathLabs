'use client'

import { useGameStore } from '@/stores/gameStore'
import { UNITS } from '@/data/units'

export default function ModuleResults() {
  const ui = useGameStore((s) => s.ui)
  const mi = useGameStore((s) => s.mi)
  const progress = useGameStore((s) => s.progress)
  const resetModule = useGameStore((s) => s.resetModule)
  const goHome = useGameStore((s) => s.goHome)

  const mod = UNITS[ui].modules[mi]
  const p = progress[mod.id]
  const avg = p ? Math.round(p.scores.reduce((a, b) => a + b, 0) / 3) : 0
  const stars = avg >= 90 ? 3 : avg >= 60 ? 2 : 1

  return (
    <div className="px-panel" style={{ textAlign: 'center', padding: 28 }}>
      <div className="pxf" style={{ fontSize: '0.5rem', color: 'var(--green)', marginBottom: 16 }}>
        MODULO COMPLETADO
      </div>

      <div className="pxf" style={{ fontSize: '0.4rem', color: 'var(--t1)', marginBottom: 16 }}>
        {mod.title}
      </div>

      <div className="stars" style={{ marginBottom: 20 }}>
        {[1, 2, 3].map((s) => (
          <span key={s} className={s <= stars ? 'on' : 'off'}>&#9733;</span>
        ))}
      </div>

      <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1.5rem', color: 'var(--t1)', marginBottom: 4 }}>
        {avg}%
      </div>
      <div className="pxf" style={{ fontSize: '0.3rem', color: 'var(--t2)', marginBottom: 20 }}>
        PROMEDIO GENERAL
      </div>

      {/* Per-round scores */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 24 }}>
        {p &&
          p.scores.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div className="pxf" style={{ fontSize: '0.3rem', color: 'var(--t3)', marginBottom: 4 }}>
                R{i + 1}
              </div>
              <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1.1rem', color: 'var(--t1)' }}>
                {s}%
              </div>
            </div>
          ))}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn btn-s" onClick={resetModule} style={{ flex: 1 }}>
          REINICIAR
        </button>
        <button className="btn btn-p" onClick={goHome} style={{ flex: 1 }}>
          VOLVER
        </button>
      </div>
    </div>
  )
}
