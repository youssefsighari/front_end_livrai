// src/viewmodels/useProfileViewModel.ts
import { useState, useEffect } from 'react'
import { Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {
  fetchProfile,
  patchProfileField,
  uploadAvatar,
  UserProfile
} from '../services/profileService'

export function useProfileViewModel() {
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [avatarUri, setAvatarUri] = useState<string | null>(null)
  const [editingField, setEditingField] = useState<'username' | 'phone' | null>(null)

  // Chargement initial des données
  useEffect(() => {
    (async () => {
      try {
        const [su, sp] = await Promise.all([
          AsyncStorage.getItem('username'),
          AsyncStorage.getItem('phone')
        ])
        if (su) setUsername(su)
        if (sp) setPhone(sp)
        const prof = await fetchProfile()
        setUsername(prof.username)
        setPhone(prof.phone)
        if (prof.avatar) setAvatarUri(prof.avatar)
      } catch (err: any) {
        console.error(err)
      }
    })()
  }, [])

  const updateField = async (field: 'username' | 'phone', value: string) => {
    try {
      const updated = await patchProfileField(field, value)
      if (field === 'username') setUsername(updated)
      else setPhone(updated)
      await AsyncStorage.setItem(field, updated)
      setEditingField(null)
      Alert.alert('Succès', `${field} mis à jour`)
    } catch (err: any) {
      Alert.alert('Erreur', err.message)
    }
  }

  const changeAvatar = async (uri: string) => {
    try {
      const newUri = await uploadAvatar(uri)
      setAvatarUri(newUri)
    } catch (err: any) {
      Alert.alert('Erreur', err.message)
    }
  }

  const logout = async (onReset: () => void) => {
    try {
      await AsyncStorage.multiRemove(['token', 'username', 'phone'])
      onReset()
    } catch {
      Alert.alert('Erreur', 'Impossible de se déconnecter')
    }
  }

  return {
    username,
    phone,
    avatarUri,
    editingField,
    setUsername,
    setPhone,
    setEditingField,
    updateField,
    changeAvatar,
    logout
  }
}
