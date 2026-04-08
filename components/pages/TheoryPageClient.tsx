'use client'

import { useParams, useRouter } from 'next/navigation'
import { useMemo, useEffect, useState } from 'react'
import { UNITS } from '@/data/units'
import { useGameStore } from '@/stores/gameStore'
import TopBar from '@/components/ui/TopBar'
import type { ProofExercise } from '@/types'

/* step-type → UI config */
const STEP_STYLES: Record<string, { label: string; color: string; bg: string }> = {
  hypothesis:    { label: 'HIPÓTESIS',      color: '#4a9eff', bg: 'rgba(74,158,255,0.10)' },
  definition:    { label: 'DEFINICIÓN',     color: '#a855f7', bg: 'rgba(168,85,247,0.10)' },
  development:   { label: 'DESARROLLO',     color: '#f59e0b', bg: 'rgba(245,158,11,0.10)' },
  conclusion:    { label: 'CONCLUSIÓN',     color: '#22c55e', bg: 'rgba(34,197,94,0.10)' },
  contradiction: { label: 'CONTRADICCIÓN',  color: '#ef4444', bg: 'rgba(239,68,68,0.10)' },
}

/* ── Proof card with step-by-step reveal ── */
function ProofCard({ proof, accentColor }: { proof: ProofExercise; accentColor: string }) {
  const [revealed, setRevealed] = useState<boolean[]>([])

  useEffect(() => {
    setRevealed(proof.steps.map(() => false))
  }, [proof])

  const revealNext = () => {
    setRevealed((prev) => {
      const next = [...prev]
      const idx = next.indexOf(false)
      if (idx !== -1) next[idx] = true
      return next
    })
  }

  const revealAll = () => setRevealed(proof.steps.map(() => true))
  const hideAll = () => setRevealed(proof.steps.map(() => false))

  const allRevealed = revealed.length > 0 && revealed.every(Boolean)
  const noneRevealed = revealed.every((r) => !r)

  return (
    <div className="px-panel" style={{ borderLeftWidth: 3, borderLeftColor: accentColor }}>
      {/* Header */}
      <div style={{ marginBottom: 14 }}>
        <div className="pxf" style={{ fontSize: '0.55rem', color: accentColor, marginBottom: 6 }}>
          {proof.title}
        </div>
        <div style={{
          fontFamily: 'var(--font-body), monospace',
          fontSize: '1.15rem',
          color: 'var(--t1)',
          lineHeight: 1.6,
          whiteSpace: 'pre-wrap',
        }}>
          {proof.statement}
        </div>
      </div>

      {/* Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {proof.steps.map((step, i) => {
          const style = STEP_STYLES[step.type] || STEP_STYLES.development
          const isRevealed = revealed[i]

          return (
            <div key={i}>
              {isRevealed ? (
                <div
                  style={{
                    background: style.bg,
                    border: `1px solid ${style.color}33`,
                    borderRadius: 6,
                    padding: '12px 14px',
                    animation: 'proofStepIn 0.3s ease-out',
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 8,
                  }}>
                    <span style={{
                      fontFamily: 'var(--font-pixel), monospace',
                      fontSize: '0.45rem',
                      color: style.color,
                      background: `${style.color}22`,
                      padding: '3px 8px',
                      borderRadius: 3,
                      border: `1px solid ${style.color}44`,
                    }}>
                      {style.label}
                    </span>
                    <span className="pxf" style={{ fontSize: '0.45rem', color: 'var(--t3)' }}>
                      {step.label}
                    </span>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body), monospace',
                    fontSize: '1.1rem',
                    color: 'var(--t2)',
                    lineHeight: 1.65,
                    whiteSpace: 'pre-wrap',
                  }}>
                    {step.content}
                  </div>
                </div>
              ) : (
                <button
                  onClick={revealNext}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    width: '100%',
                    background: 'var(--bg3)',
                    border: '1px dashed var(--bdr)',
                    borderRadius: 6,
                    padding: '10px 14px',
                    cursor: i === revealed.indexOf(false) ? 'pointer' : 'default',
                    opacity: i === revealed.indexOf(false) ? 1 : 0.4,
                    transition: 'all 0.2s',
                  }}
                  disabled={i !== revealed.indexOf(false)}
                >
                  <span style={{
                    fontFamily: 'var(--font-body), monospace',
                    fontSize: '1.1rem',
                    color: 'var(--t3)',
                  }}>
                    🔒
                  </span>
                  <span className="pxf" style={{ fontSize: '0.5rem', color: 'var(--t3)' }}>
                    PASO {i + 1}: {step.label}
                  </span>
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        {!allRevealed && (
          <button
            className="btn btn-s"
            onClick={revealNext}
            style={{ flex: 1, padding: '10px 12px', fontSize: '0.55rem' }}
          >
            ▶ REVELAR PASO
          </button>
        )}
        {!allRevealed && (
          <button
            className="btn btn-s"
            onClick={revealAll}
            style={{ padding: '10px 12px', fontSize: '0.55rem' }}
          >
            ▶▶ TODO
          </button>
        )}
        {!noneRevealed && (
          <button
            className="btn btn-s"
            onClick={hideAll}
            style={{ padding: '10px 12px', fontSize: '0.55rem' }}
          >
            ◄◄ OCULTAR
          </button>
        )}
      </div>
    </div>
  )
}

/* ── Main page ── */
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

  const methodColor = mod.color || unit.color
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
        titleColor={methodColor}
      />

      {/* Header card */}
      <div className="px-panel" style={{ textAlign: 'center', padding: 20, borderLeftWidth: 3, borderLeftColor: methodColor }}>
        <div style={{ fontSize: '2rem', marginBottom: 10 }}>{mod.icon}</div>
        <div className="pxf" style={{ fontSize: '0.65rem', color: 'var(--t1)', marginBottom: 6 }}>
          {mod.title}
        </div>
        <div className="pxf" style={{ fontSize: '0.5rem', color: 'var(--t3)' }}>
          {mod.pool.length} PREGUNTAS — 3 RONDAS
          {mod.proofs && mod.proofs.length > 0 && ` — ${mod.proofs.length} DEMOSTRACIONES`}
        </div>
      </div>

      {/* Theory sections */}
      {mod.theory && mod.theory.length > 0 && (
        <>
          <div className="sec-title" style={{ color: methodColor }}>— TEORIA —</div>

          {mod.theory.map((section, i) => (
            <div
              key={i}
              className="px-panel"
              style={{ borderColor: expanded[i] ? methodColor + '44' : 'var(--bdr)' }}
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
                  color: methodColor,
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

      {/* Proof exercises */}
      {mod.proofs && mod.proofs.length > 0 && (
        <>
          <div className="sec-title" style={{ color: methodColor }}>— DEMOSTRACIONES PASO A PASO —</div>

          {mod.proofs.map((proof) => (
            <ProofCard key={proof.id} proof={proof} accentColor={methodColor} />
          ))}
        </>
      )}

      {/* Practice section */}
      <div style={{ marginTop: 20 }}>
        <div className="sec-title" style={{ color: methodColor }}>— PRACTICA —</div>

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
