// src/screens/ForgotPasswordScreen.tsx
import React from 'react'
import ForgotPasswordView from '../components/ForgotPasswordView'
import { useForgotPasswordViewModel } from '../viewmodels/useForgotPasswordViewModel'

export default function ForgotPasswordScreen() {
  const vm = useForgotPasswordViewModel()
  return <ForgotPasswordView {...vm} />
}
