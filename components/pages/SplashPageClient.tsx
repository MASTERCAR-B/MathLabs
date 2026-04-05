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
  const [show, setShow] = useState(false)

  useEffect(() => { setHydrated(true); setTimeout(() => setShow(true), 100) }, [])

  const handleStart = () => { router.push('/units') }

  const done = hydrated ? cntDone() : 0
  const total = totalMods()
  const level = Math.floor((hydrated ? xp : 0) / 100) + 1

  return (
    <div
      id="app"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '90dvh',
        textAlign: 'center',
        opacity: show ? 1 : 0,
        transition: 'opacity 0.6s ease',
      }}
    >
      {/* Decorative top accent line */}
      <div style={{
        width: 60,
        height: 3,
        background: 'var(--accent)',
        borderRadius: 2,
        marginBottom: 32,
        boxShadow: '0 0 16px rgba(192,64,64,0.4)',
      }} />

      {/* Logo */}
      <div style={{ marginBottom: 12 }}>
        <div
          className="pxf glow-red"
          style={{
            fontSize: '2rem',
            color: '#c04040',
            letterSpacing: 6,
          }}
        >
          MATHLABS
        </div>
      </div>

      <div className="pxf" style={{ fontSize: '0.55rem', color: 'var(--t3)', letterSpacing: 3, marginBottom: 40 }}>
        — MATEMATICA PIXEL—ART —
      </div>

      {/* Decorative math ring */}
      <div style={{
        position: 'relative',
        width: 140,
        height: 140,
        marginBottom: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* Rotating ring of symbols */}
        <div style={{
          position: 'absolute',
          inset: 0,
          border: '1px solid var(--bdr)',
          borderRadius: '50%',
          borderTopColor: 'var(--accent)',
          animation: 'spin 20s linear infinite',
        }} />
        <div style={{
          position: 'absolute',
          inset: 10,
          border: '1px solid var(--bdr-lo)',
          borderRadius: '50%',
          borderBottomColor: 'var(--accent)',
          animation: 'spin 15s linear infinite reverse',
        }} />
        {/* Center symbol */}
        <div style={{
          fontFamily: "var(--font-body), monospace",
          fontSize: '3rem',
          color: 'var(--accent)',
          textShadow: '0 0 24px rgba(192,64,64,0.4)',
        }}>
          ∑
        </div>
        {/* Orbiting small symbols */}
        {['∀', '∈', 'ℝ', '∧', 'ℂ', '⇒'].map((s, i) => {
          const angle = (i / 6) * Math.PI * 2
          const r = 58
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `calc(50% + ${Math.cos(angle) * r}px - 8px)`,
                top: `calc(50% + ${Math.sin(angle) * r}px - 8px)`,
                fontFamily: "var(--font-body), monospace",
                fontSize: '1.1rem',
                color: 'var(--t3)',
                width: 16,
                height: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {s}
            </div>
          )
        })}
      </div>

      {/* Stats */}
      {hydrated && xp > 0 && (
        <div className="px-panel" style={{ marginBottom: 24, width: '100%', maxWidth: 320, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="pxf" style={{ fontSize: '0.5rem', color: 'var(--t3)', marginBottom: 6 }}>NIVEL</div>
              <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1.6rem', color: 'var(--accent)' }}>{level}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="pxf" style={{ fontSize: '0.5rem', color: 'var(--t3)', marginBottom: 6 }}>XP</div>
              <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1.6rem', color: 'var(--accent)' }}>{xp}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="pxf" style={{ fontSize: '0.5rem', color: 'var(--t3)', marginBottom: 6 }}>MODULOS</div>
              <div style={{ fontFamily: "var(--font-body), monospace", fontSize: '1.6rem', color: 'var(--accent)' }}>{done}/{total}</div>
            </div>
          </div>
        </div>
      )}

      <button className="btn btn-p" onClick={handleStart} style={{ fontSize: '0.75rem', padding: '16px 48px' }}>
        {hydrated && xp > 0 ? 'CONTINUAR' : 'COMENZAR'}
      </button>

      {/* Bottom accent */}
      <div style={{
        width: 40,
        height: 2,
        background: 'var(--accent)',
        borderRadius: 2,
        marginTop: 32,
        opacity: 0.4,
      }} />

      {/* CSS for spin animation */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
