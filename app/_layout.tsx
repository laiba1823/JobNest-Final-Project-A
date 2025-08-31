import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/useColorScheme";
import { StoreProvider } from "@/context/context";
import * as SplashScreen from "expo-splash-screen";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await SplashScreen.preventAutoHideAsync();
        // Simulate loading tasks (fonts, API, etc.)
        if (fontsLoaded) {
          await new Promise((resolve) => setTimeout(resolve, 4000));
        }
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
        await SplashScreen.hideAsync();
      }
    }
    prepare();
  }, [fontsLoaded]);

  if (!appIsReady) return null;

  const commonHeaderOptions = {
    headerShown: false,
    headerStyle: { backgroundColor: "#003366" },
    headerTintColor: "#ffffff",
  };

  return (
    <StoreProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          {/* ✅ Splash screen added */}
          <Stack.Screen
            name="SplashScreen"
            options={{ headerShown: false }}
          />

          {/* Root Tabs */}
          <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
          />

          {/* Error screen */}
          <Stack.Screen name="+not-found" />

          {/* Auth screens */}
          <Stack.Screen
            name="signin"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="FeedbackScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="register"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="ForgotPasswordScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />

          {/* App functionality screens */}
          <Stack.Screen
            name="SearchScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="ProfilePicture"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AddLanguageScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="SearchResultsScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AddEducation"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AddCertificate"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="PersonalDetailsScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="CareerAdviceScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AccountSetting"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AccountInfo"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="CreateNewPasswordScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="EditProfileScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="DeleteAccountScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />

          {/* Admin Screens */}
          <Stack.Screen
            name="Admin/AdminSignin"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AdminDashboard/index"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AdminDashboard/ManageUsersScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AdminDashboard/AppAnalyticsScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
          <Stack.Screen
            name="AdminDashboard/HandleFeedbackScreen"
            options={{ ...commonHeaderOptions, title: "JOBNEST" }}
          />
        </Stack>

        <StatusBar style="light" />
      </ThemeProvider>
    </StoreProvider>
  );
}
