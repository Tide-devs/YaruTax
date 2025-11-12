import { User } from '@/constants/users'
import { connectSocket, socket } from '@/services/socket'
import { getToken } from '@/services/token'
import { Ionicons } from '@expo/vector-icons'
import Constants from 'expo-constants'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Alert, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const baseUrl = Constants.expoConfig?.extra?.BACKEND_API_URL?.replace(/\/$/, '')

export default function IndexDriver() {
 const [loading, setLoading] = useState(false)
 const [users, setUsers] = useState<User[]>([])

 const getDrivers = async () => {
  try {
   setLoading(true)
   const token = await getToken()
   if (!token) {
    Alert.alert('Sesión', 'No se encontró el token de autenticación.')
    return
   }

   const response = await fetch(`${baseUrl}/user/profiles/drivers`, {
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

   setUsers(Array.isArray(data.users) ? data.users : [])
  } catch (error) {
   console.error('❌ Error al obtener los usuarios:', error)
   Alert.alert('Error', 'No se pudo conectar con el servidor. Intenta más tarde.')
  } finally {
   setLoading(false)
  }
 }

 const editDriver = async (userData: {}) => {
  const dataString = encodeURIComponent(JSON.stringify(userData));
  router.push(`/modal?type=editDriver&data=${dataString}`);
 }

 const createDriver = async () => {
  router.push('/modal?type=createDriver');
 }

 useEffect(() => {
  getDrivers();
 }, [])

 useEffect(() => {
  connectSocket();

  const handleUserUpdated = () => {
   getDrivers();
  };
  const handleUserCreated = () => {
   getDrivers();
  };

  socket.on('user:updated', handleUserUpdated);
  socket.on('user:created', handleUserCreated);

  return () => {
   socket.off('user:updated', handleUserUpdated);
   socket.off('user:created', handleUserCreated);
  };
 }, [getDrivers]);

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
      Conductores Registrados ({users.length})
     </Text>
     <Text style={styles.subtitle}>
      En este panel, podrás administrar los usuarios con rol de conductor ('driver') que utilizan la app.
     </Text>

     <FlatList style={{ height: '90%', width: '100%', minWidth: '100%' }} data={users} keyExtractor={(item) => item._id} renderItem={({ item }) => (
      <TouchableOpacity onPress={() => editDriver(item)} activeOpacity={0.9} style={styles.card}>
       <View style={styles.cardHeader}>
        <Text style={styles.cardName}>
         {item.name} {item.lastName}
        </Text>

        <Text style={[styles.statusBadge, item.accountStatus === 'active' ? styles.activeBadge : styles.inactiveBadge]} >
         {item.accountStatus}
        </Text>
       </View>

       <Text style={styles.email}>{item.email}</Text>

       <View style={styles.cardFooter}>
        <Text style={styles.footerLabel}>Numero de Licencia:</Text>
        <Text style={styles.footerValue}>{item.licenseNumber}</Text>
       </View>

       <View style={styles.cardFooter}>
        <Text style={styles.footerLabel}>Fecha de Creación:</Text>
        <Text style={styles.footerValue}>
         {item.createdAt ? new Date(item.createdAt).toLocaleString('es-CO') : 'Sin fecha'}
        </Text>
       </View>
      </TouchableOpacity>
     )}
      ListEmptyComponent={
       <Text className='text-gray-400 text-center mt-5'>
        No hay usuarios registrados
       </Text>
      }
     />
    </View>
    <TouchableOpacity onPress={createDriver} style={styles.fab}>
     <Ionicons name="add" size={28} color="#fff" />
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