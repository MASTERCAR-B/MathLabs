'use client'

import { useRouter } from 'next/navigation'
import { useGameStore } from '@/stores/gameStore'
import { UNITS } from '@/data/units'
import TopBar from '@/components/ui/TopBar'
import UnitCard from '@/components/cards/UnitCard'
import { useState, useEffect } from 'react'

export default function UnitsPageClient() {
  const router = useRouter()
  const xp = useGameStore((s) => s.xp)
  const bestStreak = useGameStore((s) => s.bestStreak)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => { setHydrated(true) }, [])

  const level = Math.floor((hydrated ? xp : 0) / 100) + 1

  return (
    <div id="app">
      <TopBar
        onBack={() => router.push('/')}
        backLabel="◄ INICIO"
        title="UNIDADES"
        tag={hydrated ? `LV ${level}` : ''}
        tagColor="var(--accent)"
      />

      {/* Stats bar */}
      {hydrated && (
        <div
          className="px-panel"
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            textAlign: 'center',
            marginBottom: 12,
            padding: '10px',
          }}
        >
          <div>
            <div className="pxf" style={{ fontSize: '0.25rem', color: 'var(--t3)' }}>XP</div>
            <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1rem', color: 'var(--accent)' }}>{xp}</div>
          </div>
          <div>
            <div className="pxf" style={{ fontSize: '0.25rem', color: 'var(--t3)' }}>RACHA</div>
            <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1rem', color: 'var(--gold)' }}>{bestStreak}</div>
          </div>
        </div>
      )}

      <div className="mgrid">
        {UNITS.map((u, i) => (
          <UnitCard
            key={u.id}
            unit={u}
            unitIndex={i}
            onClick={() => router.push(`/units/${u.id}`)}
          />
        ))}
      </div>
    </div>
  )
}
