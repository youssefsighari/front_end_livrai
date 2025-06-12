import { useState, useRef } from 'react'
import { Alert } from 'react-native'
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import type { GooglePlaceData, GooglePlaceDetail } from 'react-native-google-places-autocomplete'

type RootStackParamList = {
  Step2: {
    departure: string
    departureCoord: { latitude: number; longitude: number }
  }
  Step3: {
    departure: string
    departureCoord: { latitude: number; longitude: number }
    arrival: string
    arrivalCoord: { latitude: number; longitude: number }
  }
}

export type Coord = { latitude: number; longitude: number }

export function useStep2ViewModel() {
  const navigation = useNavigation<any>()
  const route = useRoute<RouteProp<RootStackParamList, 'Step2'>>()
  const { departure, departureCoord } = route.params

  const mapRef = useRef<any>(null)
  const [marker, setMarker] = useState<Coord | null>(null)
  const [arrival, setArrival] = useState<string>('')
  const [arrivalCoord, setArrivalCoord] = useState<Coord | null>(null)

  const handlePlaceSelected = (
    data: GooglePlaceData,
    details: GooglePlaceDetail | null
  ) => {
    if (!details?.geometry?.location) return
    const { lat, lng } = details.geometry.location
    const coord = { latitude: lat, longitude: lng }
    setMarker(coord)
    setArrival(data.description)
    setArrivalCoord(coord)
    mapRef.current?.animateToRegion(
      { ...coord, latitudeDelta: 0.05, longitudeDelta: 0.05 },
      1000
    )
  }

  const goNext = () => {
    if (!arrivalCoord) {
      Alert.alert('Erreur', 'Veuillez sélectionner votre destination.')
      return
    }
    navigation.navigate('Step3', {
      departure,
      departureCoord,
      arrival,
      arrivalCoord,
    })
  }

  return {
    mapRef,
    departure,
    departureCoord,
    marker,
    arrival,
    handlePlaceSelected,
    goNext,
  }
}
