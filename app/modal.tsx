import CreateDriver from '@/components/ui/CreateDriver'
import CreateTaxi from '@/components/ui/CreateTaxi'
import EditDriver from '@/components/ui/EditDriver'
import EditTaxi from '@/components/ui/EditTaxi'
import EditUser from '@/components/ui/EditUser'
import PrivacyPolicy from '@/components/ui/PrivacyPolicy'
import { useLocalSearchParams } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

export default function ModalScreen() {
  const params = useLocalSearchParams();
  const type = Array.isArray(params.type) ? params.type[0] : params.type;
  const dataParam = Array.isArray(params.data) ? params.data[0] : params.data;

  const userData = dataParam ? JSON.parse(decodeURIComponent(dataParam)) : null;

  return (
    <View style={styles.container}>
      {type === 'policiesAndTerms' ? (
        <PrivacyPolicy />
      ) : type === 'editTaxi' ? (
        <EditTaxi Taxi={userData} />
      ) : type === 'createTaxi' ? (
        <CreateTaxi />
      ) : type === 'editDriver' ? (
        <EditDriver User={userData} />
      ) : type === 'createDriver' ? (
        <CreateDriver />
      ) : type === 'editUser' ? (
        <EditUser User={userData} />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            No hay contenido disponible para mostrar.
          </Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  link: {
    alignItems: 'center',
    marginTop: 15,
    paddingVertical: 15,
  },
  backText: {
    fontWeight: 'bold',
    color: '#000',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#555',
  },
})