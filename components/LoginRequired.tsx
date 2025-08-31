// @ts-nocheck
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

interface LoginRequiredProps {
  title?: string;
  image: string;
  description: string;
  illustration?: any;
}

const LoginRequired: React.FC<LoginRequiredProps> = ({
  title,
  description,
  image,
  illustration,
}) => {
  const navigation = useNavigation();

  const handleLogin = () => {
    navigation.navigate("signin");
  };

  const handleRegister = () => {
    navigation.navigate("register");
  };

  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} />
      {title && <Text style={styles.title}>{title}</Text>}
      <Text style={styles.description}>{description}</Text>
      <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
        <Text style={styles.signInText}>Sign in</Text>
      </TouchableOpacity>

      {/* Updated single-line register text */}
      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Don’t have an account? </Text>
        <TouchableOpacity onPress={handleRegister}>
          <Text style={styles.link}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366", // Dark blue background
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF007F", // Bright pink title
    marginVertical: 10,
    textAlign: "center",
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    marginVertical: 20,
  },
  description: {
    fontSize: 14,
    color: "#cccccc", // Light gray description
    textAlign: "center",
    marginVertical: 10,
  },
  signInButton: {
    backgroundColor: "#FF007F", // Bright pink button
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginVertical: 10,
    marginBottom: 30,
    width: "100%",
  },
  signInText: {
    color: "#fff", // White button text
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  registerContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  registerText: {
    fontSize: 14,
    color: "#ccc", // Light gray text
  },
  link: {
    color: "#FF007F", // Bright pink link
    fontWeight: "bold",
    fontSize: 14,
  },
});

export default LoginRequired;
