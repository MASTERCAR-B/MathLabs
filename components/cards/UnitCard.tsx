'use client'

import { useGameStore } from '@/stores/gameStore'
import type { Unit } from '@/types'
import { useState, useEffect } from 'react'

interface Props {
  unit: Unit
  unitIndex: number
  onClick: () => void
}

export default function UnitCard({ unit, unitIndex, onClick }: Props) {
  const progress = useGameStore((s) => s.progress)
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => { setHydrated(true) }, [])

  const done = hydrated
    ? unit.modules.filter((m) => { const p = progress[m.id]; return p && p.rounds.every(Boolean) }).length
    : 0
  const total = unit.modules.length
  const pct = Math.round((done / total) * 100)
  const allDone = done === total

  return (
    <button
      className="px-panel card-hover"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        textAlign: 'left',
        borderColor: allDone ? 'var(--green)' : unit.color + '44',
        borderLeftWidth: 3,
        borderLeftColor: unit.color,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle background accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: 80,
        height: '100%',
        background: `linear-gradient(90deg, transparent, ${unit.color}08)`,
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12, position: 'relative' }}>
        <div
          className="pxf"
          style={{
            fontSize: '1.1rem',
            color: unit.color,
            minWidth: 34,
            textShadow: `0 0 16px ${unit.color}66`,
          }}
        >
          {unitIndex + 1}
        </div>
        <div style={{ flex: 1 }}>
          <div className="pxf" style={{ fontSize: '0.65rem', color: 'var(--t1)', marginBottom: 4 }}>
            {unit.title}
          </div>
          <div className="pxf" style={{ fontSize: '0.45rem', color: 'var(--t3)' }}>
            {total} MODULOS
          </div>
        </div>
        <span
          className="pxf"
          style={{
            fontSize: '0.55rem',
            color: allDone ? 'var(--green)' : 'var(--t3)',
            textShadow: allDone ? '0 0 8px rgba(90,154,106,0.5)' : 'none',
          }}
        >
          {allDone ? '✓' : `${done}/${total}`}
        </span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${unit.color}aa, ${unit.color})` }} />
      </div>
    </button>
  )
}
