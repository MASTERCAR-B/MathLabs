'use client'

import { useEffect } from 'react'
import { useGameStore } from '@/stores/gameStore'

export default function StoreHydration() {
  useEffect(() => {
    useGameStore.persist.rehydrate()
  }, [])
  return null
}
