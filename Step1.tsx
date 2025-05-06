import React, { useRef, useState } from 'react';
import 'react-native-get-random-values';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import type { GooglePlaceData, GooglePlaceDetail } from 'react-native-google-places-autocomplete';

// Type for marker coordinate
type Coord = { latitude: number; longitude: number };

const { width, height } = Dimensions.get('window');

export default function Step1() {
  const mapRef = useRef<MapView>(null);
  const [marker, setMarker] = useState<Coord | null>(null);

  const handlePlaceSelected = (
    _data: GooglePlaceData,
    details: GooglePlaceDetail | null
  ) => {
    if (!details?.geometry?.location) return;
    const { lat, lng } = details.geometry.location;
    const coordinate: Coord = { latitude: lat, longitude: lng };

    // Update marker
    setMarker(coordinate);
    // Center map on selected location
    mapRef.current?.animateToRegion(
      { ...coordinate, latitudeDelta: 0.05, longitudeDelta: 0.05 },
      1000
    );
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
          latitude: 36.8065,
          longitude: 10.1815,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {marker && <Marker coordinate={marker} />}
      </MapView>

      <View style={styles.bottomContainer}>
        <Text style={styles.title}>Planifiez votre offre</Text>

        <Text style={styles.label}>Departure</Text>

        <View style={styles.searchInput}>
          <GooglePlacesAutocomplete
            placeholder="From where?"
            fetchDetails={true}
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
            predefinedPlaces={[]}
            textInputProps={{
              onFocus: () => {},
              onBlur: () => {},
              onChangeText: () => {},
              keyboardShouldPersistTaps: 'handled',
            }}
          />

        
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width,
    height: height * 0.3,
  },
  bottomContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    marginTop: -30,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#0077b6',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  },
  input: {
    flex: 1,
    height: 40,
    paddingHorizontal: 10,
  },
  icon: {
    marginLeft: 4,
  },
});