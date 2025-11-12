import { deleteAuthToken, getAuthToken } from '@/services/token'
import Constants from 'expo-constants'
import { router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const baseUrl = Constants.expoConfig?.extra?.BACKEND_API_URL

export default function ConfirmRegister() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)

  const canContinue =
    code.length === 6

  const RegisterConfirm = async (code: string) => {
    try {
      setLoading(true)

      const token = await getAuthToken()

      const response = await fetch(`${baseUrl?.replace(/\/$/, '')}/auth/register/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? token : '',
        },
        body: JSON.stringify({ verificationCode: code }),
      })

      const data = await response.json()

      if (!response.ok) {
        Alert.alert('Error', data.message || 'El código de verificación no es válido.')
        return
      }

      await deleteAuthToken()

      Alert.alert(
        'Cuenta verificada',
        'Tu cuenta ha sido verificada exitosamente. Ahora puedes iniciar sesión con tus credenciales.',
        [
          {
            text: 'Iniciar sesión',
            onPress: () => router.push('/auth'),
          },
        ]
      )
    } catch (error) {
      console.error('Error al verificar la cuenta:', error)
      Alert.alert('Error', 'No se pudo conectar con el servidor. Intenta más tarde.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container} >
      <View style={styles.logoContainer}>
        <Image source={require('@/assets/images/l-icon.jpg')} resizeMode='contain' style={styles.logo} />
      </View>

      <Text style={styles.title}>Confirmar Registro</Text>
      <Text style={styles.subtitle}>
        Ingresa el código de verificación que fue enviado a tu correo electrónico
      </Text>

      <View style={styles.form}>

        <TextInput placeholder='123456' keyboardType='phone-pad' value={code} onChangeText={setCode} autoCapitalize='none' style={styles.input} />

        <TouchableOpacity onPress={() => RegisterConfirm(code)} disabled={!canContinue || loading} style={[styles.mainButton, { backgroundColor: canContinue ? '#000' : '#ccc', opacity: loading ? 0.7 : 1 }]} >
          {loading
            ? <ActivityIndicator color='#fff' />
            : <Text style={styles.buttonText}>Registrarse</Text>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 180,
    height: 80,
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
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 14,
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
  otherButtons: {
    marginTop: 5,
    alignItems: 'center',
  },
  otherButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  policyContainer: {
    paddingHorizontal: 5,
  },
  policyText: {
    textAlign: 'left',
    color: '#555',
    fontSize: 13,
  },
  checkboxContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
})