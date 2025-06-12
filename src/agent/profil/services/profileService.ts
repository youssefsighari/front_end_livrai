// src/services/profileService.ts
import AsyncStorage from '@react-native-async-storage/async-storage'

export type UserProfile = {
  username: string
  phone: string
  avatar?: string
}

/** Récupère le token JWT */
async function getToken(): Promise<string> {
  const token = await AsyncStorage.getItem('token')
  if (!token) throw new Error('Token manquant')
  return token
}

/** Charge le profil depuis l’API */
export async function fetchProfile(): Promise<UserProfile> {
  const token = await getToken()
  const resp = await fetch('http://192.168.1.25:3000/api/user/profile', {
    headers: { Authorization: `Bearer ${token}` }
  })
  const data = await resp.json()
  if (!resp.ok) throw new Error(data.message || 'Échec chargement profil')
  return {
    username: data.username,
    phone: data.phone,
    avatar: data.avatar
  }
}

/** Mets à jour le username ou le phone */
export async function patchProfileField(
  field: 'username' | 'phone',
  value: string
): Promise<string> {
  const token = await getToken()
  const resp = await fetch('http://192.168.1.25:3000/api/user/profile', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ [field]: value })
  })
  const data = await resp.json()
  if (!resp.ok) throw new Error(data.message || 'Échec MAJ profil')
  return data[field]
}

/** Upload de l’avatar */
export async function uploadAvatar(uri: string): Promise<string> {
  const token = await getToken()
  const formData = new FormData()
  const filename = uri.split('/').pop()!
  formData.append('avatar', { uri, name: filename, type: 'image/jpeg' } as any)
  const resp = await fetch('http://192.168.1.25:3000/api/user/avatar', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: formData
  })
  const data = await resp.json()
  if (!resp.ok) throw new Error(data.message || 'Échec upload')
  return data.avatar
}
