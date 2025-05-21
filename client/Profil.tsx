import React, { useState, useEffect } from 'react';import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  Image,
  Alert,
  Platform
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary, ImageLibraryOptions } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ProfileField = 'username' | 'phone';

export default function ProfileScreen() {
  const [username, setUsername] = useState('');
  const [phone,    setPhone]    = useState('');
  const [paymentMethod, setPaymentMethod] = useState('paypal1');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  const editField = (field: ProfileField) => {
    console.log('Edit', field);
    // ouvrir modal ou écran d'édition
  };

  const addPaymentMethod = () => {
    console.log('Add payment method');
  };

  const pickFromGallery = () => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      maxWidth: 800,
      maxHeight: 800,
      quality: 0.8,
    };
    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        // utilisateur a annulé
        return;
      }
      if (response.errorCode) {
        Alert.alert('Erreur', 'Impossible de sélectionner l’image');
        return;
      }
      const uri = response.assets && response.assets[0].uri;
      if (uri) setAvatarUri(uri);
    });
  };

  const onPressAvatar = () => {
    // Sur Android/iOS on propose directement la galerie
    pickFromGallery();
  };

  useEffect(() => {
  (async () => {
    const storedUsername = await AsyncStorage.getItem('username');
    const storedPhone    = await AsyncStorage.getItem('phone');
    if (storedUsername) setUsername(storedUsername);
    if (storedPhone)    setPhone(storedPhone);
  })();
}, []);


  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        
      </View>

      {/* Avatar dynamique */}
      <View style={styles.avatarWrapper}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
        )}
        <TouchableOpacity style={styles.avatarEdit} onPress={onPressAvatar}>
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
            editable={false}
          />
          <TouchableOpacity onPress={() => editField('username')}>
            <Ionicons name="create-outline" size={18} color="#0077B6" />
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
            editable={false}
          />
          <TouchableOpacity onPress={() => editField('phone')}>
            <Ionicons name="create-outline" size={18} color="#0077B6" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Payment Method */}
      <Text style={styles.sectionTitle}>Main Payment Method</Text>
      <TouchableOpacity
        style={[styles.radioRow, styles.centeredRow]}
        onPress={() => setPaymentMethod('paypal1')}
      >
        <Ionicons
          name={paymentMethod === 'paypal1' ? 'radio-button-on' : 'radio-button-off'}
          size={20}
          color="#0077B6"
        />
        <Text style={styles.radioLabel}>Paypal 1</Text>
      </TouchableOpacity>

      {/* Add another */}
      <TouchableOpacity
        style={[styles.addRow, styles.centeredRow]}
        onPress={addPaymentMethod}
      >
        <Ionicons name="add-circle-outline" size={20} color="#0077B6" />
        <Text style={styles.addLabel}>Add another payment method</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const { width } = Dimensions.get('window');
const avatarSize = 100;

const styles = StyleSheet.create({
  container: {
    paddingBottom: 400,
    backgroundColor: '#fff'
  },
  header: {
    backgroundColor: '#005f9e',
    height: 120,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold'
  },
  avatarWrapper: {
    alignItems: 'center',
    marginTop: -avatarSize / 2
  },
  avatar: {
    width: avatarSize,
    height: avatarSize,
    borderRadius: avatarSize / 2,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarImage: {
    width: avatarSize,
    height: avatarSize,
    borderRadius: avatarSize / 2
  },
  avatarText: {
    fontSize: 40,
    color: '#888'
  },
  avatarEdit: {
    position: 'absolute',
    right: (width - avatarSize) / 2 - 10,
    bottom: 0,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4
  },
  name: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12
  },
  email: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 24
  },
  fieldWrapper: {
    marginBottom: 16,
    width: width * 0.8,    // même largeur que ton champ
    alignSelf: 'center',   // centre le wrapper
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
  fieldIcon: {
    marginRight: 12
  },
  input: {
    flex: 1,
    color: '#111827'
  },
  sectionTitle: {
    marginHorizontal: width * 0.05,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12
  },
  centeredRow: {
    alignSelf: 'center'
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16
  },
  radioLabel: {
    marginLeft: 12,
    fontSize: 16,
    color: '#111827'
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  addLabel: {
    marginLeft: 12,
    fontSize: 14,
    color: '#0077B6'
  }
});
