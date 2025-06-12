// src/services/counterOfferService.ts
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type Produit = {
  libelle: string
  quantite: number
}

export type CounterOffer = {
  id: number
  title: string
  offre_id: number
  modified_price: number
  departure: string
  arrival: string
  delivery_date: string
  total_distance: string
  label: string
  quantity: number
  status: string
  produits?: Produit[]
}

/** Récupère l’ID user depuis AsyncStorage */
export async function getUserId(): Promise<string | null> {
  return AsyncStorage.getItem('user_id')
}

/** Récupère la liste des contre-offres pending */
export async function fetchCounterOffers(userId: string): Promise<CounterOffer[]> {
  const resp = await axios.get<CounterOffer[]>(
    `http://192.168.1.25:3000/api/contre-offres/pending/${userId}`
  )
  return resp.data
}

/** Accepte une contre-offre */
export async function acceptCounterOffer(counterOfferId: number): Promise<string|undefined> {
  const resp = await axios.post(
    `http://192.168.1.25:3000/api/contre-offres/${counterOfferId}/accept`
  )
  return resp.data.conversationId
}

/** Décline une contre-offre */
export async function declineCounterOffer(counterOfferId: number): Promise<void> {
  await axios.delete(
    `http://192.168.1.25:3000/api/contre-offres/${counterOfferId}`
  )
}
