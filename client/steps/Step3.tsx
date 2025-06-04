// Step3.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Alert,
    Keyboard,
    Animated,
    Easing,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../types';
import { StackNavigationProp } from '@react-navigation/stack';
import DateTimePicker from '@react-native-community/datetimepicker';


type Step3NavProp = StackNavigationProp<RootStackParamList, 'Step3'>;
type Step3RouteProp = RouteProp<RootStackParamList, 'Step3'>;
type Coordinates = { latitude: number; longitude: number };

const { width, height } = Dimensions.get('window');
const GOOGLE_API_KEY = 'AIzaSyDzWavfORKMrx-wTayvO86muVXU5G7EIrI';

export default function Step3() {
    const navigation = useNavigation<Step3NavProp>();
    const route = useRoute<Step3RouteProp>();
    const { departure, departureCoord, arrival, arrivalCoord } = route.params;

    const mapRef = useRef<MapView>(null);
    const bottomSheetY = useRef(new Animated.Value(0)).current;

    const [fromMarker, setFromMarker] = useState<Coordinates | null>(null);
    const [toMarker, setToMarker] = useState<Coordinates | null>(null);
    const [routeCoords, setRouteCoords] = useState<Coordinates[]>([]);
    const [distance, setDistance] = useState<string>('');
    const [deliveryDate, setDeliveryDate] = useState<Date>(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    // états formulaire
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [products, setProducts] = useState<{ label: string; quantity: number }[]>([
        { label: '', quantity: 1 },
    ]);

    const onChangeDate = (event: any, selectedDate?: Date) => {
        setShowDatePicker(false);
        if (selectedDate) {
            setDeliveryDate(selectedDate);
        }
    };

    // animation bottom‐sheet lors du clavier
    useEffect(() => {
        const show = Keyboard.addListener('keyboardDidShow', () => {
            Animated.timing(bottomSheetY, {
                toValue: -100,
                duration: 300,
                useNativeDriver: true,
                easing: Easing.out(Easing.ease),
            }).start();
        });
        const hide = Keyboard.addListener('keyboardDidHide', () => {
            Animated.timing(bottomSheetY, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
                easing: Easing.out(Easing.ease),
            }).start();
        });
        return () => {
            show.remove(); hide.remove();
        };
    }, []);

    // géocode via Google Geocoding API
    const geocodeAddress = async (address: string): Promise<Coordinates | null> => {
        try {
            const res = await fetch(
                `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
                    address
                )}&key=${GOOGLE_API_KEY}`
            );
            const json = await res.json();
            if (json.results.length > 0) {
                const { lat, lng } = json.results[0].geometry.location;
                return { latitude: lat, longitude: lng };
            }
            return null;
        } catch {
            Alert.alert('Erreur', `Impossible de géocoder : ${address}`);
            return null;
        }
    };

    // decoder polyline Google
    const decodePolyline = (t: string): Coordinates[] => {
        const points: Coordinates[] = [];
        let index = 0, lat = 0, lng = 0;
        while (index < t.length) {
            let b: number, shift = 0, result = 0;
            do {
                b = t.charCodeAt(index++) - 63;
                result |= (b & 0x1f) << shift;
                shift += 5;
            } while (b >= 0x20);
            lat += (result & 1) ? ~(result >> 1) : (result >> 1);

            shift = 0; result = 0;
            do {
                b = t.charCodeAt(index++) - 63;
                result |= (b & 0x1f) << shift;
                shift += 5;
            } while (b >= 0x20);
            lng += (result & 1) ? ~(result >> 1) : (result >> 1);

            points.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
        }
        return points;
    };

    // fetch itinéraire & distance
    const fetchRoute = async (from: Coordinates, to: Coordinates) => {
        const origin = `${from.latitude},${from.longitude}`;
        const destination = `${to.latitude},${to.longitude}`;
        try {
            const res = await fetch(
                `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&key=${GOOGLE_API_KEY}`
            );
            const json = await res.json();
            if (json.routes?.[0]?.overview_polyline?.points) {
                const pts = decodePolyline(json.routes[0].overview_polyline.points);
                setRouteCoords(pts);
                mapRef.current?.fitToCoordinates(pts, {
                    edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
                    animated: true,
                });
                const leg = json.routes[0].legs?.[0];
                setDistance(leg?.distance?.text ?? '0 km');
            } else {
                Alert.alert('Itinéraire introuvable', 'Impossible de récupérer l’itinéraire.');
            }
        } catch (e) {
            console.warn(e);
        }
    };

    // au chargement, géocoder et lancer fetchRoute
    useEffect(() => {
        if (departureCoord && arrivalCoord) {
            setFromMarker(departureCoord);
            setToMarker(arrivalCoord);
            fetchRoute(departureCoord, arrivalCoord);
        }
    }, []);

    // Formulaire produits
    const handleAddProduct = () => setProducts([...products, { label: '', quantity: 1 }]);
    const handleLabelChange = (i: number, v: string) => {
        const tmp = [...products]; tmp[i].label = v; setProducts(tmp);
    };
    const handleQtyChange = (i: number, v: string) => {
        const tmp = [...products];
        const n = parseInt(v.replace(/[^0-9]/g, '')) || 1;
        tmp[i].quantity = n; setProducts(tmp);
    };
    const handleInc = (i: number) => {
        const tmp = [...products]; tmp[i].quantity++; setProducts(tmp);
    };
    const handleDec = (i: number) => {
        const tmp = [...products];
        if (tmp[i].quantity > 1) tmp[i].quantity--;
        setProducts(tmp);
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
            departure,
            departureCoord,
            arrival,
            arrivalCoord,
            title,
            category,
            products: JSON.stringify(products),
            distance,
        });
    };

    // supprimer un produit
    const handleRemoveProduct = (index: number) => {
        Alert.alert(
            'Supprimer le produit',
            `Voulez-vous vraiment supprimer le produit ${index + 1} ?`,
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Supprimer',
                    style: 'destructive',
                    onPress: () => {
                        const tmp = products.filter((_, i) => i !== index);
                        setProducts(tmp);
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <MapView
                ref={mapRef}
                style={styles.map}
                provider="google"
                onMapReady={() => {
                    if (routeCoords.length > 0) {
                        mapRef.current?.fitToCoordinates(routeCoords, {
                            edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
                            animated: true,
                        });
                    }
                }}
            >
                {fromMarker && <Marker coordinate={fromMarker} />}
                {toMarker && <Marker coordinate={toMarker} pinColor="green" />}
                {routeCoords.length > 0 ? (
                    <Polyline coordinates={routeCoords} strokeWidth={4} strokeColor="#0077b6" />
                ) : (
                    fromMarker && toMarker && (
                        <Polyline
                            coordinates={[fromMarker, toMarker]}
                            strokeWidth={4}
                            strokeColor="#0077b6"
                        />
                    )
                )}
            </MapView>

            <Animated.View style={[styles.sheet, { transform: [{ translateY: bottomSheetY }] }]}>
                <View style={styles.header}>

                    <Text style={styles.title}>Planifiez votre offre</Text>
                </View>

                <ScrollView
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingBottom: 16 }}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.label}>Titre</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter a title for your shipment"
                        value={title}
                        onChangeText={setTitle}
                    />

                    <Text style={styles.label}>Catégorie</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter a category"
                        value={category}
                        onChangeText={setCategory}
                    />

                    <Text style={styles.label}>Date Livraison souhaitée</Text>
                    <TouchableOpacity
                        style={styles.dateInput}
                        onPress={() => setShowDatePicker(true)}
                        activeOpacity={0.7}
                    >
                        <Text style={{ color: deliveryDate ? '#000' : '#888', fontSize: 16 }}>
                            {deliveryDate
                                ? deliveryDate.toLocaleDateString('fr-FR')
                                : 'Entrez une date'}
                        </Text>
                        <Text style={styles.calendarIcon}>📅</Text>
                    </TouchableOpacity>

                    {showDatePicker && (
                        <DateTimePicker
                            value={deliveryDate}
                            mode="date"
                            display="default"
                            onChange={onChangeDate}
                        />
                    )}


                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>Liste des produits</Text>
                        <TouchableOpacity onPress={handleAddProduct}>
                            <Text style={styles.addIcon}>＋</Text>
                        </TouchableOpacity>
                    </View>

                    {products.map((p, i) => (
                        <View key={i} style={styles.productContainer}>
                            <TouchableOpacity
                                style={styles.deleteBtn}
                                onPress={() => handleRemoveProduct(i)}
                                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                            >
                                <Text style={styles.deleteBtnText}>×</Text>
                            </TouchableOpacity>

                            <Text style={styles.productNumber}>Produit {i + 1}</Text>

                            <Text style={styles.label}>Libellé</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="What is your product"
                                value={p.label}
                                onChangeText={v => handleLabelChange(i, v)}
                            />

                            <Text style={styles.label}>Quantité</Text>
                            <View style={styles.qtyWrapper}>
                                <TouchableOpacity onPress={() => handleDec(i)}>
                                    <Text style={styles.qtyBtn}>−</Text>
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.qtyInput}
                                    value={String(p.quantity)}
                                    keyboardType="numeric"
                                    onChangeText={v => handleQtyChange(i, v)}
                                />
                                <TouchableOpacity onPress={() => handleInc(i)}>
                                    <Text style={styles.qtyBtn}>＋</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </ScrollView>

                <TouchableOpacity
                    style={[styles.nextBtn, !isFormValid() && styles.nextBtnDisabled]}
                    disabled={!isFormValid()}
                    onPress={goNext}
                >
                    <Text style={styles.nextBtnText}>Next</Text>
                </TouchableOpacity>
            </Animated.View>
        </View >
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { width, height: height * 0.21 },
    sheet: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: -20,
        padding: 16,
        paddingBottom: 80,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        justifyContent: 'center',
    },
    backText: {
        color: '#0077b6',
        fontSize: 16,
        position: 'absolute',
        left: 0,
    },
    title: { fontSize: 18, fontWeight: 'bold', color: '#000' },
    label: { fontWeight: '600', marginTop: 12, marginBottom: 4 },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        paddingHorizontal: 10,
        height: 50,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 12,
    },
    cardTitle: { fontSize: 16, fontWeight: 'bold' },
    addIcon: { fontSize: 28, color: '#0077b6' },
    productContainer: {
        borderWidth: 1,
        borderColor: '#0077b6',
        borderRadius: 8,
        backgroundColor: '#f9fcff',
        padding: 12,
        marginBottom: 12,
        position: 'relative',
    },
    deleteBtn: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 24,
        height: 24,
        padding: 8,
        borderRadius: 12,
        backgroundColor: '#ff4d4f',
        alignItems: 'center',
        justifyContent: 'center',
    },
    deleteBtnText: {
        color: 'white',
        fontSize: 16,
        lineHeight: 18,
        fontWeight: 'bold',
    },
    productNumber: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#0077b6',
    },
    qtyWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        marginBottom: 8,
        height: 44,
    },
    qtyBtn: { fontSize: 24, width: 40, textAlign: 'center' },
    qtyInput: { flex: 1, textAlign: 'center' },
    nextBtn: {
        marginTop: 16,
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
        fontSize: 16,
        fontWeight: '600',
    },

    dateInput: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        paddingHorizontal: 10,
        height: 50,
    },
    calendarIcon: {
        fontSize: 20,
        color: '#0077b6',
    },
});
