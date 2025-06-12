import { useState, useRef } from 'react'
import { Alert } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { GooglePlaceData, GooglePlaceDetail } from 'react-native-google-places-autocomplete'

export type Coord = { latitude: number; longitude: number }

export function useStep1ViewModel() {
  const navigation = useNavigation<any>()
  const mapRef = useRef<any>(null)

  const [marker, setMarker] = useState<Coord | null>(null)
  const [departure, setDeparture] = useState<string>('')
  const [departureCoord, setDepartureCoord] = useState<Coord | null>(null)

  const handlePlaceSelected = (
    data: GooglePlaceData,
    details: GooglePlaceDetail | null
  ) => {
    if (!details?.geometry?.location) return
    const { lat, lng } = details.geometry.location
    const coord = { latitude: lat, longitude: lng }
    setMarker(coord)
    setDeparture(data.description)
    setDepartureCoord(coord)
    mapRef.current?.animateToRegion(
      { ...coord, latitudeDelta: 0.05, longitudeDelta: 0.05 },
      1000
    )
  }

  const goNext = () => {
    if (!departureCoord) {
      Alert.alert('Erreur', 'Sélectionnez d’abord un lieu de départ.')
      return
    }
    navigation.navigate('Step2', {
      departure,
      departureCoord,
    })
  }

  return {
    mapRef,
    marker,
    departure,
    handlePlaceSelected,
    goNext,
  }
}
