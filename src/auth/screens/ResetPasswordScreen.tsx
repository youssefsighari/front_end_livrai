// src/screens/ResetPasswordScreen.tsx
import React from 'react'
import ResetPasswordView from '../components/ResetPasswordView'
import { useResetPasswordViewModel } from '../viewmodels/useResetPasswordViewModel'

export default function ResetPasswordScreen() {
  const vm = useResetPasswordViewModel()
  return <ResetPasswordView {...vm} />
}
