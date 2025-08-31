// app/SplashScreen.tsx
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Animated,
  Easing,
} from "react-native";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();

  // animations
  const scaleValue = useRef(new Animated.Value(0)).current;
  const fadeValue = useRef(new Animated.Value(0)).current;
  const pulseValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // scale animation (logo zoom-in)
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();

    // fade-in subtitle
    Animated.timing(fadeValue, {
      toValue: 1,
      duration: 2000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();

    // pulse effect for logo
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseValue, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseValue, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // redirect after 5 sec
    const timer = setTimeout(() => {
      router.replace("/(tabs)");
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#003366" barStyle="light-content" />

      {/* Title with zoom + pulse */}
      <Animated.View
        style={{
          transform: [{ scale: scaleValue }, { scale: pulseValue }],
        }}
      >
        <Text style={styles.title}>JOBNEST</Text>
      </Animated.View>

      {/* Subtitle with fade-in */}
      <Animated.Text style={[styles.subtitle, { opacity: fadeValue }]}>
        Your journey to success starts here.
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366", // navy background
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 44,
    fontWeight: "bold",
    color: "#FFFFFF", // white
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: 18,
    color: "#FF007F", // hot pink accent
    marginTop: 15,
    fontWeight: "600",
  },
});
