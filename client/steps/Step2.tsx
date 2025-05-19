// Step2.tsx
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import type { GooglePlaceData, GooglePlaceDetail } from 'react-native-google-places-autocomplete';
import type { RootStackParamList } from '../../types';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';

type Step2RouteProp = RouteProp<RootStackParamList, 'Step2'>;
type Coord = { latitude: number; longitude: number };

const { width, height } = Dimensions.get('window');

export default function Step2() {
  const mapRef = useRef<MapView>(null);
  const route = useRoute<Step2RouteProp>();
  const navigation = useNavigation<any>();
  const { departure, departureCoord } = route.params;

  const [marker, setMarker] = useState<Coord | null>(null);
  const [arrival, setArrival] = useState<string>('');
  const [arrivalCoord, setArrivalCoord] = useState<Coord | null>(null);

  const handlePlaceSelected = (
    data: GooglePlaceData,
    details: GooglePlaceDetail | null
  ) => {
    if (!details?.geometry?.location) return;
    const { lat, lng } = details.geometry.location;
    const coord: Coord = { latitude: lat, longitude: lng };
    setMarker(coord);
    setArrival(data.description);
    setArrivalCoord(coord);
    mapRef.current?.animateToRegion(
      { ...coord, latitudeDelta: 0.05, longitudeDelta: 0.05 },
      1000
    );
  };

  const goNext = () => {
    if (!arrivalCoord) return;
    navigation.navigate('Step3', {
      departure,
      departureCoord,
      arrival,
      arrivalCoord,
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          ...departureCoord,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker coordinate={departureCoord} />
        {marker && <Marker coordinate={marker} />}
        {arrivalCoord && (
          <Polyline
            coordinates={[departureCoord, arrivalCoord]}
            strokeColor="#0077b6"
            strokeWidth={4}
          />
        )}
      </MapView>

      <View style={styles.bottomContainer}>
        <Text style={styles.title}>Planifiez votre offre</Text>

        <Text style={styles.label}>Departure</Text>
        <View style={styles.searchInput}>
          <Text style={[styles.input, { paddingVertical: 10 }]}>
            {departure}
          </Text>
        </View>

        <Text style={[styles.label, { marginTop: 16 }]}>Arrival</Text>
        <View style={styles.searchInput}>
          <GooglePlacesAutocomplete
            placeholder="Where to?"
            fetchDetails
            onPress={handlePlaceSelected}
            query={{
              key: 'AIzaSyDzWavfORKMrx-wTayvO86muVXU5G7EIrI',
              language: 'en',
            }}
            styles={{
              textInput: styles.input,
              listView: { backgroundColor: 'white' },
            }}
            enablePoweredByContainer={false}
            textInputProps={{
              keyboardShouldPersistTaps: 'handled',
            }}
          />
        </View>

        {/* ← Ici : bouton Next */}
        <TouchableOpacity
          style={[
            styles.nextBtn,
            (!arrival || !arrivalCoord) && styles.nextBtnDisabled
          ]}
          disabled={!arrival || !arrivalCoord}
          onPress={goNext}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width, height: height * 0.3 },
  bottomContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    marginTop: -30,
  },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 12, fontWeight: 'bold', color: '#000', marginBottom: 4 },
  searchInput: {
    borderWidth: 1,
    borderColor: '#0077b6',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  },
  input: { flex: 1, height: 40, paddingHorizontal: 10 },
  nextBtn: {
    marginTop: 20,
    backgroundColor: '#0077b6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextBtnDisabled: {
    backgroundColor: '#aac',
  },
  nextBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
