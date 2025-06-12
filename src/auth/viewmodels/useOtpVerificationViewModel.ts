// src/viewmodels/useOtpVerificationViewModel.ts
import { useState } from 'react'
import { Alert } from 'react-native'
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import { verifyOtp } from '../services/OtpService'

type RootStackParamList = {
  ForgotPassword: undefined
  OtpVerification: { phone: string }
  ResetPassword: { phone: string }
}

export function useOtpVerificationViewModel() {
  const navigation = useNavigation<any>()
  const route = useRoute<RouteProp<RootStackParamList, 'OtpVerification'>>()
  const { phone } = route.params

  const [otp, setOtp] = useState<string[]>(['', '', '', ''])
  const [loading, setLoading] = useState(false)

  const handleChange = (text: string, index: number) => {
    if (/^\d?$/.test(text)) {
      const next = [...otp]
      next[index] = text
      setOtp(next)
      if (text && index < 3) {
        // le focus sera géré dans la View via refs
      }
    }
  }

  const handleVerifyOtp = async () => {
    const code = otp.join('')
    if (code.length !== 4) {
      Alert.alert('Erreur', 'Veuillez entrer les 4 chiffres de l’OTP')
      return
    }
    setLoading(true)
    try {
      await verifyOtp(phone, code)
      Alert.alert('Succès', 'OTP valide !')
      navigation.navigate('ResetPasswordScreen', { phone })
    } catch (e: any) {
      Alert.alert('Erreur', e.message || 'Problème de connexion')
    } finally {
      setLoading(false)
    }
  }

  const goBack = () => navigation.goBack()

  return {
    otp,
    handleChange,
    handleVerifyOtp,
    goBack,
    loading,
  }
}
