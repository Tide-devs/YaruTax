import * as SecureStore from 'expo-secure-store'

export async function saveToken(token: string) {
 try {
  await SecureStore.setItemAsync('sesionToken', token)
 } catch (error) {
  console.error('Error to save sesion token: ', error)
 }
}

export async function getToken() {
 try {
  return await SecureStore.getItemAsync('sesionToken')
 } catch (error) {
  console.error('Error to get sesion token: ', error)
 }
}

export async function deleteToken() {
 try {
  await SecureStore.deleteItemAsync('sesionToken')
 } catch (error) {
  console.error('Error to delete sesion token: ', error)
 }
}

export async function saveAuthToken(token: string) {
 try {
  await SecureStore.setItemAsync('sesionToken', token)
 } catch (error) {
  console.error('Error to save sesion token: ', error)
 }
}

export async function getAuthToken() {
 try {
  return await SecureStore.getItemAsync('sesionToken')
 } catch (error) {
  console.error('Error to get sesion token: ', error)
 }
}

export async function deleteAuthToken() {
 try {
  await SecureStore.deleteItemAsync('sesionToken')
 } catch (error) {
  console.error('Error to delete sesion token: ', error)
 }
}