import { getRequest, postRequest } from '@/services/api'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { Dropdown } from 'react-native-element-dropdown'

export default function CreateTaxi() {
 const [licensePlate, setLicensePlate] = useState('')
 const [model, setModel] = useState('')
 const [color, setColor] = useState('')
 const [driver, setDriver] = useState('')
 const [drivers, setDrivers] = useState<any[]>([])
 const [loading, setLoading] = useState(false)
 const [loadingDrivers, setLoadingDrivers] = useState(true)

 const canContinue =
  licensePlate.trim().length > 0 &&
  model.trim().length > 0 &&
  color.trim().length > 0

 const getDrivers = async () => {
  try {
   const response = await getRequest('user/profiles/drivers')
   setDrivers(Array.isArray(response.users) ? response.users : [])
  } catch (error) {
   console.error('Error cargando conductores:', error)
   Alert.alert('Error', 'No se pudieron cargar los conductores.')
  } finally {
   setLoadingDrivers(false)
  }
 }

 useEffect(() => {
  getDrivers()
 }, [])

 const handleSubmit = async () => {
  if (!canContinue) return

  setLoading(true)
  try {
   const response = await postRequest(
    'taxi/',
    { licensePlate, model, color, driver },
    false
   )

   if (response.status === 200 || response.status === 201) {
    Alert.alert(
     'Éxito',
     'El taxi ha sido registrado correctamente.',
     [{ text: 'OK', onPress: () => router.back() }],
     { cancelable: false }
    )
   } else {
    Alert.alert('Error', 'No se pudo registrar el taxi.')
   }
  } catch (error) {
   console.error(error)
   Alert.alert('Error', 'Ocurrió un error al registrar el taxi.')
  } finally {
   setLoading(false)
  }
 }

 return (
  <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container} >
   <Text style={styles.title}>Registrar Taxi</Text>
   <Text style={styles.subtitle}>
    En esta sección podrás registrar un nuevo taxi y asignarlo a un conductor.
   </Text>

   <View style={styles.form}>
    <TextInput value={licensePlate} onChangeText={setLicensePlate} placeholder='Placa del taxi (Ej: QGV999)' autoCapitalize='characters' style={styles.input} />
    <TextInput value={model} onChangeText={setModel} placeholder='Modelo (Ej: 2026)' keyboardType='numeric' style={styles.input} />
    <TextInput value={color} onChangeText={setColor} placeholder='Color del taxi (Ej: Negro brillante)' style={styles.input} />

    <View style={styles.pickerWrapper}>
     {loadingDrivers ? (
      <ActivityIndicator color='#000' />
     ) : (
      <>
       <Dropdown style={styles.dropdown} placeholderStyle={styles.placeholderStyle} selectedTextStyle={styles.selectedTextStyle} data={drivers} maxHeight={200} labelField='name' valueField='_id' placeholder='Selecciona un conductor' value={driver} onChange={(item) => setDriver(item._id)} />
      </>
     )}
    </View>
   </View>

   <TouchableOpacity disabled={!canContinue || loading} style={[styles.mainButton, { backgroundColor: canContinue ? '#000' : '#ccc', opacity: loading ? 0.7 : 1, },]} onPress={handleSubmit} >
    {loading ? (
     <ActivityIndicator color='#fff' />
    ) : (
     <Text style={styles.buttonText}>Registrar Taxi</Text>
    )}
   </TouchableOpacity>
  </KeyboardAvoidingView>
 )
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  paddingVertical: 20,
  justifyContent: 'center',
  paddingHorizontal: 24,
 },
 title: {
  fontSize: 22,
  fontWeight: 'bold',
  textAlign: 'center',
  marginBottom: 6,
 },
 subtitle: {
  textAlign: 'center',
  color: '#666',
  marginBottom: 24,
 },
 form: {
  width: '100%',
 },
 input: {
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 10,
  padding: 14,
  marginBottom: 14,
  fontSize: 16,
 },
 pickerWrapper: {
  width: '100%',
  marginBottom: 14,
 },
 dropdownContainer: {
  marginBottom: 14,
 },
 dropdownLabel: {
  fontWeight: '500',
  color: '#333',
  marginBottom: 6,
 },
 dropdown: {
  height: 50,
  borderColor: '#ddd',
  borderWidth: 1,
  borderRadius: 10,
  paddingHorizontal: 10,
 },
 placeholderStyle: {
  color: '#999',
 },
 selectedTextStyle: {
  color: '#000',
  fontSize: 16,
 },
 mainButton: {
  marginTop: 10,
  alignItems: 'center',
  paddingVertical: 14,
  borderRadius: 10,
 },
 buttonText: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 16,
 },
}) 