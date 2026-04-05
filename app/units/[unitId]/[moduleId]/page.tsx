import { UNITS } from '@/data/units'
import TheoryPageClient from '@/components/pages/TheoryPageClient'

export function generateStaticParams() {
  const params: { unitId: string; moduleId: string }[] = []
  UNITS.forEach((u) =>
    u.modules.forEach((m) => params.push({ unitId: u.id, moduleId: m.id })),
  )
  return params
}

export default function ModulePage() {
  return <TheoryPageClient />
}
