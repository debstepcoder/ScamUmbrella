import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./src/screens/HomeScreen";
import CallShieldScreen from "./src/screens/CallShieldScreen";
import LinkShieldScreen from "./src/screens/LinkShieldScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === "Home") iconName = focused ? "home" : "home-outline";
            else if (route.name === "CallShield") iconName = focused ? "mic-circle" : "mic-circle-outline";
            else if (route.name === "LinkShield") iconName = focused ? "link" : "link-outline";
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#3498db",
          tabBarInactiveTintColor: "#555",
          tabBarStyle: {
            backgroundColor: "#0d0d0d",
            borderTopColor: "#1a1a1a",
          },
          headerStyle: { backgroundColor: "#0d0d0d" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "ScamUmbrella ☂️", tabBarLabel: "Home" }}
        />
        <Tab.Screen
          name="CallShield"
          component={CallShieldScreen}
          options={{ title: "Call Shield", tabBarLabel: "Call Shield" }}
        />
        <Tab.Screen
          name="LinkShield"
          component={LinkShieldScreen}
          options={{ title: "Link Shield", tabBarLabel: "Link Shield" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
