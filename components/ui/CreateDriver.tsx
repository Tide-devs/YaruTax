import { User } from '@/constants/users'
import { postRequest } from '@/services/api'
import { router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export type EditUserProps = {
 User: User | null
}

export default function CreateDriver() {
 const [name, setName] = useState('')
 const [lastName, setLastName] = useState('')
 const [phone, setPhone] = useState('')
 const [email, setEmail] = useState('')
 const [license, setLicense] = useState('')
 const [loading, setLoading] = useState(false)

 const canContinue =
  name.trim().length > 0 &&
  lastName.trim().length > 0 &&
  phone.trim().length > 0 &&
  email.trim().length > 0 &&
  license.trim().length > 0

 const handleSubmit = async () => {
  setLoading(true);
  try {
   const response = await postRequest(`user/profile/`, { name, lastName, email, phone, licenseNumber: license }, false);
   console.log(response)
   if (response.status === 200) {
    Alert.alert(
     'Éxito',
     'El usuario ha sido creado.',
     [
      {
       text: 'OK',
       onPress: () => router.back(),
      },
     ],
     { cancelable: false }
    );
   } else {
    Alert.alert('Error', 'No se pudo crear el usuario.');
   }
  } catch (error) {
   console.error(error);
   Alert.alert('Error', 'Ocurrió un error al crear el usuario.');
  } finally {
   setLoading(false);
  }
 }

 return (
  <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container} >
   <Text style={styles.title}>Agregar Conductor</Text>
   <Text style={styles.subtitle}>PAntalla para crear conductor</Text>

   <View style={styles.form}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
     <TextInput value={name} onChangeText={setName} placeholder='Nombre(s)' style={[styles.input, { flex: 1, marginRight: 8 }]} />
     <TextInput value={lastName} onChangeText={setLastName} placeholder='Apellido(s)' style={[styles.input, { flex: 1 }]} />
    </View>

    <TextInput value={phone} onChangeText={setPhone} placeholder='300 3003030' keyboardType='phone-pad' autoCapitalize='none' style={styles.input} />

    <TextInput value={email} onChangeText={setEmail} placeholder='Correo@dominio.com' keyboardType='email-address' autoCapitalize='none' style={styles.input} />
    <TextInput value={license} onChangeText={setLicense} placeholder='LC12345678901' keyboardType='email-address' autoCapitalize='none' style={styles.input} />
   </View>

   <TouchableOpacity disabled={!canContinue || loading} style={[styles.mainButton, { backgroundColor: canContinue ? '#000' : '#ccc', opacity: loading ? 0.7 : 1 },]} onPress={handleSubmit} >
    {loading ? <ActivityIndicator color='#fff' /> : <Text style={styles.buttonText}>Guardar</Text>}
   </TouchableOpacity>
  </KeyboardAvoidingView>
 )
}

const styles = StyleSheet.create({
 container: {
  flex: 1,
  paddingVertical: 20,
  justifyContent: 'center',
  paddingHorizontal: 24,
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
 }
})