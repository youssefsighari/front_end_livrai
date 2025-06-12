// src/screens/RegisterScreen.tsx
import React from 'react';
import RegisterView from '../components/RegisterView';
import { useRegisterViewModel } from '../viewmodels/useRegisterViewModel';

export default function RegisterScreen() {
  const vm = useRegisterViewModel();
  return <RegisterView {...vm} />;
}
