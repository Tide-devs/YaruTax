import Constants from 'expo-constants';
import { getToken } from './token';

const baseUrl = Constants.expoConfig?.extra?.BACKEND_API_URL;

const handleError = async (response: Response) => {
 if (!response.ok) {
  const errorText = await response.json()
  throw {
   status: response.status,
   message: errorText.message || 'An error ocurred during http request'
  }
 }
 return response.json()
}

export const getRequest = async (endpoint: string) => {
 const token = await getToken()

 try {
  const response = await fetch(`${baseUrl}${endpoint}`, {
   method: 'GET',
   headers: {
    'content-type': 'application/json',
    'Authorization': token ? `${token}` : ''
   }
  })
  return handleError(response)
 } catch (error) {
  console.error('Error during GET request: ', error)
 }
}

export const postRequest = async (endpoint: string, data: any, isFileUpload: boolean) => {
 const token = await getToken()

 try {
  const response = await fetch(`${baseUrl}${endpoint}`, {
   method: 'POST',
   headers: isFileUpload ? {
    'Authorization': token ? `${token}` : ''
   } : {
    'content-type': 'application/json',
    'authorization': token ? `${token}` : ''
   },
   body: isFileUpload ? data : JSON.stringify(data)
  });
  return handleError(response)
 } catch (error) {
  console.error('Error during Post request: ', error)
 }
}

export const putRequest = async (endpoint: string, data: any, isFileUpload: boolean) => {
 const token = await getToken()

 try {
  const response = await fetch(`${baseUrl}${endpoint}`, {
   method: 'PUT',
   headers: isFileUpload ? {
    'Authorization': token ? `${token}` : ''
   } : {
    'content-type': 'application/json',
    'authorization': token ? `${token}` : ''
   },
   body: isFileUpload ? data : JSON.stringify(data)
  });
  return handleError(response)
 } catch (error) {
  console.error('Error during Post request: ', error)
 }
}