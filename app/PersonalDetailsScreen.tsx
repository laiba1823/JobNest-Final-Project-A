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
import { SafeAreaView } from "react-native-safe-area-context";
// @ts-ignore
import Icon from "react-native-vector-icons/MaterialIcons";

import firebase from "../firebase.config";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";

export default function PersonalDetailsScreen() {
  const navigation = useNavigation();
  const db = getFirestore();
  const auth = getAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [location, setLocation] = useState("");
  const [interestedField, setInterestedField] = useState("");

  const countryCode = "+92";

  const handleBackPress = () => {
    Alert.alert(
      "Discard changes?",
      "Are you sure you want to leave this screen without saving?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Discard", onPress: () => navigation.goBack(), style: "destructive" },
      ]
    );
  };

  const handleSaveDetails = async () => {
    if (!firstName || !lastName || !email || !phoneNumber || !location || !interestedField) {
      Alert.alert("Error", "Please fill in all fields before saving.");
      return;
    }

    try {
      const uid = auth.currentUser?.uid;
      if (!uid) {
        Alert.alert("Error", "User not authenticated.");
        return;
      }

      await setDoc(doc(db, "users", uid), {
        firstName,
        lastName,
        email,
        phoneNumber: `${countryCode} ${phoneNumber}`,
        location,
        interestedField,
        timestamp: new Date(),
      });

      Alert.alert("Success", "Your details have been successfully saved!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Failed to save details. Please try again.");
      console.error("Error saving details:", error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Personal details</Text>
          <TouchableOpacity onPress={handleSaveDetails}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>First name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter first name"
            placeholderTextColor="#000"
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Last name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter last name"
            placeholderTextColor="#000"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter email address"
            placeholderTextColor="#000"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Phone number</Text>
          <View style={styles.phoneInputContainer}>
            <Text style={styles.countryCode}>{countryCode}</Text>
            <TextInput
              style={[styles.input, { flex: 1, borderWidth: 0 }]}
              placeholder="Enter phone number"
              placeholderTextColor="#000"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your location"
            placeholderTextColor="#000"
            value={location}
            onChangeText={setLocation}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Interested Field</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Marketing"
            placeholderTextColor="#000"
            value={interestedField}
            onChangeText={setInterestedField}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#003366",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 5,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 40,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  saveText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "500",
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: "#fff",
    marginBottom: 5,
    fontWeight: "bold",
  },
  input: {
    height: 50,
    borderWidth: 0,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 8,
    fontSize: 16,
    backgroundColor: "#fff",
    color: "#3a3232ff",
  },
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    backgroundColor: "#fff",
  },
  countryCode: {
    fontSize: 16,
    color: "#000",
    marginRight: 10,
    fontWeight: "bold",
  },
});
