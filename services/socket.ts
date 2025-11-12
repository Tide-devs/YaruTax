import Constants from 'expo-constants'
import { io } from 'socket.io-client'
import { deleteAuthToken, getAuthToken, getToken } from './token'

const baseUrl = Constants.expoConfig?.extra?.BACKEND_SOCKET_URL

export const socket = io(baseUrl, {
 transports: ['websocket'],
 autoConnect: false
})

export const connectSocket = async () => {
 try {
  const token = await getAuthToken()
  if (!token) return

  socket.connect()
  socket.emit('auth:login', token)
 } catch (error) {
  console.error('Error al conectar el socket: ', error)
 }
}

export const disconnectSocket = async () => {
 try {
  const token = await getToken()
  if (socket.connected && token) {
   socket.emit('auth:logout', token)
   socket.disconnect()
   await deleteAuthToken()
  }
 } catch (error) {
  console.error('Error al desconectar el socket: ', error)
 }
}