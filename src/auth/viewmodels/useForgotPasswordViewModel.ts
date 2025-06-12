// src/viewmodels/useForgotPasswordViewModel.ts
import { useState } from 'react'
import { Alert } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { Country } from 'react-native-country-picker-modal'
import type { CountryCode } from 'react-native-country-picker-modal'
import { sendOtp } from '../services/OtpService'

export function useForgotPasswordViewModel() {
  const navigation = useNavigation<any>()

  // états
  const [phone, setPhone] = useState<string>('')
  const [countryCode, setCountryCode] = useState<CountryCode>('TN')
  const [callingCode, setCallingCode] = useState<string>('216')
  const [pickerVisible, setPickerVisible] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  // handlers
  const onSelectCountry = (c: Country) => {
    setCountryCode(c.cca2)
    setCallingCode(c.callingCode[0])
  }

  const handleSendOtp = async () => {
    if (!phone) {
      Alert.alert('Erreur', 'Veuillez entrer votre numéro de téléphone')
      return
    }
    setLoading(true)
    try {
      await sendOtp(phone)
      Alert.alert('Succès', 'Un code OTP a été généré et envoyé par SMS')
      navigation.navigate('OtpVerificationScreen', { phone })
    } catch (err: any) {
      Alert.alert('Erreur', err.message || "Impossible de contacter le serveur")
    } finally {
      setLoading(false)
    }
  }

  const goBack = () => navigation.goBack()

  return {
    phone, setPhone,
    countryCode, callingCode,
    pickerVisible, setPickerVisible,
    onSelectCountry,
    handleSendOtp,
    goBack,
    loading,
  }
}
