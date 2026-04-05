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
    ? unit.modules.filter((m) => {
        const p = progress[m.id]
        return p && p.rounds.every(Boolean)
      }).length
    : 0

  const total = unit.modules.length
  const pct = Math.round((done / total) * 100)

  return (
    <button
      className="px-panel"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        textAlign: 'left',
        borderColor: done === total ? 'var(--green)' : unit.color + '33',
        transition: 'border-color 0.2s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <div
          style={{
            fontFamily: "var(--font-pixel), monospace",
            fontSize: '0.6rem',
            color: unit.color,
            minWidth: 24,
          }}
        >
          {unitIndex + 1}
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "var(--font-pixel), monospace",
              fontSize: '0.4rem',
              color: 'var(--t1)',
            }}
          >
            {unit.title}
          </div>
        </div>
        <span
          style={{
            fontFamily: "var(--font-pixel), monospace",
            fontSize: '0.3rem',
            color: done === total ? 'var(--green)' : 'var(--t3)',
          }}
        >
          {done}/{total}
        </span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%`, background: unit.color }} />
      </div>
    </button>
  )
}
