import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  Dimensions,
} from "react-native";
import { useNavigation } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { auth } from "../firebase.config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useStore } from "@/context/context";

const { width } = Dimensions.get("window");

const LoginScreen = () => {
  const { setToken } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusedField, setFocusedField] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigation = useNavigation();

  const handleInputChange =
    (setter: (value: string) => void) => (value: string) => {
      setter(value);
      if (errorMessage) {
        setErrorMessage(null);
      }
    };

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      if (!user.emailVerified) {
        Alert.alert(
          "Email Not Verified",
          "Please verify your email first. Check your inbox."
        );
        return;
      }

      const token = user.accessToken;
      setEmail("");
      setPassword("");
      setToken(token);
      Alert.alert("Success", "Login successful!");
      navigation.navigate("(tabs)");
    } catch (error: any) {
      let errorMsg = "Login failed. Please try again.";
      if (error.code === "auth/wrong-password")
        errorMsg = "Incorrect password. Please try again.";
      else if (error.code === "auth/user-not-found")
        errorMsg = "No user found with this email.";
      else if (error.code === "auth/invalid-email")
        errorMsg = "Invalid email format.";
      setErrorMessage(errorMsg);
    }
  };

  const handleRegister = () => {
    navigation.navigate("register");
  };

  const handleAdminNavigate = () => {
    navigation.navigate("Admin/AdminSignin");
  };

  return (
    <View style={styles.container}>
      {/* Decorative Top Shape */}
      <View style={styles.topVector} />

      {/* Profile icon in top-right */}
      <TouchableOpacity style={styles.profileIcon} onPress={handleAdminNavigate}>
        <FontAwesome name="user-circle-o" size={28} color="#fff" />
      </TouchableOpacity>

      <Image
        source={{ uri: "https://seekcdn.com/logo-placeholder.png" }}
        style={styles.logo}
      />
      <Text style={styles.title}>Sign in</Text>

      <View
        style={[
          styles.inputContainer,
          focusedField === "email" && styles.inputFocused,
        ]}
      >
        <FontAwesome name="envelope" size={20} color="#003366" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Email address"
          placeholderTextColor="#999"
          value={email}
          onChangeText={handleInputChange(setEmail)}
          keyboardType="email-address"
          autoCapitalize="none"
          onFocus={() => setFocusedField("email")}
          onBlur={() => setFocusedField("")}
        />
      </View>

      <View
        style={[
          styles.passwordContainer,
          focusedField === "password" && styles.inputFocused,
        ]}
      >
        <FontAwesome name="lock" size={20} color="#003366" style={styles.icon} />
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={handleInputChange(setPassword)}
          secureTextEntry={!isPasswordVisible}
          onFocus={() => setFocusedField("password")}
          onBlur={() => setFocusedField("")}
        />
        <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
          <FontAwesome
            name={isPasswordVisible ? "eye-slash" : "eye"}
            size={20}
            color="#003366"
          />
        </TouchableOpacity>
      </View>

      {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

      <TouchableOpacity onPress={() => navigation.navigate("ForgotPasswordScreen")}>
        <Text style={styles.forgotPassword}>Forgot password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
        <Text style={styles.signInButtonText}>Sign in</Text>
      </TouchableOpacity>

      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Don’t have an account?</Text>
        <TouchableOpacity onPress={handleRegister}>
          <Text style={styles.registerLink}> Register</Text>
        </TouchableOpacity>
      </View>

      {/* Decorative Bottom Shape */}
      <View style={styles.bottomVector} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#003366",
  },
  
  profileIcon: {
    position: "absolute",
    top: 100,
    right: 20,
    zIndex: 1,
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 12,
    height: 50,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    height: 50,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  icon: {
    marginRight: 10,
  },
  toggleButtonText: {
    color: "#003366",
    fontWeight: "bold",
  },
  forgotPassword: {
    color: "#FF007F",
    textAlign: "right",
    marginBottom: 20,
    fontWeight: "bold",
  },
  signInButton: {
    backgroundColor: "#FF007F",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  signInButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },
  registerText: {
    color: "#fff",
  },
  registerLink: {
    color: "#FF007F",
    fontWeight: "bold",
  },
  errorMessage: {
    color: "#ffcccb",
    marginBottom: 10,
    textAlign: "center",
  },
  inputFocused: {
    borderColor: "#FF007F",
    borderWidth: 2,
  },
});

export default LoginScreen;