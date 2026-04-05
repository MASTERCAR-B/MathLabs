'use client'

import { useParams, useRouter } from 'next/navigation'
import { useMemo, useEffect } from 'react'
import { UNITS } from '@/data/units'
import { useGameStore } from '@/stores/gameStore'
import TopBar from '@/components/ui/TopBar'
import ModuleCard from '@/components/cards/ModuleCard'

export default function UnitPageClient() {
  const params = useParams<{ unitId: string }>()
  const router = useRouter()
  const setIndices = useGameStore((s) => s.setIndices)

  const unitId = params.unitId
  const unitIndex = useMemo(() => UNITS.findIndex((u) => u.id === unitId), [unitId])
  const unit = UNITS[unitIndex]

  useEffect(() => {
    if (unitIndex >= 0) setIndices(unitIndex, 0)
  }, [unitIndex, setIndices])

  if (!unit) {
    return (
      <div id="app">
        <TopBar onBack={() => router.push('/units')} backLabel="◄ UNIDADES" title="NO ENCONTRADO" />
      </div>
    )
  }

  const handleModuleClick = (modIndex: number) => {
    router.push(`/units/${unitId}/${unit.modules[modIndex].id}`)
  }

  return (
    <div id="app">
      <TopBar
        onBack={() => router.push('/units')}
        backLabel="◄ UNIDADES"
        title={unit.title}
        titleColor={unit.color}
        tag={`${unit.modules.length} MODULOS`}
        tagColor={unit.color}
      />

      <div className="mgrid">
        {unit.modules.map((mod, i) => (
          <ModuleCard
            key={mod.id}
            mod={mod}
            index={i}
            onClick={() => handleModuleClick(i)}
          />
        ))}
      </div>
    </div>
  )
}
