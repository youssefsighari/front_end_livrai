import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native'
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps'
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete'
import type { Coord } from '../viewmodels/useStep2ViewModel'

const { width, height } = Dimensions.get('window')

interface Props {
  mapRef: React.RefObject<MapView>
  departure: string
  departureCoord: Coord
  marker: Coord | null
  arrival: string
  routeCoords: Coord[]
  onPlaceSelected: (
    data: { description: string },
    details: { geometry?: { location: { lat: number; lng: number } } } | null
  ) => void
  onNext: () => void
}

export default function Step2View({
  mapRef,
  departure,
  departureCoord,
  marker,
  arrival,
  routeCoords,
  onPlaceSelected,
  onNext,
}: Props) {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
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
        onMapReady={() => {
          if (routeCoords.length) {
            mapRef.current?.fitToCoordinates(routeCoords, {
              edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
              animated: true,
            })
          }
        }}
      >
        <Marker coordinate={departureCoord} />
        {marker && <Marker coordinate={marker} pinColor="green" />}

        {routeCoords.length > 0 ? (
          <Polyline coordinates={routeCoords} strokeWidth={4} strokeColor="#0077b6" />
        ) : (
          marker && (
            <Polyline
              coordinates={[departureCoord, marker]}
              strokeWidth={4}
              strokeColor="#0077b6"
            />
          )
        )}
      </MapView>

      <View style={styles.bottomContainer}>
        <Text style={styles.title}>Planifiez votre offre</Text>

        <Text style={styles.label}>Departure</Text>
        <View style={styles.searchInput}>
          <Text style={[styles.input, { paddingVertical: 10 }]}>{departure}</Text>
        </View>

        <Text style={[styles.label, { marginTop: 16 }]}>Arrival</Text>
        <View style={styles.searchInput}>
          <GooglePlacesAutocomplete
            placeholder="Where to?"
            fetchDetails
            onPress={onPlaceSelected}
            query={{
              key: 'AIzaSyDzWavfORKMrx-wTayvO86muVXU5G7EIrI',
              language: 'en',
            }}
            styles={{
              textInput: styles.input,
              listView: { backgroundColor: 'white' },
            }}
            enablePoweredByContainer={false}
            textInputProps={{ keyboardShouldPersistTaps: 'handled' }}
          />
        </View>

        <TouchableOpacity
          style={[styles.nextBtn, (!arrival || !marker) && styles.nextBtnDisabled]}
          disabled={!arrival || !marker}
          onPress={onNext}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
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
    paddingBottom: 80,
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
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 70,
    backgroundColor: '#0077b6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextBtnDisabled: { backgroundColor: '#aac' },
  nextBtnText: { color: '#fff', fontWeight: '600' },
})
