'use client'

import { useParams, useRouter } from 'next/navigation'
import { useMemo, useEffect, useState } from 'react'
import { UNITS } from '@/data/units'
import { useGameStore } from '@/stores/gameStore'
import TopBar from '@/components/ui/TopBar'

export default function TheoryPageClient() {
  const params = useParams<{ unitId: string; moduleId: string }>()
  const router = useRouter()
  const setIndices = useGameStore((s) => s.setIndices)
  const progress = useGameStore((s) => s.progress)
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})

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

  // Start with all sections expanded
  useEffect(() => {
    if (mod?.theory) {
      const init: Record<number, boolean> = {}
      mod.theory.forEach((_, i) => { init[i] = true })
      setExpanded(init)
    }
  }, [mod])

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

  const toggleSection = (i: number) => {
    setExpanded((prev) => ({ ...prev, [i]: !prev[i] }))
  }

  return (
    <div id="app">
      <TopBar
        onBack={() => router.push(`/units/${unitId}`)}
        backLabel={`◄ ${unit.title}`}
        title={mod.title}
        titleColor={unit.color}
      />

      {/* Header card */}
      <div className="px-panel" style={{ textAlign: 'center', padding: 20, borderLeftWidth: 3, borderLeftColor: unit.color }}>
        <div style={{ fontSize: '2rem', marginBottom: 10 }}>{mod.icon}</div>
        <div className="pxf" style={{ fontSize: '0.65rem', color: 'var(--t1)', marginBottom: 6 }}>
          {mod.title}
        </div>
        <div className="pxf" style={{ fontSize: '0.5rem', color: 'var(--t3)' }}>
          {mod.pool.length} PREGUNTAS — 3 RONDAS
        </div>
      </div>

      {/* Theory sections */}
      {mod.theory && mod.theory.length > 0 && (
        <>
          <div className="sec-title" style={{ color: unit.color }}>— TEORIA —</div>

          {mod.theory.map((section, i) => (
            <div
              key={i}
              className="px-panel"
              style={{ borderColor: expanded[i] ? unit.color + '44' : 'var(--bdr)' }}
            >
              <button
                onClick={() => toggleSection(i)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: 0,
                }}
              >
                <span style={{
                  fontFamily: "var(--font-body), monospace",
                  fontSize: '1.2rem',
                  color: unit.color,
                  transition: 'transform 0.2s',
                  transform: expanded[i] ? 'rotate(90deg)' : 'rotate(0deg)',
                }}>
                  ▶
                </span>
                <span className="pxf" style={{ fontSize: '0.55rem', color: 'var(--t1)', textAlign: 'left' }}>
                  {section.t}
                </span>
              </button>

              {expanded[i] && (
                <div style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: '1px solid var(--bdr)',
                  fontFamily: "var(--font-body), monospace",
                  fontSize: '1.15rem',
                  color: 'var(--t2)',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                }}>
                  {section.body}
                </div>
              )}
            </div>
          ))}
        </>
      )}

      {/* Practice section */}
      <div style={{ marginTop: 20 }}>
        <div className="sec-title" style={{ color: unit.color }}>— PRACTICA —</div>

        <div className="px-panel" style={{ textAlign: 'center', padding: 20 }}>
          {/* Round progress */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 20 }}>
            {[0, 1, 2].map((r) => (
              <div key={r} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: p && p.rounds[r] ? 'var(--green)' : 'var(--bg3)',
                  border: '2px solid',
                  borderColor: p && p.rounds[r] ? 'var(--green)' : 'var(--bdr)',
                  margin: '0 auto 6px',
                  boxShadow: p && p.rounds[r] ? '0 0 8px rgba(90,154,106,0.4)' : 'none',
                }} />
                <div className="pxf" style={{ fontSize: '0.5rem', color: 'var(--t3)' }}>R{r + 1}</div>
                {p && p.rounds[r] && (
                  <div className="pxf" style={{ fontSize: '0.45rem', color: 'var(--t2)' }}>{p.scores[r]}%</div>
                )}
              </div>
            ))}
          </div>

          <button
            className="btn btn-p"
            onClick={() => router.push(`/units/${unitId}/${moduleId}/practice`)}
            style={{ width: '100%' }}
          >
            {doneCount === 0 ? 'PRACTICAR' : doneCount < 3 ? `RONDA ${nextRound + 1}` : 'REPETIR'}
          </button>
        </div>
      </div>
    </div>
  )
}
