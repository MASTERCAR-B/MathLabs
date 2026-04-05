'use client'

import { useRouter } from 'next/navigation'
import { useGameStore } from '@/stores/gameStore'
import { useState, useEffect } from 'react'

export default function SplashPageClient() {
  const router = useRouter()
  const xp = useGameStore((s) => s.xp)
  const cntDone = useGameStore((s) => s.cntDone)
  const totalMods = useGameStore((s) => s.totalMods)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => { setHydrated(true) }, [])

  const handleStart = () => { router.push('/units') }

  const done = hydrated ? cntDone() : 0
  const total = totalMods()
  const level = Math.floor((hydrated ? xp : 0) / 100) + 1

  return (
    <div id="app" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '90dvh', textAlign: 'center' }}>
      <div style={{ marginBottom: 40 }}>
        <div className="pxf" style={{ fontSize: '1.6rem', color: '#c04040', marginBottom: 10, letterSpacing: 4 }}>
          MATHLABS
        </div>
        <div className="pxf" style={{ fontSize: '0.55rem', color: 'var(--t3)', letterSpacing: 2 }}>
          MATEMATICA PIXEL-ART
        </div>
      </div>

      <div style={{ fontSize: '2.5rem', fontFamily: "var(--font-body), monospace", color: 'var(--t3)', marginBottom: 40, letterSpacing: 12, opacity: 0.4 }}>
        ∑ ∀ ∈ ℝ ∧ ℂ
      </div>

      {hydrated && xp > 0 && (
        <div className="px-panel" style={{ marginBottom: 24, width: '100%', maxWidth: 320 }}>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="pxf" style={{ fontSize: '0.55rem', color: 'var(--t3)', marginBottom: 6 }}>NIVEL</div>
              <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1.6rem', color: 'var(--accent)' }}>{level}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="pxf" style={{ fontSize: '0.55rem', color: 'var(--t3)', marginBottom: 6 }}>XP</div>
              <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1.6rem', color: 'var(--accent)' }}>{xp}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="pxf" style={{ fontSize: '0.55rem', color: 'var(--t3)', marginBottom: 6 }}>MODULOS</div>
              <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1.6rem', color: 'var(--accent)' }}>{done}/{total}</div>
            </div>
          </div>
        </div>
      )}

      <button className="btn btn-p" onClick={handleStart} style={{ fontSize: '0.75rem', padding: '16px 40px' }}>
        {hydrated && xp > 0 ? 'CONTINUAR' : 'COMENZAR'}
      </button>
    </div>
  )
}
