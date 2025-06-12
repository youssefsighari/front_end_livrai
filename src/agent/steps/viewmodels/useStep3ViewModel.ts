// useStep3ViewModel.ts
import { useEffect, useRef, useState } from 'react';
import { Alert, Keyboard, Animated, Easing } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../../../types';

export type Coordinates = { latitude: number; longitude: number };

type Step3NavProp   = StackNavigationProp<RootStackParamList, 'Step3'>;
type Step3RouteProp = RouteProp<RootStackParamList,   'Step3'>;

const GOOGLE_API_KEY = 'AIzaSyDzWavfORKMrx-wTayvO86muVXU5G7EIrI';

export function useStep3ViewModel() {
  const navigation  = useNavigation<Step3NavProp>();
  const route       = useRoute<Step3RouteProp>();
  const { departure, departureCoord, arrival, arrivalCoord } = route.params;

  const mapRef       = useRef<any>(null);
  const bottomSheetY = useRef(new Animated.Value(0)).current;

  const [fromMarker,    setFromMarker]    = useState<Coordinates | null>(null);
  const [toMarker,      setToMarker]      = useState<Coordinates | null>(null);
  const [routeCoords,   setRouteCoords]   = useState<Coordinates[]>([]);
  const [distance,      setDistance]      = useState<string>('');
  const [deliveryDate,  setDeliveryDate]  = useState<Date>(new Date());
  const [showDatePicker,setShowDatePicker]= useState(false);

  const [title,    setTitle]    = useState('');
  const [category, setCategory] = useState('');
  const [products, setProducts] = useState<{ label: string; quantity: number }[]>([
    { label: '', quantity: 1 },
  ]);

  const onChangeDate = (_: any, d?: Date) => {
    setShowDatePicker(false);
    if (d) setDeliveryDate(d);
  };

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => {
      Animated.timing(bottomSheetY, {
        toValue: -100, duration: 300, useNativeDriver: true, easing: Easing.out(Easing.ease)
      }).start();
    });
    const hide = Keyboard.addListener('keyboardDidHide', () => {
      Animated.timing(bottomSheetY, {
        toValue: 0, duration: 300, useNativeDriver: true, easing: Easing.out(Easing.ease)
      }).start();
    });
    return () => { show.remove(); hide.remove(); };
  }, []);

  const geocodeAddress = async (address: string): Promise<Coordinates | null> => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_API_KEY}`
      );
      const json = await res.json();
      if (json.results?.length) {
        const { lat, lng } = json.results[0].geometry.location;
        return { latitude: lat, longitude: lng };
      }
      return null;
    } catch {
      Alert.alert('Erreur', `Impossible de géocoder : ${address}`);
      return null;
    }
  };

  const decodePolyline = (t: string): Coordinates[] => {
    const pts: Coordinates[] = [];
    let index = 0, lat = 0, lng = 0;
    while (index < t.length) {
      let b: number, shift = 0, result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift; shift += 5;
      } while (b >= 0x20);
      lat += (result & 1) ? ~(result >> 1) : (result >> 1);

      shift = 0; result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift; shift += 5;
      } while (b >= 0x20);
      lng += (result & 1) ? ~(result >> 1) : (result >> 1);

      pts.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
    }
    return pts;
  };

  const fetchRoute = async (from: Coordinates, to: Coordinates) => {
    try {
      const o = `${from.latitude},${from.longitude}`;
      const d = `${to.latitude},${to.longitude}`;
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/directions/json?origin=${o}&destination=${d}&key=${GOOGLE_API_KEY}`
      );
      const json = await res.json();
      const points = json.routes?.[0]?.overview_polyline?.points;
      if (points) {
        const pts = decodePolyline(points);
        setRouteCoords(pts);
        mapRef.current?.fitToCoordinates(pts, {
          edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
          animated: true,
        });
        setDistance(json.routes[0].legs?.[0]?.distance?.text ?? '0 km');
      } else {
        Alert.alert('Itinéraire introuvable');
      }
    } catch (e) {
      console.warn(e);
    }
  };

  useEffect(() => {
    if (departureCoord && arrivalCoord) {
      setFromMarker(departureCoord);
      setToMarker(arrivalCoord);
      fetchRoute(departureCoord, arrivalCoord);
    }
  }, []);

  const handleAddProduct     = () => setProducts([...products, { label: '', quantity: 1 }]);
  const handleLabelChange    = (i: number, v: string) => {
    const tmp = [...products]; tmp[i].label = v; setProducts(tmp);
  };
  const handleQtyChange      = (i: number, v: string) => {
    const tmp = [...products];
    tmp[i].quantity = parseInt(v.replace(/\D/g, ''), 10) || 1;
    setProducts(tmp);
  };
  const handleInc            = (i: number) => { const tmp = [...products]; tmp[i].quantity++; setProducts(tmp); };
  const handleDec            = (i: number) => { const tmp = [...products]; if (tmp[i].quantity > 1) tmp[i].quantity--; setProducts(tmp); };
  const handleRemoveProduct  = (i: number) => {
    Alert.alert(
      'Supprimer ?', `Produit ${i+1}`,
      [{ text: 'Annuler', style: 'cancel' }, { text: 'OK', onPress: () => {
        setProducts(products.filter((_, idx) => idx !== i));
      }}]
    );
  };

  const isFormValid = () =>
    title.trim() !== '' &&
    category.trim() !== '' &&
    products.every(p => p.label.trim() !== '' && p.quantity > 0);

  const goNext = () => {
    if (!isFormValid()) {
      Alert.alert('Formulaire incomplet');
      return;
    }
    navigation.navigate('Step4', {
      departure, departureCoord, arrival, arrivalCoord,
      title, category,
      products: JSON.stringify(products),
      distance,
      deliveryDate: deliveryDate.toISOString(),
    });
  };

  return {
    mapRef, bottomSheetY,
    fromMarker, toMarker, routeCoords, distance,
    deliveryDate, showDatePicker,
    title, setTitle,
    category, setCategory,
    products,
    onChangeDate, setShowDatePicker,
    handleAddProduct, handleLabelChange,
    handleQtyChange, handleInc, handleDec,
    handleRemoveProduct,
    isFormValid, goNext,
  };
}
