import { Taxis } from '@/constants/taxis'
import { connectSocket, socket } from '@/services/socket'
import { getToken } from '@/services/token'
import { Ionicons } from '@expo/vector-icons'
import Constants from 'expo-constants'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const baseUrl = Constants.expoConfig?.extra?.BACKEND_API_URL?.replace(/\/$/, '')

export default function IndexTaxi() {
 const [loading, setLoading] = useState(false)
 const [taxis, setTaxis] = useState<Taxis[]>([])

 const getTaxis = async () => {
  try {
   setLoading(true)
   const token = await getToken()
   if (!token) {
    Alert.alert('Sesión', 'No se encontró el token de autenticación.')
    return
   }

   const response = await fetch(`${baseUrl}/taxi/`, {
    method: 'GET',
    headers: {
     'Content-Type': 'application/json',
     Authorization: token,
    },
   })

   const data = await response.json()

   if (!response.ok) {
    Alert.alert('Error', data.message || 'Credenciales inválidas')
    return
   }

   setTaxis(Array.isArray(data.taxis) ? data.taxis : [])
  } catch (error) {
   console.error('❌ Error al obtener los usuarios:', error)
   Alert.alert('Error', 'No se pudo conectar con el servidor. Intenta más tarde.')
  } finally {
   setLoading(false)
  }
 }

 const editTaxi = async (taxiData: {}) => {
  const dataString = encodeURIComponent(JSON.stringify(taxiData))
  router.push(`/modal?type=editTaxi&data=${dataString}`)
 }

 const createTaxi = async () => {
  router.push('/modal?type=createTaxi')
 }

 useEffect(() => {
  getTaxis()
 }, [])

 useEffect(() => {
  connectSocket()

  const handleTaxiUpdated = () => {
   getTaxis()
  }
  const handleTaxiCreated = () => {
   getTaxis()
  }

  socket.on('taxi:updated', handleTaxiUpdated)
  socket.on('taxi:created', handleTaxiCreated)

  return () => {
   socket.off('taxi:updated', handleTaxiUpdated)
   socket.off('taxi:created', handleTaxiCreated)
  }
 }, [getTaxis])

 if (loading) {
  return (
   <View>
    <ActivityIndicator size='large' color='#000' />
   </View>
  )
 }

 return (
  <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
   <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container} >
    <View style={{ display: 'flex', justifyContent: 'flex-start' }}>
     <Text style={styles.title}>
      Taxis Registrados ({taxis.length})
     </Text>
     <Text style={styles.subtitle}>
      En este panel podrás visualizar y administrar los taxis registrados en el sistema.
     </Text>

     <FlatList style={{ height: '90%', width: '100%', minWidth: '100%' }} data={taxis} keyExtractor={(item) => item._id} renderItem={({ item }) => (
      <TouchableOpacity onPress={() => editTaxi(item)} activeOpacity={0.9} style={styles.card}>
       <View style={styles.cardHeader}>
        <Text style={styles.cardName}>
         {item.model} {item.color}
        </Text>

        <Text style={[styles.statusBadge, item.taxiStatus === 'available' ? styles.activeBadge : styles.inactiveBadge]}>
         {item.taxiStatus}
        </Text>
       </View>

       <Text style={styles.email}>
        {item.driver?.name
         ? `${item.driver.name} ${item.driver.lastName}`
         : 'Sin conductor asignado'}
       </Text>

       <View style={styles.cardFooter}>
        <Text style={styles.footerLabel}>Placa:</Text>
        <Text style={styles.footerValue}>{item.licensePlate}</Text>
       </View>

       <View style={styles.cardFooter}>
        <Text style={styles.footerLabel}>Fecha de registro:</Text>
        <Text style={styles.footerValue}>
         {item.createdAt ? new Date(item.createdAt).toLocaleString('es-CO') : 'Sin fecha'}
        </Text>
       </View>
      </TouchableOpacity>
     )}
      ListEmptyComponent={
       <Text className='text-gray-400 text-center mt-5'>
        No hay taxis registrados
       </Text>
      }
     />
    </View>
    <TouchableOpacity onPress={createTaxi} style={styles.fab}>
     <Ionicons name='add' size={28} color='#fff' />
    </TouchableOpacity>
   </KeyboardAvoidingView >
  </SafeAreaView>
 )
}

const styles = StyleSheet.create({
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
 container: {
  flex: 1,
  paddingTop: 50,
  paddingLeft: 15,
  paddingRight: 15
 },
 card: {
  backgroundColor: '#fff',
  borderRadius: 12,
  padding: 14,
  marginBottom: 5,
  margin: 5,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.15,
  shadowRadius: 2,
  elevation: 2,
 },
 cardHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 6,
 },
 cardName: {
  fontSize: 16,
  fontWeight: '600',
  color: '#1f2937',
 },
 email: {
  fontSize: 14,
  color: '#6b7280',
  marginBottom: 8,
 },
 statusBadge: {
  fontSize: 12,
  paddingVertical: 2,
  paddingHorizontal: 8,
  borderRadius: 10,
  textTransform: 'capitalize',
  overflow: 'hidden',
 },
 activeBadge: {
  backgroundColor: '#dcfce7',
  color: '#166534',
 },
 inactiveBadge: {
  backgroundColor: '#fee2e2',
  color: '#991b1b',
 },
 cardFooter: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 2,
 },
 footerLabel: {
  fontSize: 12,
  color: '#6b7280',
 },
 footerValue: {
  fontSize: 12,
  fontWeight: '500',
  color: '#374151',
 },
 fab: {
  position: 'absolute',
  bottom: 0,
  right: 30,
  backgroundColor: '#000',
  width: 60,
  height: 60,
  borderRadius: 30,
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 5,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 3,
 },
})  