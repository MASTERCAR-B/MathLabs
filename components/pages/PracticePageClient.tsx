'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef } from 'react'
import { UNITS } from '@/data/units'
import { useGameStore } from '@/stores/gameStore'
import PracticeView from '@/components/quiz/PracticeView'

export default function PracticePageClient() {
  const params = useParams<{ unitId: string; moduleId: string }>()
  const router = useRouter()
  const initRef = useRef(false)

  const view = useGameStore((s) => s.view)
  const prevViewRef = useRef<string | null>(null)

  const unitId = params.unitId
  const moduleId = params.moduleId

  const unitIndex = useMemo(() => UNITS.findIndex((u) => u.id === unitId), [unitId])
  const unit = UNITS[unitIndex]
  const modIndex = useMemo(
    () => (unit ? unit.modules.findIndex((m) => m.id === moduleId) : -1),
    [unit, moduleId],
  )

  useEffect(() => {
    if (initRef.current) return
    if (unitIndex < 0 || modIndex < 0) return

    initRef.current = true
    const store = useGameStore.getState()
    store.setIndices(unitIndex, modIndex)

    const v = useGameStore.getState().view
    if (v !== 'practice' && v !== 'roundResults' && v !== 'moduleResults') {
      useGameStore.getState().beginPractice()
    }

    prevViewRef.current = useGameStore.getState().view
  }, [unitIndex, modIndex])

  useEffect(() => {
    if (!initRef.current) return
    if (view === prevViewRef.current) return
    prevViewRef.current = view

    if (view === 'theory') {
      router.push(`/units/${unitId}/${moduleId}`)
    } else if (view === 'home') {
      router.push(`/units/${unitId}`)
    } else if (view === 'units') {
      router.push('/units')
    }
  }, [view, router, unitId, moduleId])

  if (!unit || !UNITS[unitIndex]?.modules[modIndex]) {
    return (
      <div id="app">
        <div className="topbar">
          <button className="back" onClick={() => router.push('/units')}>◄</button>
          <h2>NO ENCONTRADO</h2>
        </div>
      </div>
    )
  }

  return (
    <div id="app">
      <PracticeView />
    </div>
  )
}
