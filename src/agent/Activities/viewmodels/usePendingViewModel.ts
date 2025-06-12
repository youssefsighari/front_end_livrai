// src/viewmodels/usePendingViewModel.ts
import { useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import type { Offre } from '../services/pendingService'
import { getUserId, fetchPendingOffres } from '../services/pendingService'

export function usePendingViewModel() {
  const [offres, setOffres] = useState<Offre[]>([])
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const loadOffres = useCallback(async () => {
    const userId = await getUserId()
    if (!userId) return
    try {
      const data = await fetchPendingOffres(userId)
      setOffres(data)
    } catch (e) {
      console.error('Erreur fetchPendingOffres', e)
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      loadOffres()
    }, [loadOffres])
  )

  const toggleExpand = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id))
  }

  return {
    offres,
    expandedId,
    toggleExpand,
    refresh: loadOffres,
  }
}
