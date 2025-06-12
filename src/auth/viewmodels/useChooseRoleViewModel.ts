// src/viewmodels/useChooseRoleViewModel.ts
import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export const useChooseRoleViewModel = () => {
  const [selectedRole, setSelectedRole] = useState<'agent' | 'client' | null>(null);
  const navigation = useNavigation<any>();

  const handleSelect = (role: 'agent' | 'client') => {
    setSelectedRole(role);
  };

  const handleNext = () => {
    if (selectedRole) {
      navigation.navigate('RegisterScreen', { role: selectedRole });
    } else {
      Alert.alert('Erreur', 'Veuillez choisir votre rôle avant de continuer');
    }
  };

  const goBack = () => navigation.goBack();

  return {
    selectedRole,
    handleSelect,
    handleNext,
    goBack,
  };
};
