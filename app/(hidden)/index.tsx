import { getRequest } from '@/services/api'
import { router, useLocalSearchParams, useNavigation } from 'expo-router'
import { useEffect, useState } from 'react'
import { BackHandler, Text, TouchableOpacity, View } from 'react-native'

export default function HiddenScreen() {
 const navigation = useNavigation()
 const [requests, setRequests] = useState([])
 const params = useLocalSearchParams()
 const type = Array.isArray(params.type) ? params.type[0] : params.type;
 const dataParam = Array.isArray(params.data) ? params.data[0] : params.data;

 const requestData = dataParam ? JSON.parse(decodeURIComponent(dataParam)) : null

 useEffect(() => {
  // Bloquear botón físico "atrás"
  const backAction = () => true
  const handler = BackHandler.addEventListener('hardwareBackPress', backAction)

  // Ocultar header y tabBar, y desactivar gestos
  navigation.setOptions({
   headerShown: false,
   tabBarStyle: { display: 'none' },
   gestureEnabled: false,
  })

  return () => handler.remove()
 }, [navigation])

 const response = async () => {
  const response = await getRequest('request/')
 }

 useEffect(() => {
 })

 return (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
   <Text>Pantalla oculta sin tab bar ni retroceso</Text>
   <TouchableOpacity onPress={() => router.push('/user')}>
    <Text>hola</Text>
   </TouchableOpacity>
  </View>
 )
}