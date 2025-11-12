import { connectSocket } from '@/services/socket'
import { saveToken } from '@/services/token'
import { Ionicons } from '@expo/vector-icons'
import Constants from 'expo-constants'
import { Link, router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const baseUrl = Constants.expoConfig?.extra?.BACKEND_API_URL

export default function IndexAuth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [viewPassword, setViewPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const canContinue =
    email.includes('@') &&
    email.includes('.') &&
    password.length > 6

  const logIn = async (email: string, password: string) => {
    setLoading(true)
    try {
      const response = await fetch(`${baseUrl?.replace(/\/$/, '')}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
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

      await saveToken(data.token)
      await connectSocket()
      router.push('/(tabs)')
    } catch (error) {
      console.error('Error to login:', error)
      Alert.alert('Error', 'No se pudo conectar con el servidor. Intenta más tarde.')
    }
    setLoading(false)
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container} >
      <View style={styles.logoContainer}>
        <Image source={require('@/assets/images/l-icon.jpg')} resizeMode='contain' style={styles.logo} />
      </View>

      <Text style={styles.title}>Iniciar Sesión</Text>
      <Text style={styles.subtitle}>
        Ingresa tus credenciales para iniciar sesión
      </Text>

      <View style={styles.form}>
        <TextInput placeholder='Correo@dominio.com' keyboardType='email-address' value={email} onChangeText={setEmail} autoCapitalize='none' style={styles.input} />

        <View style={styles.passwordContainer}>
          <TextInput placeholder='Contraseña' secureTextEntry={!viewPassword} value={password} onChangeText={setPassword} style={[styles.input, { flex: 1, marginBottom: 0, borderWidth: 0, paddingLeft: 0 }]} />
          <TouchableOpacity onPress={() => setViewPassword(!viewPassword)}>
            <Ionicons name={viewPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color='#666' />
          </TouchableOpacity>
        </View>

        <TouchableOpacity disabled={!canContinue || loading} onPress={() => logIn(email, password)} style={[styles.mainButton, { backgroundColor: canContinue ? '#000' : '#ccc', opacity: loading ? 0.7 : 1 }]} >
          {loading
            ? <ActivityIndicator color='#fff' />
            : <Text style={styles.buttonText}>Ingresar</Text>}
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => router.push('/auth/register')} style={styles.otherButtons}>
        <Text style={styles.otherButtonText}>¿No tienes cuenta? Regístrate ahora</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/auth/recover')} style={styles.otherButtons}>
        <Text style={styles.otherButtonText}>¿Olvidaste tu contraseña? Recupérala aquí</Text>
      </TouchableOpacity>

      <Link href='/modal?type=policiesAndTerms' asChild>
        <TouchableOpacity style={styles.policyContainer}>
          <Text style={styles.policyText}>
            Al continuar aceptas nuestras{' '}
            <Text style={{ fontWeight: 'bold', textDecorationLine: 'underline' }}>
              Políticas de privacidad
            </Text>{' '}
            y{' '}
            <Text style={{ fontWeight: 'bold', textDecorationLine: 'underline' }}>
              Términos de uso
            </Text>.
          </Text>
        </TouchableOpacity>
      </Link>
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
    marginTop: 20,
    paddingHorizontal: 10,
  },
  policyText: {
    textAlign: 'center',
    color: '#555',
    fontSize: 13,
  },
})