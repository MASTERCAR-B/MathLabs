'use client'

import { useGameStore } from '@/stores/gameStore'
import QuestionCard from './QuestionCard'
import RoundResults from './RoundResults'
import ModuleResults from './ModuleResults'

export default function PracticeView() {
  const view = useGameStore((s) => s.view)

  if (view === 'moduleResults') return <ModuleResults />
  if (view === 'roundResults') return <RoundResults />
  return <QuestionCard />
}
