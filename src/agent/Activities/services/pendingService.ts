// src/services/pendingService.ts
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type Produit = {
  libelle: string
  quantite: number
}

export type Offre = {
  id: number
  departure: string
  arrival: string
  title: string
  status?: string
  deliveryDate?: string
  category?: string
  totalDistance?: string
  produits: Produit[]
}


export async function getUserId(): Promise<string | null> {
  return AsyncStorage.getItem('user_id')
}


export async function fetchPendingOffres(userId: string): Promise<Offre[]> {
  const resp = await axios.get<Offre[]>(
    `http://192.168.1.25:3000/api/offres/offres-pending/${userId}`
  )
  return resp.data.map(o => ({ ...o, produits: o.produits || [] }))
}
