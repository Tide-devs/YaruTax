import Constants from "expo-constants";
import React from 'react';
import { Text, View } from 'react-native';
const baseUrl = Constants.expoConfig?.extra?.API_BASE_URL;

export default function IndexUser() {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>User</Text>
        </View>
    );
}