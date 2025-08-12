import { useState } from 'react'
import { Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { Country } from 'react-native-country-picker-modal'
import type { CountryCode } from 'react-native-country-picker-modal'
import { register } from '../services/AuthService'

export const useRegisterViewModel = () => {
  const nav = useNavigation<any>()
  const { role } = useRoute<any>().params || { role: 'armateur' }

  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [countryCode, setCountryCode] = useState<CountryCode>('TN')
  const [callingCode, setCallingCode] = useState('216')
  const [countryPickerVisible, setCountryPickerVisible] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSelectCountry = (c: Country) => {
    setCountryCode(c.cca2)
    setCallingCode(c.callingCode[0])
  }

  const togglePasswordVisibility = (which: 'main' | 'confirm') => {
    if (which === 'main') {
      setShowPassword(v => !v)
      if (!showPassword) setTimeout(() => setShowPassword(false), 5000)
    } else {
      setShowConfirmPassword(v => !v)
      if (!showConfirmPassword) setTimeout(() => setShowConfirmPassword(false), 5000)
    }
  }

  const handleRegister = async () => {
    if (!username || !phone || !password || !confirmPassword) {
      return Alert.alert('Erreur', 'Veuillez remplir tous les champs')
    }

    // Vérification de la complexité du mot de passe
    const passwordRegex = /^(?=.*[A-Z]).{8,}$/
    if (!passwordRegex.test(password)) {
      return Alert.alert(
        'Erreur',
        'Le mot de passe doit contenir au moins 8 caractères, dont au moins une majuscule'
      )
    }

    if (password !== confirmPassword) {
      return Alert.alert('Erreur', 'Les mots de passe doivent être identiques')
    }

    setLoading(true)
    try {
      const { token, userId } = await register(username, phone, password, role)
      await AsyncStorage.multiSet([
        ['token', token],
        ['userId', userId.toString()],
        ['role', role],
        ['username', username],
        ['phone', phone],
      ])
      nav.replace('Login')
    } catch (e: any) {
      Alert.alert('Erreur', e.message || 'Serveur injoignable')
    } finally {
      setLoading(false)
    }
  }

  return {
    username, setUsername,
    phone, setPhone,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    countryCode, callingCode,
    countryPickerVisible,
    setCountryPickerVisible,
    showPassword,
    showConfirmPassword,
    onSelectCountry,
    togglePasswordVisibility,
    handleRegister,
    goBack: () => nav.replace('WelcomeScreen'),
    goToLogin: () => nav.replace('Login'),
    loading
  }
}
