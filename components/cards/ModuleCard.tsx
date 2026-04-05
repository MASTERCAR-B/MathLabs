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
      className="px-panel card-hover"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        textAlign: 'left',
        borderColor: allDone ? 'var(--green)' : 'var(--bdr)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Completion glow */}
      {allDone && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(ellipse at 20% 50%, rgba(90,154,106,0.06), transparent 60%)',
          pointerEvents: 'none',
        }} />
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative' }}>
        {/* Icon with background circle */}
        <div style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: allDone ? 'rgba(90,154,106,0.1)' : 'rgba(192,64,64,0.08)',
          border: `1px solid ${allDone ? 'rgba(90,154,106,0.3)' : 'rgba(192,64,64,0.2)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <span className="pxf" style={{
            fontSize: '0.8rem',
            color: allDone ? 'var(--green)' : 'var(--accent)',
            textShadow: allDone ? '0 0 8px rgba(90,154,106,0.5)' : '0 0 8px rgba(192,64,64,0.3)',
          }}>
            {mod.icon}
          </span>
        </div>

        <div style={{ flex: 1 }}>
          <div className="pxf" style={{ fontSize: '0.6rem', color: 'var(--t1)', marginBottom: 8 }}>
            {index + 1}. {mod.title}
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {[0, 1, 2].map((r) => (
              <div key={r} style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: p && p.rounds[r] ? 'var(--green)' : 'var(--bg3)',
                border: '2px solid',
                borderColor: p && p.rounds[r] ? 'var(--green)' : 'var(--bdr)',
                boxShadow: p && p.rounds[r] ? '0 0 6px rgba(90,154,106,0.4)' : 'none',
              }} />
            ))}
            {allDone && (
              <span className="pxf glow-green" style={{ fontSize: '0.45rem', color: 'var(--green)', marginLeft: 6 }}>
                COMPLETO
              </span>
            )}
          </div>
        </div>

        {/* Arrow indicator */}
        <div style={{ color: 'var(--t3)', fontSize: '1.2rem', fontFamily: "var(--font-body), monospace" }}>
          ›
        </div>
      </div>
    </button>
  )
}
