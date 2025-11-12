import { saveAuthToken } from '@/services/token'
import { Ionicons } from '@expo/vector-icons'
import { Checkbox } from 'expo-checkbox'
import Constants from 'expo-constants'
import { Link, router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const baseUrl = Constants.expoConfig?.extra?.BACKEND_API_URL

export default function IndexRegister() {
  const [name, setName] = useState('')
  const [lastname, setLastname] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [viewPassword, setViewPassword] = useState(false)
  const [confirmPassword, setConfirmPassword] = useState('')
  const [viewConfirmPassword, setViewConfirmPassword] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [loading, setLoading] = useState(false)

  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{}:'",.<>\/?\\|`~]).{8,}$/
  const canContinue =
    name.trim() !== '' &&
    lastname.trim() !== '' &&
    /\S+@\S+\.\S+/.test(email) &&
    /^\d+$/.test(phone) &&
    phone.length >= 7 &&
    strongPasswordRegex.test(password) &&
    password === confirmPassword &&
    acceptTerms


  const Register = async (name: string, lastname: string, phone: string, email: string, password: string) => {
    try {
      setLoading(true)

      const response = await fetch(`${baseUrl?.replace(/\/$/, '')}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, lastName: lastname, email, password, phone, }),
      })

      const data = await response.json()

      if (!response.ok) {
        Alert.alert('Error', data.message || 'No se pudo completar el registro.')
        return
      }

      if (!data.token) {
        Alert.alert('Error', 'El servidor no devolvió un token válido.')
        return
      }

      await saveAuthToken(data.token)

      Alert.alert(
        'Registro exitoso',
        'Te hemos enviado un código de verificación a tu correo electrónico. Por favor, revisa tu bandeja de entrada o carpeta de spam.',
        [
          {
            text: 'Continuar',
            onPress: () => router.push('/auth/register/confirm'),
          },
        ]
      )
    } catch (error) {
      console.error('Error al registrar:', error)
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

      <Text style={styles.title}>Registrarse</Text>
      <Text style={styles.subtitle}>
        Ingresa tus datos para crear una cuenta
      </Text>

      <View style={styles.form}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <TextInput placeholder='Nombre(s)' value={name} onChangeText={setName} style={[styles.input, { flex: 1, marginRight: 8 }]} />

          <TextInput placeholder='Apellido(s)' value={lastname} onChangeText={setLastname} style={[styles.input, { flex: 1 }]} />
        </View>

        <TextInput placeholder='300 3003030' keyboardType='phone-pad' value={phone} onChangeText={setPhone} autoCapitalize='none' style={styles.input} />
        <TextInput placeholder='Correo@dominio.com' keyboardType='email-address' value={email} onChangeText={setEmail} autoCapitalize='none' style={styles.input} />

        <View style={styles.passwordContainer}>
          <TextInput placeholder='Contraseña' secureTextEntry={!viewPassword} value={password} onChangeText={setPassword} style={[styles.input, { flex: 1, marginBottom: 0, borderWidth: 0, paddingLeft: 0 }]} />
          <TouchableOpacity onPress={() => setViewPassword(!viewPassword)}>
            <Ionicons name={viewPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color='#666' />
          </TouchableOpacity>
        </View>

        <View style={styles.passwordContainer}>
          <TextInput placeholder='Confirmar Contraseña' secureTextEntry={!viewConfirmPassword} value={confirmPassword} onChangeText={setConfirmPassword} style={[styles.input, { flex: 1, marginBottom: 0, borderWidth: 0, paddingLeft: 0 }]} />
          <TouchableOpacity onPress={() => setViewConfirmPassword(!viewConfirmPassword)}>
            <Ionicons name={viewConfirmPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color='#666' />
          </TouchableOpacity>
        </View>

        <View style={styles.checkboxContainer}>
          <Checkbox value={acceptTerms} onValueChange={setAcceptTerms} color={acceptTerms ? '#000' : undefined} style={{ width: 22, height: 22, marginRight: 12, borderRadius: 4 }} />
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
        </View>

        <TouchableOpacity onPress={() => Register(name, lastname, phone, email, password)} disabled={!canContinue || loading} style={[styles.mainButton, { backgroundColor: canContinue ? '#000' : '#ccc', opacity: loading ? 0.7 : 1 }]} >
          {loading
            ? <ActivityIndicator color='#fff' />
            : <Text style={styles.buttonText}>Registrarse</Text>}
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => router.push('/auth')} style={styles.otherButtons}>
        <Text style={styles.otherButtonText}>¿Ya tienes cuenta? Inicia Sesión ahora</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/auth/recover')} style={styles.otherButtons}>
        <Text style={styles.otherButtonText}>¿Olvidaste tu contraseña? Recupérala aquí</Text>
      </TouchableOpacity>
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