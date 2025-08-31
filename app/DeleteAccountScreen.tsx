import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getAuth, deleteUser } from "firebase/auth";
import { doc, deleteDoc, getDoc } from "firebase/firestore";
import { ref, deleteObject } from "firebase/storage";
import { db, storage } from "../firebase.config";
import { Ionicons } from "@expo/vector-icons";

export default function DeleteAccountScreen() {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const handleDeleteAccount = async () => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to permanently delete your account?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes, Delete",
          style: "destructive",
          onPress: async () => {
            setLoading(true);
            try {
              const auth = getAuth();
              const user = auth.currentUser;

              if (!user) {
                Alert.alert("Error", "No user is currently signed in.");
                setLoading(false);
                return;
              }

              // Delete Firestore user data
              const userDocRef = doc(db, "users", user.uid);
              const userDoc = await getDoc(userDocRef);
              if (userDoc.exists()) {
                const userData = userDoc.data();

                // Delete profile picture from Storage (if exists)
                if (userData.profileImage) {
                  const imageRef = ref(storage, userData.profileImage);
                  await deleteObject(imageRef).catch(() => {});
                }

                await deleteDoc(userDocRef);
              }

              // Delete Auth account
              await deleteUser(user);

              Alert.alert(
                "Account Deleted",
                "Your account has been permanently deleted."
              );
              navigation.reset({
                index: 0,
                routes: [{ name: "signin" }],
              });
            } catch (error) {
              console.error("Error deleting account:", error);
              Alert.alert(
                "Error",
                "Failed to delete account. Please re-login and try again."
              );
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="warning-outline" size={50} color="#FF007F" />
        <Text style={styles.title}>Delete Account</Text>
        <Text style={styles.description}>
          Deleting your account will permanently remove all your data. This
          action cannot be undone.
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color="#FF007F" />
        ) : (
          <TouchableOpacity style={styles.button} onPress={handleDeleteAccount}>
            <Text style={styles.buttonText}>Delete Account Permanently</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366", // Match Profile screen background
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    color: "#000",
  },
  description: {
    textAlign: "center",
    color: "#555",
    marginVertical: 15,
    fontSize: 14,
  },
  button: {
    backgroundColor: "#FF007F", // Pink like logout button
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});