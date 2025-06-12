// src/viewmodels/useHomeViewModel.ts
import { useState, useEffect, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import type { Offre } from '../services/homeService'
import { fetchAllOffers } from '../services/homeService'

export function useHomeViewModel() {
  const [offres, setOffres] = useState<Offre[]>([])
  const [confirmedOffers, setConfirmedOffers] = useState<Offre[]>([])
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [showAllNew, setShowAllNew] = useState(false)
  const [showAllPropositions, setShowAllPropositions] = useState(false)

  const load = useCallback(async () => {
    try {
      const { newOffres, confirmed } = await fetchAllOffers()
      setOffres(newOffres)
      setConfirmedOffers(confirmed)
    } catch (e) {
      console.error(e)
    }
  }, [])

  useEffect(() => { load() }, [load])
  useFocusEffect(useCallback(() => { load() }, [load]))

  const toggleExpand = (id: number) =>
    setExpandedId(prev => (prev === id ? null : id))

  const newOffers = offres.filter(o => o.view_status === 'new')
  const pendingOffers = offres.filter(o => o.view_status === 'pending')
  const handshakeOffers = confirmedOffers.map(o => ({ ...o, view_status: 'handshake' }))
  const propositions = [...pendingOffers, ...handshakeOffers]

  return {
    offres,
    confirmedOffers,
    expandedId,
    showAllNew,
    showAllPropositions,
    newOffers,
    propositions,
    toggleExpand,
    setShowAllNew,
    setShowAllPropositions
  }
}
