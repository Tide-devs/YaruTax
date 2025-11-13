import { Stack } from 'expo-router'

export default function HiddenLayout() {
 return (
  <Stack screenOptions={{ headerShown: false, gestureEnabled: false }}>
   <Stack.Screen name="index" options={{ presentation: 'card' }} />
  </Stack>
 )
}