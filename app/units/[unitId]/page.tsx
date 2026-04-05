import { UNITS } from '@/data/units'
import UnitPageClient from '@/components/pages/UnitPageClient'

export function generateStaticParams() {
  return UNITS.map((u) => ({ unitId: u.id }))
}

export default function UnitPage() {
  return <UnitPageClient />
}
