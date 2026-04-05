'use client'

import { useGameStore } from '@/stores/gameStore'
import type { Module } from '@/types'
import { useState, useEffect } from 'react'

interface Props {
  mod: Module
  index: number
  onClick: () => void
}

export default function ModuleCard({ mod, index, onClick }: Props) {
  const progress = useGameStore((s) => s.progress)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => { setHydrated(true) }, [])

  const p = hydrated ? progress[mod.id] : null
  const doneCount = p ? p.rounds.filter(Boolean).length : 0
  const allDone = doneCount === 3

  return (
    <button
      className="px-panel"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        textAlign: 'left',
        borderColor: allDone ? 'var(--green)' : 'var(--bdr)',
        transition: 'border-color 0.2s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            fontFamily: "var(--font-pixel), monospace",
            fontSize: '0.6rem',
            color: allDone ? 'var(--green)' : 'var(--accent)',
            minWidth: 36,
            textAlign: 'center',
          }}
        >
          {mod.icon}
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "var(--font-pixel), monospace",
              fontSize: '0.4rem',
              color: 'var(--t1)',
              marginBottom: 6,
            }}
          >
            {index + 1}. {mod.title}
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[0, 1, 2].map((r) => (
              <div
                key={r}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: p && p.rounds[r] ? 'var(--green)' : 'var(--bg3)',
                  border: '1px solid',
                  borderColor: p && p.rounds[r] ? 'var(--green)' : 'var(--bdr)',
                }}
              />
            ))}
            {allDone && (
              <span style={{ fontFamily: "var(--font-pixel), monospace", fontSize: '0.3rem', color: 'var(--green)', marginLeft: 4 }}>
                COMPLETO
              </span>
            )}
          </div>
        </div>
        <div style={{ fontFamily: "var(--font-pixel), monospace", fontSize: '0.3rem', color: 'var(--t3)' }}>
          {mod.pool.length}Q
        </div>
      </div>
    </button>
  )
}
