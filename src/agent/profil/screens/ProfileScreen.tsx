// src/screens/ProfileScreen.tsx
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../../../../types'
import { useProfileViewModel } from '../viewmodels/useProfileViewModel'
import { ProfileView } from '../components/ProfileView'

type ProfileNavProp = NativeStackNavigationProp<RootStackParamList, 'Profile'>

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileNavProp>()
  const vm = useProfileViewModel()

  const goLogin = () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })

  return (
    <ProfileView
      username={vm.username}
      phone={vm.phone}
      avatarUri={vm.avatarUri}
      editingField={vm.editingField}
      setUsername={vm.setUsername}
      setPhone={vm.setPhone}
      setEditingField={vm.setEditingField}
      updateField={vm.updateField}
      changeAvatar={vm.changeAvatar}
      logout={vm.logout}
      navigateToLogin={goLogin}
    />
  )
}
