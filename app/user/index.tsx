import { Ionicons } from '@expo/vector-icons'
import Constants from 'expo-constants'
import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native'
import MapView, { LatLng, Marker, Polyline, Region } from 'react-native-maps'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useDebounce } from 'use-debounce'


import { postRequest } from '@/services/api'
import { disconnectSocket } from '@/services/socket'
import { deleteToken, getToken } from '@/services/token'
import { router } from 'expo-router'
import { jwtDecode } from 'jwt-decode'

const ORS_API_KEY = Constants.expoConfig?.extra?.API_KEY_MAPS_API
const GEOAPIFY_KEY = Constants.expoConfig?.extra?.GEOAPIFY_KEY

type FormData = { from: string; to: string }
type Markers = { from: LatLng | null; to: LatLng | null }

export default function IndexUser() {
    const [formData, setFormData] = useState<FormData>({ from: '', to: '' })
    const [markers, setMarkers] = useState<Markers>({ from: null, to: null })
    const [routeCoords, setRouteCoords] = useState<LatLng[]>([])
    const [loading, setLoading] = useState(false)
    const [travelInfo, setTravelInfo] = useState<{ distance: number; duration: number } | null>(null)
    const [activeInput, setActiveInput] = useState<'from' | 'to' | null>(null)

    const [debouncedFrom] = useDebounce(formData.from, 500)
    const [debouncedTo] = useDebounce(formData.to, 500)
    const mapRef = useRef<MapView>(null)

    const region: Region = {
        latitude: 6.963333,
        longitude: -75.417222,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
    }

    const getAddressFromCoords = async (coords: LatLng) => {
        try {
            const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}&addressdetails=1`
            const res = await fetch(url, { headers: { 'User-Agent': 'expo-yarutax' } })
            const data = await res.json()
            return data.display_name || ''
        } catch {
            try {
                const fallbackUrl = `https://api.geoapify.com/v1/geocode/reverse?lat=${coords.latitude}&lon=${coords.longitude}&apiKey=${GEOAPIFY_KEY}`
                const res = await fetch(fallbackUrl)
                const data = await res.json()
                return data.features?.[0]?.properties?.formatted || ''
            } catch {
                return ''
            }
        }
    }

    const getCoordsFromAddress = async (address: string): Promise<LatLng | null> => {
        try {
            const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`
            const res = await fetch(url, { headers: { 'User-Agent': 'expo-yarutax' } })
            const text = await res.text()

            if (text.startsWith('<')) throw new Error('HTML response from Nominatim')
            const data = JSON.parse(text)
            if (data.length > 0) {
                return { latitude: parseFloat(data[0].lat), longitude: parseFloat(data[0].lon) }
            }
            return null
        } catch {
            try {
                const fallbackUrl = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&apiKey=${GEOAPIFY_KEY}`
                const res = await fetch(fallbackUrl)
                const data = await res.json()
                const feature = data.features?.[0]?.geometry?.coordinates
                if (feature) {
                    return { latitude: feature[1], longitude: feature[0] }
                }
                return null
            } catch {
                return null
            }
        }
    }

    const fetchRoute = async (fromCoords: LatLng, toCoords: LatLng) => {
        const url = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${ORS_API_KEY}&start=${fromCoords.longitude},${fromCoords.latitude}&end=${toCoords.longitude},${toCoords.latitude}`
        const res = await fetch(url)
        const json = await res.json()

        const coords: LatLng[] = json.features[0].geometry.coordinates.map(
            ([lng, lat]: [number, number]) => ({ latitude: lat, longitude: lng })
        )

        setRouteCoords(coords)

        const summary = json.features[0].properties.summary
        setTravelInfo({
            distance: summary.distance / 1000,
            duration: summary.duration / 60,
        })

        const latDelta = Math.abs(fromCoords.latitude - toCoords.latitude) * 1.5
        const lngDelta = Math.abs(fromCoords.longitude - toCoords.longitude) * 1.5

        mapRef.current?.animateToRegion(
            {
                latitude: (fromCoords.latitude + toCoords.latitude) / 2,
                longitude: (fromCoords.longitude + toCoords.longitude) / 2,
                latitudeDelta: Math.max(latDelta, 0.02),
                longitudeDelta: Math.max(lngDelta, 0.02),
            },
            500
        )
    }

    useEffect(() => {
        const calculateRoute = async () => {
            if (!debouncedFrom || !debouncedTo) return
            setLoading(true)
            try {
                const fromCoords = await getCoordsFromAddress(debouncedFrom)
                const toCoords = await getCoordsFromAddress(debouncedTo)

                if (!fromCoords || !toCoords) {
                    setRouteCoords([])
                    setTravelInfo(null)
                    return
                }

                setMarkers({ from: fromCoords, to: toCoords })
                await fetchRoute(fromCoords, toCoords)
            } catch {
                Alert.alert('Error', 'No se pudo calcular la ruta')
            } finally {
                setLoading(false)
            }
        }
        calculateRoute()
    }, [debouncedFrom, debouncedTo])

    const formatDuration = (duration: number) => {
        if (duration < 60) return `${duration.toFixed(0)} min`
        const hours = Math.floor(duration / 60)
        const minutes = Math.round(duration % 60)
        return `${hours} h ${minutes} min`
    }

    const handleLogout = async () => {
        Alert.alert('Cerrar sesión', '¿Deseas salir?',
            [
                { text: 'No', style: 'cancel' },
                {
                    text: 'Sí',
                    onPress: async () => {
                        await disconnectSocket()
                        await deleteToken()
                        router.push('/auth')
                    },
                },
            ]
        )
    }

    const handleRequest = async () => {
        try {
            const temp: any = await getToken()
            const token: any = await jwtDecode(temp)
            const request = await postRequest('request/', {
                customerId: token.userId,
                pickupLocation: formData.from,
                dropoffLocation: formData.to,
                distance: travelInfo?.distance.toFixed(2),
            }, false)

            if (request.statusCode === 200) {
                router.push('/(hidden)')
            }
        } catch (error) {
            console.error('❌ Error al enviar solicitud:', error)
        }
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View style={styles.header}>
                    <Text style={styles.headerText}>Yarutax</Text>
                    <TouchableOpacity onPress={handleLogout}>
                        <Ionicons name='log-out-outline' size={30} color='#000' />
                    </TouchableOpacity>
                </View>

                <View style={styles.body}>
                    <View style={styles.bodyHeaderContainer}>
                        <MapView ref={mapRef} style={styles.map} initialRegion={region} onPress={async (e) => { if (!activeInput) { return } const coords = e.nativeEvent.coordinate; const address = await getAddressFromCoords(coords); setFormData((prev) => ({ ...prev, [activeInput]: address })); setMarkers((prev) => ({ ...prev, [activeInput]: coords })) }}>
                            {markers.from && <Marker coordinate={markers.from} title='Origen' pinColor='green' />}
                            {markers.to && <Marker coordinate={markers.to} title='Destino' pinColor='red' />}
                            {routeCoords.length > 0 && <Polyline coordinates={routeCoords} strokeColor='#000' strokeWidth={4} />}
                        </MapView>

                        <View style={styles.form}>
                            {(['from', 'to'] as Array<keyof FormData>).map((key) => (
                                <View style={styles.inputGroup} key={key}>
                                    <Text style={styles.inputLabel}>{key === 'from' ? 'From' : 'To'}</Text>
                                    <View style={styles.inputRow}>
                                        <TextInput placeholder={key === 'from' ? 'Ej: Cl. 10 #45-30 Medellin' : 'Ej: C.C. Santafé Medellin'} value={formData[key]} onFocus={() => setActiveInput(key as 'from' | 'to')} onChangeText={(text) => setFormData((prev) => ({ ...prev, [key]: text }))} style={styles.input} />
                                        {formData[key].length > 0 && (
                                            <TouchableOpacity onPress={() => { setFormData((prev) => ({ ...prev, [key]: '' })); setMarkers((prev) => ({ ...prev, [key]: null })) }}>
                                                <Text style={styles.clearBtn}>✕</Text>
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                </View>
                            ))}
                        </View>

                        {travelInfo && (
                            <View style={styles.travelInfo}>
                                <Text style={styles.travelText}>
                                    🕒 {formatDuration(travelInfo.duration)} • {travelInfo.distance.toFixed(2)} km
                                </Text>
                            </View>
                        )}
                    </View>

                    <View style={styles.footer}>
                        <TouchableOpacity style={[styles.button, (!formData.from || !formData.to) && { opacity: 0.5 }]} disabled={!formData.from || !formData.to || loading} onPress={handleRequest} >
                            {loading ? <ActivityIndicator color='#fff' /> : <Text style={styles.buttonText}>Search Driver</Text>}
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { marginTop: 5, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerText: { fontSize: 20, fontWeight: '700' },
    body: { flex: 1, padding: 20 },
    bodyHeaderContainer: { flex: 1 },
    map: { width: '100%', flex: 1, borderRadius: 15 },
    form: { marginTop: 10 },
    inputGroup: { marginBottom: 10 },
    inputLabel: { fontWeight: '600', color: '#333', marginBottom: 5 },
    inputRow: { flexDirection: 'row', alignItems: 'center' },
    input: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 12, backgroundColor: '#f9f9f9' },
    clearBtn: { marginLeft: 8, fontSize: 18, color: '#888' },
    footer: { alignItems: 'center', marginVertical: 10 },
    button: { backgroundColor: '#000', paddingVertical: 15, paddingHorizontal: 50, borderRadius: 30 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    travelInfo: { marginTop: 10, alignItems: 'center' },
    travelText: { fontSize: 16, fontWeight: '500', color: '#333' },
})