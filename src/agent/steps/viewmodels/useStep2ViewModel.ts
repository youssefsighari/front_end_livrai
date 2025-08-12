
import { useEffect, useRef, useState } from 'react'
import { Alert } from 'react-native'
import polyline from '@mapbox/polyline'
import MapView from 'react-native-maps'
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import type { StackNavigationProp } from '@react-navigation/stack'

type RootStackParamList = {
  Step2: { departure: string; departureCoord: Coord }
  Step3: {
    departure: string
    departureCoord: Coord
    arrival: string
    arrivalCoord: Coord
  }
}

export type Coord = { latitude: number; longitude: number }
type Step2RouteProp = RouteProp<RootStackParamList, 'Step2'>
type Step2NavProp   = StackNavigationProp<RootStackParamList, 'Step2'>

const GOOGLE_API_KEY = 'AIzaSyDzWavfORKMrx-wTayvO86muVXU5G7EIrI'

export function useStep2ViewModel() {
  const navigation = useNavigation<Step2NavProp>()
  const route      = useRoute<Step2RouteProp>()
  const { departure, departureCoord } = route.params

  const mapRef = useRef<MapView>(null)

  // state pour la destination
  const [arrival, setArrival]         = useState<string>('')
  const [arrivalCoord, setArrivalCoord] = useState<Coord | null>(null)
  const [marker, setMarker]           = useState<Coord | null>(null)

  // state et logique polyline
  const [routeCoords, setRouteCoords] = useState<Coord[]>([])

  const decodePolyline = (t: string): Coord[] => {
    const pts: Coord[] = []
    let index = 0, lat = 0, lng = 0
    while (index < t.length) {
      let b: number, shift = 0, result = 0
      do {
        b = t.charCodeAt(index++) - 63
        result |= (b & 0x1f) << shift; shift += 5
      } while (b >= 0x20)
      lat += (result & 1) ? ~(result >> 1) : (result >> 1)

      shift = 0; result = 0
      do {
        b = t.charCodeAt(index++) - 63
        result |= (b & 0x1f) << shift; shift += 5
      } while (b >= 0x20)
      lng += (result & 1) ? ~(result >> 1) : (result >> 1)

      pts.push({ latitude: lat/1e5, longitude: lng/1e5 })
    }
    return pts
  }

  const fetchRoute = async (from: Coord, to: Coord) => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/directions/json?` +
        `origin=${from.latitude},${from.longitude}` +
        `&destination=${to.latitude},${to.longitude}` +
        `&key=${GOOGLE_API_KEY}`
      )
      const json = await res.json()
      const points = json.routes?.[0]?.overview_polyline?.points
      if (points) {
        const pts = decodePolyline(points)
        setRouteCoords(pts)
        mapRef.current?.fitToCoordinates(pts, {
          edgePadding: { top:50, right:50, bottom:50, left:50 },
          animated: true,
        })
      } else {
        Alert.alert('Itinéraire introuvable')
      }
    } catch (e) {
      console.warn('Directions fetch error', e)
    }
  }

  // Dès qu'on a une coord d'arrivée, on lance le fetch
  useEffect(() => {
    if (departureCoord && arrivalCoord) {
      fetchRoute(departureCoord, arrivalCoord)
    }
  }, [departureCoord, arrivalCoord])

  // gestion du GooglePlacesAutocomplete
  const handlePlaceSelected = (
    data: { description: string },
    details: { geometry?: { location: { lat: number; lng: number } } } | null
  ) => {
    if (!details?.geometry?.location) return
    const { lat, lng } = details.geometry.location
    const coord = { latitude: lat, longitude: lng }
    setArrival(data.description)
    setArrivalCoord(coord)
    setMarker(coord)
    mapRef.current?.animateToRegion(
      { ...coord, latitudeDelta: 0.05, longitudeDelta: 0.05 },
      1_000
    )
  }

  
  const goNext = () => {
    if (!arrivalCoord) {
      Alert.alert('Erreur', 'Veuillez sélectionner une destination.')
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
    routeCoords,
    handlePlaceSelected,
    goNext,
  }
}
