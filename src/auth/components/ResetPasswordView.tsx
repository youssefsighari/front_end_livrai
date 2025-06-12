// src/components/ResetPasswordView.tsx
import React from 'react'
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform,
  TouchableWithoutFeedback, Keyboard,
  ScrollView, ActivityIndicator
} from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'

interface Props {
  newPassword: string
  setNewPassword: (v: string) => void
  confirmPassword: string
  setConfirmPassword: (v: string) => void
  showPassword: boolean
  showConfirmPassword: boolean
  togglePasswordVisibility: (type: 'main' | 'confirm') => void
  handleResetPassword: () => void
  goBack: () => void
  loading: boolean
}

export default function ResetPasswordView({
  newPassword, setNewPassword,
  confirmPassword, setConfirmPassword,
  showPassword, showConfirmPassword,
  togglePasswordVisibility,
  handleResetPassword,
  goBack,
  loading
}: Props) {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <Ionicons name="arrow-back" size={24} color="#1E3A8A" />
          </TouchableOpacity>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Create new password</Text>
            <Text style={styles.subtitle}>
              Your new password must be unique from those previously used
            </Text>

            <Text style={styles.label}>New Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter new password"
                secureTextEntry={!showPassword}
                value={newPassword}
                onChangeText={setNewPassword}
              />
              <TouchableOpacity onPress={() => togglePasswordVisibility('main')}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={24}
                  color="#1E3A8A"
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Confirm new password"
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TouchableOpacity onPress={() => togglePasswordVisibility('confirm')}>
                <Ionicons
                  name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={24}
                  color="#1E3A8A"
                />
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={styles.bottom}>
            <TouchableOpacity style={styles.button} onPress={handleResetPassword} disabled={loading}>
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={styles.buttonText}>Reset password</Text>
              }
            </TouchableOpacity>
            <Text style={styles.terms}>
              By continuing, you accept the User agreement and Privacy Policy
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#F9FAFB',
    paddingHorizontal: 25, paddingTop: 150,
    justifyContent: 'space-between'
  },
  scrollContent: { paddingBottom: 20 },
  backButton: { position: 'absolute', top: 40, left: 20, zIndex: 10 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1E3A8A', marginBottom: 5 },
  subtitle: { color: '#6B7280', fontSize: 13, marginBottom: 30 },
  label: { fontWeight: '600', color: '#1F2937', marginBottom: 6, marginTop: 15 },
  passwordContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F0F9FF', borderColor: '#ccc',
    borderWidth: 1, borderRadius: 25,
    paddingHorizontal: 15, marginVertical: 10, width: '100%',
  },
  passwordInput: { flex: 1, height: 50, fontSize: 16 },
  bottom: { paddingBottom: 20 },
  button: {
    backgroundColor: '#0B63CE', paddingVertical: 15,
    borderRadius: 25, alignItems: 'center',
    width: '100%', marginBottom: 60
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  terms: { fontSize: 9, color: '#999', textAlign: 'center' },
})
