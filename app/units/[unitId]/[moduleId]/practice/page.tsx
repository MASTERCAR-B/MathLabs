import { UNITS } from '@/data/units'
import PracticePageClient from '@/components/pages/PracticePageClient'

export function generateStaticParams() {
  const params: { unitId: string; moduleId: string }[] = []
  UNITS.forEach((u) =>
    u.modules.forEach((m) => params.push({ unitId: u.id, moduleId: m.id })),
  )
  return params
}

export default function PracticePage() {
  return <PracticePageClient />
}
