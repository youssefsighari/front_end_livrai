// src/screens/OtpVerificationScreen.tsx
import React from 'react'
import OtpVerificationView from '../components/OtpVerificationView'
import { useOtpVerificationViewModel } from '../viewmodels/useOtpVerificationViewModel'

export default function OtpVerificationScreen() {
  const vm = useOtpVerificationViewModel()
  return <OtpVerificationView {...vm} />
}
