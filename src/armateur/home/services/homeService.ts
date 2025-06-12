// src/services/agentOfferService.ts
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type Offre = {
  id: number
  title: string
  departure: string
  arrival: string
  delivery_date: string
  total_distance: string
  label: string
  quantity: number
  price: number
  status: string
  view_status: string
}

/** Récupère toutes les offres (new + confirmed) */
export async function fetchAllOffers(): Promise<{ newOffres: Offre[]; confirmed: Offre[] }> {
  const userId = await AsyncStorage.getItem('user_id')
  if (!userId) return { newOffres: [], confirmed: [] }

  const [offresRes, confirmedRes] = await Promise.all([
    axios.get<Offre[]>(`http://192.168.1.12:3000/api/offres/offres-agent/${userId}`),
    axios.get<Offre[]>(`http://192.168.1.12:3000/api/offres/mes-offres-acceptees/armateur/${userId}`)
  ])

  return {
    newOffres: offresRes.data,
    confirmed: confirmedRes.data
  }
}
