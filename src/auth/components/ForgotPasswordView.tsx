// src/components/ForgotPasswordView.tsx
import React from 'react'
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet,
  ActivityIndicator
} from 'react-native'
import CountryPicker from 'react-native-country-picker-modal'
import Ionicons from 'react-native-vector-icons/Ionicons'

interface Props {
  phone: string
  setPhone: (v: string) => void
  countryCode: string
  callingCode: string
  pickerVisible: boolean
  setPickerVisible: (v: boolean) => void
  onSelectCountry: (c: any) => void
  handleSendOtp: () => void
  goBack: () => void
  loading: boolean
}

export default function ForgotPasswordView({
  phone, setPhone,
  countryCode, callingCode,
  pickerVisible, setPickerVisible,
  onSelectCountry,
  handleSendOtp, goBack,
  loading
}: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={goBack}>
        <Ionicons name="arrow-back" size={24} color="#1E3A8A" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Forgot Password ?</Text>
        <Text style={styles.subtitle}>
          Don’t worry! It happens, please enter your phone number linked with your account.
        </Text>

        <Text style={styles.label}>Phone</Text>
        <View style={styles.phoneInputWrapper}>
          <TouchableOpacity
            style={styles.prefix}
            onPress={() => setPickerVisible(true)}
          >
            <Text style={styles.callingCode}>+{callingCode}</Text>
          </TouchableOpacity>
          <CountryPicker
            countryCode={countryCode as any}
            withCallingCode
            visible={pickerVisible}
            withFilter
            withFlag={false}
            renderFlagButton={() => null}
            onSelect={onSelectCountry}
            onClose={() => setPickerVisible(false)}
          />
          <TextInput
            style={styles.phoneInput}
            placeholder="Enter your Phone number"
            placeholderTextColor="#6B7280"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSendOtp}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.sendText}>Send code</Text>
          }
        </TouchableOpacity>
      </View>

      <Text style={styles.terms}>
        By continuing, you accept the User agreement and Privacy Policy
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#F9FAFB',
    paddingHorizontal: 20, paddingTop: 50
  },
  backButton: {
    position: 'absolute', top: 50, left: 20, zIndex: 10
  },
  content: {
    flex: 1, justifyContent: 'flex-end', marginBottom: 60
  },
  title: {
    fontSize: 22, fontWeight: 'bold',
    color: '#1E3A8A', marginBottom: 8, marginLeft: 5
  },
  subtitle: {
    fontSize: 13, color: '#6B7280',
    marginBottom: 30, marginLeft: 5, width: '90%'
  },
  label: {
    fontSize: 14, color: '#1E3A8A',
    fontWeight: 'bold', marginBottom: 8, marginLeft: 5
  },
  phoneInputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderColor: '#2563EB', borderWidth: 1,
    borderRadius: 50, height: 50,
    paddingHorizontal: 15, marginBottom: 30
  },
  prefix: {
    flexDirection: 'row', alignItems: 'center',
    marginRight: 10
  },
  callingCode: {
    fontSize: 16, color: '#111827'
  },
  phoneInput: {
    flex: 1, fontSize: 16, color: '#111827'
  },
  sendButton: {
    backgroundColor: '#0B63CE',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    width: '100%'
  },
  sendText: {
    color: '#fff', fontSize: 16, fontWeight: 'bold'
  },
  terms: {
    position: 'absolute', bottom: 15,
    left: 20, right: 20,
    textAlign: 'center', fontSize: 9, color: '#999'
  }
})
