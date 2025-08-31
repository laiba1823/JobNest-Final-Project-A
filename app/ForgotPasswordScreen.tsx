import React, { useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase.config";

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const handleSend = async () => {
    if (email.trim() === "") {
      setError("Please enter your email address.");
      return;
    }

    setError("");

    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "Password Reset",
        "A link has been sent to your email. Please check your inbox.",
        [{ text: "OK", onPress: () => navigation.navigate("signin") }]
      );
    } catch (err) {
      setError("Failed to send reset link. Please check your email address.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password</Text>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🔑</Text>
      </View>
      <Text style={styles.subtitle}>
        Please Enter Your Email Address To Receive a Verification Code.
      </Text>
      <TextInput
        style={[
          styles.input,
          error ? { borderColor: "#ffcccb" } : {},
        ]}
        placeholder="Email Address"
        placeholderTextColor="#888"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setError("");
        }}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {error && <Text style={styles.errorText}>{error}</Text>}

      <TouchableOpacity
        onPress={() => Alert.alert("Try another way")}
        style={styles.link}
      >
        <Text style={styles.linkText}>Try another way</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleSend}>
        <Text style={styles.buttonText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#003366",
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#FFFFFF",
  },
  iconContainer: {
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 50,
    marginBottom: 20,
  },
  icon: {
    fontSize: 30,
    color: "#003366",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#FFFFFF",
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    color: "#333",
  },
  errorText: {
    color: "#ffcccb",
    fontSize: 14,
    marginTop: 5,
    marginBottom: 5,
    textAlign: "left",
  },
  link: {
    marginTop: 10,
    alignSelf: "center",
  },
  linkText: {
    color: "#FFFFFF",
    fontSize: 14,
    textDecorationLine: "underline",
  },
  button: {
    height: 50,
    backgroundColor: "#FF007F",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});

export default ForgotPasswordScreen;
