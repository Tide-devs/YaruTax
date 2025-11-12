import { connectSocket } from "@/services/socket"
import { deleteToken, getAuthToken, getToken } from "@/services/token"
import { router } from "expo-router"
import { jwtDecode } from "jwt-decode"
import { useEffect } from "react"
import { ActivityIndicator, StyleSheet, Text, View } from "react-native"

export default function HomeScreen() {

  useEffect(() => {
    const checkAuth = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const token = await getToken() || await getAuthToken()

      if (token) {
        await connectSocket()
        const decode: any = jwtDecode(token)
        if (decode && decode.type === 'login') {
          if (decode.role === 'user') {
            router.push('/user')
            await deleteToken()
          }
          if (decode.role === 'admin') {
            router.push('/admin')
          }
          if (decode.role === 'driver') {
            await deleteToken()
            router.push('/driver')
          }
        } else if (decode && decode.type === 'register') {
          router.push('/auth/register/confirm')
        } else if (decode && decode.type === 'recover') {
          router.push('/auth/recover/confirm')
        } else if (decode && decode.type === 'recoverCode') {
          router.push('/auth/recover/change')
        }
      } else {
        router.push('/auth')
      }
    }

    checkAuth()
  }, [])

  return (
    <View style={styles.container}>
      <ActivityIndicator size='large' color='#000' />
      <Text style={styles.text}>Cargando...</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
});