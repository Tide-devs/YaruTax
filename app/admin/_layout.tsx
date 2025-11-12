import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function AdminLayout() {
 return (
  <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: "#000", tabBarInactiveTintColor: "#9CA3AF", tabBarLabelStyle: { fontSize: 12, fontWeight: "500", }}} >
   <Tabs.Screen name="index" options={{ title: "Inicio", tabBarIcon: ({ color, focused }) => (<Ionicons name={focused ? "home" : "home-outline"} size={22} color={color} />), }} />
   <Tabs.Screen name="taxis/index" options={{ title: "Taxis", tabBarIcon: ({ color, focused }) => (<Ionicons name={focused ? "car" : "car-outline"} size={22} color={color} />), }} />
   <Tabs.Screen name="drivers/index" options={{ title: "Taxistas", tabBarIcon: ({ color, focused }) => (<Ionicons name={focused ? "person" : "person-outline"} size={22} color={color} />), }} />
   <Tabs.Screen name="users/index" options={{ title: "Usuarios", tabBarIcon: ({ color, focused }) => (<Ionicons name={focused ? "people" : "people-outline"} size={22} color={color} />), }} />
  </Tabs>
 );
}