import { Tabs } from "expo-router";
import React from "react";
import { Platform, TouchableOpacity } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { useColorScheme } from "@/hooks/useColorScheme";
import { useStore } from "@/context/context";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { isLoggedIn } = useStore();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2157ebff",
        headerShown: false, // ✅ by default header hide
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,

        headerStyle: {
          backgroundColor: "#003366",
        },
        headerTintColor: "white",
        headerTitleStyle: {
          fontWeight: "bold",
        },

        tabBarStyle: Platform.select({
          ios: { position: "absolute" },
          default: { backgroundColor: "#fff" },
        }),

        tabBarLabelStyle: {
          fontSize: 10,
          marginTop: 8,
        },
        tabBarIconStyle: {
          marginBottom: -8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={25} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="recommended"
        options={{
          title: "Recommended",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={25} name="star.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="myActivity"
        options={{
          title: "My Activity",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={25} name="clock.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={({ navigation }) => ({
          headerShown: isLoggedIn, // ✅ header only after login
          headerTitle: isLoggedIn ? "Profile" : "", // ✅ conditional header title
          tabBarLabel: "Profile", // ✅ always show tab label
          tabBarIcon: ({ color }) => (
            <IconSymbol size={25} name="person.fill" color={color} />
          ),
          headerRight: () =>
            isLoggedIn ? (
              <TouchableOpacity
                onPress={() => navigation.navigate("AccountSetting")}
                style={{ marginRight: 15 }}
              >
                <IconSymbol name="settings" size={22} color="white" />
              </TouchableOpacity>
            ) : null,
        })}
      />
    </Tabs>
  );
}
