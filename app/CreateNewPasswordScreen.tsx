import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import {
  getAuth,
  updatePassword,
  signOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from "firebase/auth";

const CreateNewPasswordScreen = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation();
  const auth = getAuth();

  // REMOVE: headerShown false
  // useEffect(() => {
  //   navigation.setOptions({ headerShown: false });
  // }, [navigation]);

  const handleSave = async () => {
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    const user = auth.currentUser;

    if (!user || !user.email) {
      setError("User not found.");
      return;
    }

    Alert.prompt(
      "Re-authentication",
      "Enter your current password to continue.",
      async (oldPassword) => {
        if (!oldPassword) {
          setError("Re-authentication cancelled.");
          return;
        }

        const credential = EmailAuthProvider.credential(
          user.email,
          oldPassword
        );

        try {
          await reauthenticateWithCredential(user, credential);
          await updatePassword(user, newPassword);
          Alert.alert("Success", "Your password has been updated.", [
            {
              text: "OK",
              onPress: async () => {
                await signOut(auth); // Force logout
                navigation.reset({
                  index: 0,
                  routes: [{ name: "LoginScreen" }],
                });
              },
            },
          ]);
        } catch (error: any) {
          if (error.code === "auth/wrong-password") {
            setError("Incorrect current password.");
          } else {
            setError(error.message || "Failed to update password.");
          }
        }
      },
      "secure-text"
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create New Password</Text>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🔒</Text>
      </View>
      <Text style={styles.description}>
        Your new password must be different from previously used passwords.
      </Text>

      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="New Password"
          secureTextEntry={!showPassword}
          placeholderTextColor="#666"
          value={newPassword}
          onChangeText={(text) => {
            setNewPassword(text);
            setError("");
          }}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.toggleText}>
            {showPassword ? "Hide" : "Show"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          secureTextEntry={!showPassword}
          placeholderTextColor="#666"
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            setError("");
          }}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.toggleText}>
            {showPassword ? "Hide" : "Show"}
          </Text>
        </TouchableOpacity>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity
        style={[
          styles.saveButton,
          (!newPassword || !confirmPassword) && { backgroundColor: "#aaa" },
        ]}
        onPress={handleSave}
        disabled={!newPassword || !confirmPassword}
      >
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#fff",
  },
  iconContainer: {
    backgroundColor: "#FF007F",
    padding: 20,
    borderRadius: 50,
    marginBottom: 20,
  },
  icon: {
    fontSize: 30,
    color: "#fff",
  },
  description: {
    textAlign: "center",
    fontSize: 14,
    color: "#fff",
    marginBottom: 20,
  },
  inputWrapper: {
    width: "100%",
    marginBottom: 15,
  },
  input: {
    width: "100%",
    padding: 15,
    borderWidth: 1,
    borderColor: "#FF007F",
    borderRadius: 8,
    backgroundColor: "#fff",
    color: "#333",
  },
  toggleText: {
    position: "absolute",
    right: 15,
    top: 15,
    color: "#FF007F",
    fontWeight: "600",
  },
  saveButton: {
    backgroundColor: "#FF007F",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 10,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  errorText: {
    color: "#FFCCCC",
    fontSize: 14,
    marginBottom: 10,
    textAlign: "center",
  },
});

export default CreateNewPasswordScreen;
