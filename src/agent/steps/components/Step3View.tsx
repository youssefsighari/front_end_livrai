// Step3View.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Coordinates, useStep3ViewModel } from '../viewmodels/useStep3ViewModel';

interface VM {
  mapRef: any;
  bottomSheetY: Animated.Value;
  fromMarker: Coordinates | null;
  toMarker:   Coordinates | null;
  routeCoords: Coordinates[];
  distance: string;
  deliveryDate: Date;
  showDatePicker: boolean;
  title: string;
  setTitle(v: string): void;
  category: string;
  setCategory(v: string): void;
  products: { label: string; quantity: number }[];
  onChangeDate: any;
  setShowDatePicker(v: boolean): void;
  handleAddProduct(): void;
  handleLabelChange(i: number, v: string): void;
  handleQtyChange(i: number, v: string): void;
  handleInc(i: number): void;
  handleDec(i: number): void;
  handleRemoveProduct(i: number): void;
  isFormValid(): boolean;
  goNext(): void;
}

export function Step3View(vm: VM) {
  const { width, height } = Dimensions.get('window');
  return (
    <View style={styles.container}>
      <MapView
        ref={vm.mapRef}
        style={{ width, height: height * 0.21 }}
        provider="google"
        onMapReady={() => {
          if (vm.routeCoords.length)
            vm.mapRef.fitToCoordinates(vm.routeCoords, {
              edgePadding: { top:50, right:50, bottom:50, left:50 },
              animated: true
            });
        }}
      >
        {vm.fromMarker && <Marker coordinate={vm.fromMarker} />}
        {vm.toMarker   && <Marker coordinate={vm.toMarker} pinColor="green" />}
        {vm.routeCoords.length
          ? <Polyline coordinates={vm.routeCoords} strokeWidth={4} strokeColor="#0077b6"/>
          : vm.fromMarker && vm.toMarker && (
              <Polyline
                coordinates={[vm.fromMarker, vm.toMarker]}
                strokeWidth={4}
                strokeColor="#0077b6"
              />
            )
        }
      </MapView>

      <Animated.View style={[styles.sheet, { transform:[{ translateY: vm.bottomSheetY }] }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Planifiez votre offre</Text>
        </View>
        <ScrollView contentContainerStyle={{ paddingBottom:16 }} showsVerticalScrollIndicator={false}>
          <Text style={styles.label}>Titre</Text>
          <TextInput style={styles.input} placeholder="Titre" value={vm.title} onChangeText={vm.setTitle}/>

          <Text style={styles.label}>Catégorie</Text>
          <TextInput style={styles.input} placeholder="Catégorie" value={vm.category} onChangeText={vm.setCategory}/>

          <Text style={styles.label}>Date Livraison</Text>
          <TouchableOpacity style={styles.dateInput} onPress={()=>vm.setShowDatePicker(true)}>
            <Text style={{ fontSize:16 }}>
              {vm.deliveryDate.toLocaleDateString('fr-FR')}
            </Text>
            <Text style={styles.calendarIcon}>📅</Text>
          </TouchableOpacity>
          {vm.showDatePicker && (
            <DateTimePicker
              value={vm.deliveryDate}
              mode="date"
              display="default"
              onChange={vm.onChangeDate}
            />
          )}

          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Liste des produits</Text>
            <TouchableOpacity onPress={vm.handleAddProduct}><Text style={styles.addIcon}>＋</Text></TouchableOpacity>
          </View>
          {vm.products.map((p, i) => (
            <View key={i} style={styles.productContainer}>
              <TouchableOpacity style={styles.deleteBtn} onPress={()=>vm.handleRemoveProduct(i)}>
                <Text style={styles.deleteBtnText}>×</Text>
              </TouchableOpacity>
              <Text style={styles.productNumber}>Produit {i+1}</Text>

              <Text style={styles.label}>Libellé</Text>
              <TextInput style={styles.input} value={p.label} onChangeText={v=>vm.handleLabelChange(i,v)}/>

              <Text style={styles.label}>Quantité</Text>
              <View style={styles.qtyWrapper}>
                <TouchableOpacity onPress={()=>vm.handleDec(i)}><Text style={styles.qtyBtn}>−</Text></TouchableOpacity>
                <TextInput
                  style={styles.qtyInput}
                  value={String(p.quantity)}
                  keyboardType="numeric"
                  onChangeText={v=>vm.handleQtyChange(i,v)}
                />
                <TouchableOpacity onPress={()=>vm.handleInc(i)}><Text style={styles.qtyBtn}>＋</Text></TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={[styles.nextBtn, !vm.isFormValid() && styles.nextBtnDisabled]}
          disabled={!vm.isFormValid()}
          onPress={vm.goNext}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1 },
  sheet: {
    flex:1, backgroundColor:'#fff',
    borderTopLeftRadius:20, borderTopRightRadius:20,
    marginTop:-20, padding:16, paddingBottom:80
  },
  header: {
    flexDirection:'row', alignItems:'center', justifyContent:'center', marginBottom:12
  },
  title: { fontSize:18, fontWeight:'bold' },
  label: { fontWeight:'600', marginTop:12, marginBottom:4 },
  input: {
    borderWidth:1, borderColor:'#ccc', borderRadius:10,
    paddingHorizontal:10, height:50
  },
  dateInput: {
    flexDirection:'row', justifyContent:'space-between',
    alignItems:'center', borderWidth:1, borderColor:'#ccc',
    borderRadius:10, paddingHorizontal:10, height:50
  },
  calendarIcon: { fontSize:20, color:'#0077b6' },
  cardHeader: {
    flexDirection:'row', justifyContent:'space-between', alignItems:'center',
    marginVertical:12
  },
  cardTitle: { fontSize:16, fontWeight:'bold' },
  addIcon: { fontSize:28, color:'#0077b6' },
  productContainer: {
    borderWidth:1, borderColor:'#0077b6', borderRadius:8,
    backgroundColor:'#f9fcff', padding:12, marginBottom:12, position:'relative'
  },
  deleteBtn: {
    position:'absolute', top:8, right:8, width:24, height:24,
    borderRadius:12, backgroundColor:'#ff4d4f',
    alignItems:'center', justifyContent:'center'
  },
  deleteBtnText: { color:'#fff', fontSize:16, fontWeight:'bold' },
  productNumber: { fontSize:16, fontWeight:'bold', color:'#0077b6', marginBottom:8 },
  qtyWrapper: {
    flexDirection:'row', alignItems:'center',
    borderWidth:1, borderColor:'#ccc', borderRadius:10,
    height:44, marginBottom:8
  },
  qtyBtn: { fontSize:24, width:40, textAlign:'center' },
  qtyInput: { flex:1, textAlign:'center' },
  nextBtn: {
    marginTop:16, backgroundColor:'#0077b6',
    paddingVertical:12, borderRadius:8, alignItems:'center'
  },
  nextBtnDisabled: { backgroundColor:'#aac' },
  nextBtnText: { color:'#fff', fontSize:16, fontWeight:'600' },
});
