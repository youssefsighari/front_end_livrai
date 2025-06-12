// src/viewmodels/useResetPasswordViewModel.ts
import { useState } from 'react'
import { Alert } from 'react-native'
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import { resetPassword } from '../services/OtpService'

type RootStackParamList = {
  OtpVerification: { phone: string }
  ResetPassword: { phone: string }
  Login: undefined
}

export function useResetPasswordViewModel() {
  const navigation = useNavigation<any>()
  const route = useRoute<RouteProp<RootStackParamList, 'ResetPassword'>>()
  const { phone } = route.params

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const togglePasswordVisibility = (type: 'main' | 'confirm') => {
    if (type === 'main') {
      setShowPassword(v => !v)
      if (!showPassword) setTimeout(() => setShowPassword(false), 5000)
    } else {
      setShowConfirmPassword(v => !v)
      if (!showConfirmPassword) setTimeout(() => setShowConfirmPassword(false), 5000)
    }
  }

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs')
      return
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas')
      return
    }
    setLoading(true)
    try {
      await resetPassword(phone, newPassword)
      Alert.alert('Succès', 'Mot de passe réinitialisé !')
      navigation.replace('Login')
    } catch (e: any) {
      Alert.alert('Erreur', e.message || 'Impossible de contacter le serveur')
    } finally {
      setLoading(false)
    }
  }

  const goBack = () => navigation.goBack()

  return {
    newPassword, setNewPassword,
    confirmPassword, setConfirmPassword,
    showPassword, showConfirmPassword,
    togglePasswordVisibility,
    handleResetPassword,
    goBack,
    loading,
  }
}
