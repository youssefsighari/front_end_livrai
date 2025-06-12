// src/viewmodels/useHandshakeViewModel.ts
import { useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import type { Offre } from '../services/handshakeService'
import { getUserId, fetchConfirmedOffers } from '../services/handshakeService'

export function useHandshakeViewModel() {
  const [offers, setOffers] = useState<Offre[]>([])
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const loadOffers = useCallback(async () => {
    const userId = await getUserId()
    if (!userId) return
    try {
      const data = await fetchConfirmedOffers(userId)
      setOffers(data)
    } catch (e) {
      console.error('Erreur fetchConfirmedOffers', e)
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      loadOffers()
    }, [loadOffers])
  )

  const toggleExpand = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id))
  }

  return {
    offers,
    expandedId,
    toggleExpand,
    refresh: loadOffers,
  }
}
