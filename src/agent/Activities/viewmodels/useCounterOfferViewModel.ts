// src/viewmodels/useCounterOfferViewModel.ts
import { useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import type { CounterOffer } from '../services/counterOfferService'
import {
  getUserId,
  fetchCounterOffers,
  acceptCounterOffer,
  declineCounterOffer,
} from '../services/counterOfferService'
import { Alert } from 'react-native'

export function useCounterOfferViewModel(navigate: (screen: string) => void) {
  const [counterOffers, setCounterOffers] = useState<CounterOffer[]>([])
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const load = useCallback(async () => {
    const userId = await getUserId()
    if (!userId) return
    try {
      const data = await fetchCounterOffers(userId)
      setCounterOffers(data)
    } catch (e) {
      console.error('Erreur fetchCounterOffers', e)
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      load()
    }, [load])
  )

  const toggleExpand = (id: number) =>
    setExpandedId(prev => (prev === id ? null : id))

  const handleAccept = async (id: number) => {
    try {
      const convId = await acceptCounterOffer(id)
      if (convId) {
        Alert.alert('✅ Offre acceptée')
        navigate('ConversationsList')
        load()
      } else {
        Alert.alert('❌ Échec acceptation')
      }
    } catch (e) {
      console.error('Erreur acceptCounterOffer', e)
      Alert.alert('❌ Erreur lors de l’acceptation')
    }
  }

  const handleDecline = async (id: number) => {
    try {
      await declineCounterOffer(id)
      Alert.alert('❌ Contre-offre déclinée')
      load()
    } catch (e) {
      console.error('Erreur declineCounterOffer', e)
      Alert.alert('❌ Erreur lors du refus')
    }
  }

  return {
    counterOffers,
    expandedId,
    toggleExpand,
    handleAccept,
    handleDecline,
  }
}
