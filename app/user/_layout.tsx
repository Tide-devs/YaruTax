import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function UserLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: "#000", tabBarInactiveTintColor: "#9CA3AF", tabBarLabelStyle: { fontSize: 12, fontWeight: "500", } }}>
            <Tabs.Screen name="index" options={{ title: "Inicio", tabBarIcon: ({ color, focused }) => (<Ionicons name={focused ? "home" : "home-outline"} size={22} color={color} />), }} />
            <Tabs.Screen name="profile/index" options={{ title: "Inicio", tabBarIcon: ({ color, focused }) => (<Ionicons name={focused ? "person" : "person-outline"} size={22} color={color} />), }} />
            <Tabs.Screen name="hidden" options={{ href: null, tabBarStyle: { display: 'none' } }} />
        </Tabs>
    )
}