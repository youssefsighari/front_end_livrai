// src/services/OtpService.ts
export const sendOtp = async (phone: string) => {
  const resp = await fetch('http://192.168.1.25:3000/api/otp/send-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone }),
  })
  const data = await resp.json()
  if (!resp.ok) throw new Error(data.message || "Échec de l'envoi de l'OTP")
  return data
}


// src/services/OtpService.ts
export const verifyOtp = async (phone: string, code: string) => {
  const resp = await fetch('http://192.168.1.25:3000/api/otp/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, otp: code }),
  })
  if (!resp.ok) {
    throw new Error('OTP incorrect')
  }
  return resp.json()
}


export const resetPassword = async (phone: string, newPassword: string) => {
  const resp = await fetch('http://192.168.1.25:3000/api/otp/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, newPassword }),
  })
  const data = await resp.json()
  if (!resp.ok) {
    throw new Error(data.message || "Échec de la réinitialisation")
  }
  return data
}