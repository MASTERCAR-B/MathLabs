'use client'

import { useMemo } from 'react'

const SYMBOLS = ['∑', '∀', '∃', '∈', '⊂', '∪', '∩', '∧', '∨', '⇒', '⇔', '¬', 'ℝ', 'ℂ', 'ℤ', 'ℕ', 'π', '∞', '√', '∫', 'Σ', '∴', '≡', '≠', '±']

export default function BackgroundSymbols() {
  const symbols = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      char: SYMBOLS[i % SYMBOLS.length],
      left: `${5 + (i * 7.1) % 90}%`,
      size: `${1.2 + (i % 4) * 0.5}rem`,
      duration: `${18 + (i % 7) * 4}s`,
      delay: `${(i * 2.3) % 16}s`,
    }))
  }, [])

  return (
    <>
      {symbols.map((s, i) => (
        <div
          key={i}
          className="float-symbol"
          style={{
            left: s.left,
            fontSize: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        >
          {s.char}
        </div>
      ))}
    </>
  )
}
