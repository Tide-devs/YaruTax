import { deleteAuthToken, getAuthToken } from '@/services/token'
import { Ionicons } from '@expo/vector-icons'
import Constants from 'expo-constants'
import { router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const baseUrl = Constants.expoConfig?.extra?.BACKEND_API_URL

export default function ChangePassword() {
  const [password, setPassword] = useState('')
  const [viewPassword, setViewPassword] = useState(false)
  const [confirmPassword, setConfirmPassword] = useState('')
  const [viewConfirmPassword, setViewConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{}:'",.<>\/?\\|`~]).{8,}$/

  const canContinue =
    strongPasswordRegex.test(password) &&
    strongPasswordRegex.test(confirmPassword) &&
    password === confirmPassword &&
    password.length > 6

  const ChangePassword = async (password: string) => {
    try {
      setLoading(true)

      const token = await getAuthToken()

      const response = await fetch(`${baseUrl?.replace(/\/$/, '')}/auth/recover/change`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? token : '',
        },
        body: JSON.stringify({ newPassword: password }),
      })

      const data = await response.json()

      if (!response.ok) {
        Alert.alert('Error', data.message || 'No se pudo cambiar la contraseña.')
        return
      }

      await deleteAuthToken()

      Alert.alert(
        'Contraseña actualizada',
        'Tu contraseña ha sido cambiada exitosamente. Ahora puedes iniciar sesión con tus nuevas credenciales.',
        [
          {
            text: 'Iniciar sesión',
            onPress: () => router.push('/auth'),
          },
        ]
      )
    } catch (error) {
      console.error('Error al cambiar la contraseña:', error)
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

      <Text style={styles.title}>Cambiar Contraseña</Text>
      <Text style={styles.subtitle}>
        Ingresa tu nueva contraseña
      </Text>

      <View style={styles.form}>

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
        <TouchableOpacity onPress={() => ChangePassword(password)} disabled={!canContinue || loading} style={[styles.mainButton, { backgroundColor: canContinue ? '#000' : '#ccc', opacity: loading ? 0.7 : 1 }]} >
          {loading
            ? <ActivityIndicator color='#fff' />
            : <Text style={styles.buttonText}>Cambiar Contraseña</Text>}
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