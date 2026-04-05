'use client'

import { useParams, useRouter } from 'next/navigation'
import { useMemo, useEffect } from 'react'
import { UNITS } from '@/data/units'
import { useGameStore } from '@/stores/gameStore'
import TopBar from '@/components/ui/TopBar'

export default function TheoryPageClient() {
  const params = useParams<{ unitId: string; moduleId: string }>()
  const router = useRouter()
  const setIndices = useGameStore((s) => s.setIndices)
  const progress = useGameStore((s) => s.progress)

  const unitId = params.unitId
  const moduleId = params.moduleId

  const unitIndex = useMemo(() => UNITS.findIndex((u) => u.id === unitId), [unitId])
  const unit = UNITS[unitIndex]
  const modIndex = useMemo(
    () => (unit ? unit.modules.findIndex((m) => m.id === moduleId) : -1),
    [unit, moduleId],
  )
  const mod = unit?.modules[modIndex]

  useEffect(() => {
    if (unitIndex >= 0 && modIndex >= 0) setIndices(unitIndex, modIndex)
  }, [unitIndex, modIndex, setIndices])

  if (!mod) {
    return (
      <div id="app">
        <TopBar onBack={() => router.push('/units')} backLabel="◄" title="NO ENCONTRADO" />
      </div>
    )
  }

  const p = progress[mod.id]
  const doneCount = p ? p.rounds.filter(Boolean).length : 0
  const nextRound = p ? p.rounds.indexOf(false) : 0

  return (
    <div id="app">
      <TopBar
        onBack={() => router.push(`/units/${unitId}`)}
        backLabel={`◄ ${unit.title}`}
        title={mod.title}
        titleColor={unit.color}
      />

      {/* Module info */}
      <div className="px-panel" style={{ textAlign: 'center', padding: 20 }}>
        <div style={{ fontSize: '2rem', marginBottom: 12 }}>{mod.icon}</div>
        <div className="pxf" style={{ fontSize: '0.4rem', color: 'var(--t1)', marginBottom: 8 }}>
          {mod.title}
        </div>
        <div className="pxf" style={{ fontSize: '0.3rem', color: 'var(--t3)', marginBottom: 16 }}>
          {mod.pool.length} PREGUNTAS — 3 RONDAS
        </div>

        {/* Round progress */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 20 }}>
          {[0, 1, 2].map((r) => (
            <div key={r} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: p && p.rounds[r] ? 'var(--green)' : 'var(--bg3)',
                  border: '2px solid',
                  borderColor: p && p.rounds[r] ? 'var(--green)' : 'var(--bdr)',
                  margin: '0 auto 4px',
                }}
              />
              <div className="pxf" style={{ fontSize: '0.25rem', color: 'var(--t3)' }}>
                R{r + 1}
              </div>
              {p && p.rounds[r] && (
                <div className="pxf" style={{ fontSize: '0.2rem', color: 'var(--t2)' }}>
                  {p.scores[r]}%
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          className="btn btn-p"
          onClick={() => router.push(`/units/${unitId}/${moduleId}/practice`)}
          style={{ width: '100%', fontSize: '0.5rem' }}
        >
          {doneCount === 0 ? 'PRACTICAR' : doneCount < 3 ? `RONDA ${nextRound + 1}` : 'REPETIR'}
        </button>
      </div>
    </div>
  )
}
