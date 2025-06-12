// src/views/ProfileView.tsx
import React from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  Image
} from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { launchImageLibrary, ImageLibraryOptions } from 'react-native-image-picker'

const { width } = Dimensions.get('window')
const avatarSize = 100

type Props = {
  username: string
  phone: string
  avatarUri: string | null
  editingField: 'username' | 'phone' | null
  setUsername: (v: string) => void
  setPhone: (v: string) => void
  setEditingField: (f: 'username' | 'phone' | null) => void
  updateField: (f: 'username' | 'phone', v: string) => void
  changeAvatar: (uri: string) => void
  logout: (onReset: () => void) => void
  navigateToLogin: () => void
}

export function ProfileView({
  username,
  phone,
  avatarUri,
  editingField,
  setUsername,
  setPhone,
  setEditingField,
  updateField,
  changeAvatar,
  logout,
  navigateToLogin
}: Props) {
  const pickFromGallery = () => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      maxWidth: 800,
      maxHeight: 800,
      quality: 0.8
    }
    launchImageLibrary(options, res => {
      if (res.assets?.[0]?.uri) changeAvatar(res.assets[0].uri)
    })
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
        )}
        <TouchableOpacity style={styles.avatarEdit} onPress={pickFromGallery}>
          <Ionicons name="create-outline" size={20} color="#0077B6" />
        </TouchableOpacity>
      </View>

      {/* Username Field */}
      <View style={styles.fieldWrapper}>
        <Text style={styles.fieldLabel}>Username</Text>
        <View style={styles.field}>
          <Ionicons
            name="person-outline"
            size={20}
            color="#0077B6"
            style={styles.fieldIcon}
          />
          <TextInput
            style={styles.input}
            value={username}
            editable={editingField === 'username'}
            onChangeText={setUsername}
          />
          <TouchableOpacity
            onPress={() => {
              if (editingField === 'username') updateField('username', username)
              else setEditingField('username')
            }}
          >
            <Ionicons
              name={editingField === 'username' ? 'checkmark-outline' : 'create-outline'}
              size={18}
              color="#0077B6"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Phone Field */}
      <View style={styles.fieldWrapper}>
        <Text style={styles.fieldLabel}>Phone</Text>
        <View style={styles.field}>
          <Ionicons
            name="call-outline"
            size={20}
            color="#0077B6"
            style={styles.fieldIcon}
          />
          <TextInput
            style={styles.input}
            value={phone}
            editable={editingField === 'phone'}
            onChangeText={setPhone}
          />
          <TouchableOpacity
            onPress={() => {
              if (editingField === 'phone') updateField('phone', phone)
              else setEditingField('phone')
            }}
          >
            <Ionicons
              name={editingField === 'phone' ? 'checkmark-outline' : 'create-outline'}
              size={18}
              color="#0077B6"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Payment Method */}
      <Text style={styles.sectionTitle}>Main Payment Method</Text>
      <TouchableOpacity
        style={[styles.radioRow, styles.centeredRow]}
        onPress={() => {}}
      >
        <Ionicons
          name="radio-button-on"
          size={20}
          color="#0077B6"
        />
        <Text style={styles.radioLabel}>Paypal 1</Text>
      </TouchableOpacity>

      {/* Add another */}
      <TouchableOpacity
        style={[styles.addRow, styles.centeredRow]}
        onPress={() => {}}
      >
        <Ionicons name="add-circle-outline" size={20} color="#0077B6" />
        <Text style={styles.addLabel}>Add another payment method</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => logout(navigateToLogin)}
      >
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { paddingBottom: 400, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#005f9e',
    height: 120,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  avatarWrapper: { alignItems: 'center', marginTop: -avatarSize / 2 },
  avatar: {
    width: avatarSize,
    height: avatarSize,
    borderRadius: avatarSize / 2,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarImage: { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 },
  avatarText: { fontSize: 40, color: '#888' },
  avatarEdit: {
    position: 'absolute',
    right: (width - avatarSize) / 2 - 10,
    bottom: 0,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4
  },
  fieldWrapper: {
    marginBottom: 16,
    width: width * 0.8,
    alignSelf: 'center',
    alignItems: 'flex-start'
  },
  fieldLabel: {
    alignSelf: 'flex-start',
    marginLeft: width * 0.05,
    marginBottom: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937'
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    width: width * 0.8,
    backgroundColor: '#F0F9FF',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 50
  },
  fieldIcon: { marginRight: 12 },
  input: { flex: 1, color: '#111827' },
  sectionTitle: {
    marginHorizontal: width * 0.05,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12
  },
  centeredRow: { alignSelf: 'center' },
  radioRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  radioLabel: { marginLeft: 12, fontSize: 16, color: '#111827' },
  addRow: { flexDirection: 'row', alignItems: 'center' },
  addLabel: { marginLeft: 12, fontSize: 14, color: '#0077B6' },
  logoutButton: {
    alignSelf: 'center',
    marginTop: 24,
    backgroundColor: '#005f9e',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 25
  },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: '600' }
})
