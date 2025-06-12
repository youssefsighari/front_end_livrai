// src/screens/LoginScreen.tsx
import React from 'react';
import LoginView from '../components/LoginView';
import { useLoginViewModel } from '../viewmodels/useLoginViewModel';

export default function LoginScreen() {
  const vm = useLoginViewModel();
  return <LoginView {...vm} />;
}
