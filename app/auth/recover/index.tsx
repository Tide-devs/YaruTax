import { saveAuthToken } from '@/services/token'
import Constants from 'expo-constants'
import { router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const baseUrl = Constants.expoConfig?.extra?.BACKEND_API_URL

export default function IndexRecover() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const canContinue =
    email.includes('@') &&
    email.includes('.')

  const Recover = async (email: string) => {
    try {
      setLoading(true)

      const response = await fetch(`${baseUrl?.replace(/\/$/, '')}/auth/recover`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        Alert.alert('Error', data.message || 'Credenciales inválidas')
        return
      }

      if (!data.token) {
        Alert.alert('Error', 'El servidor no devolvió un token válido.')
        return
      }

      await saveAuthToken(data.token)

      Alert.alert(
        'Código enviado',
        'Hemos enviado un código de verificación a tu correo electrónico. Por favor revisa tu bandeja de entrada o carpeta de spam.',
        [
          {
            text: 'Continuar',
            onPress: () => router.push('/auth/recover/confirm'),
          },
        ]
      )
    } catch (error) {
      console.error('Error al recuperar contraseña:', error)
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

      <Text style={styles.title}>Recuperación de Contraseña</Text>
      <Text style={styles.subtitle}>
        Ingresa tu correo electrónico
      </Text>

      <View style={styles.form}>

        <TextInput placeholder='correo@dominio.com' keyboardType='email-address' value={email} onChangeText={setEmail} autoCapitalize='none' style={styles.input} />

        <TouchableOpacity onPress={() => Recover(email)} disabled={!canContinue || loading} style={[styles.mainButton, { backgroundColor: canContinue ? '#000' : '#ccc', opacity: loading ? 0.7 : 1 }]} >
          {loading
            ? <ActivityIndicator color='#fff' />
            : <Text style={styles.buttonText}>Enviar Correo de Verificación</Text>}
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