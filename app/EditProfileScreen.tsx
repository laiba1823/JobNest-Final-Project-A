import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
//@ts-ignore
import Icon from "react-native-vector-icons/MaterialIcons";
import { db } from "../firebase.config";
import { getAuth } from "firebase/auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function EditProfileScreen() {
  const navigation = useNavigation();
  const auth = getAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [location, setLocation] = useState("");
  const [interestedField, setInterestedField] = useState("");
  const [loading, setLoading] = useState(true);

  const countryCode = "+92";

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const uid = auth.currentUser?.uid;
        if (!uid) {
          Alert.alert("Error", "User not authenticated.");
          return;
        }

        const userDoc = await getDoc(doc(db, "users", uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setFirstName(data.firstName || "");
          setLastName(data.lastName || "");
          setEmail(data.email || "");
          setPhoneNumber((data.phoneNumber || "").replace(`${countryCode} `, ""));
          setLocation(data.location || "");
          setInterestedField(data.interestedField || "");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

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

      await updateDoc(doc(db, "users", uid), {
        firstName,
        lastName,
        email,
        phoneNumber: `${countryCode} ${phoneNumber}`, 
        location,
        interestedField,
        updatedAt: new Date(),
      });

      Alert.alert("Success", "Your details have been updated!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Failed to update details. Please try again.");
      console.error("Error updating details:", error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
       
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity onPress={handleSaveDetails}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* First Name */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>First name</Text>
        <TextInput
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
          placeholder="Enter first name"
          placeholderTextColor="#000"
        />
      </View>

      {/* Last Name */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Last name</Text>
        <TextInput
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
          placeholder="Enter last name"
          placeholderTextColor="#000"
        />
      </View>

      {/* Email */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter email"
          placeholderTextColor="#000"
          keyboardType="email-address"
        />
      </View>

      {/* Phone Number */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Phone number</Text>
        <View style={styles.phoneInputContainer}>
          <Text style={styles.countryCode}>{countryCode}</Text>
          <TextInput
            style={[styles.input, { flex: 1, borderWidth: 0 }]}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Enter phone number"
            placeholderTextColor="#000"
            keyboardType="phone-pad"
          />
        </View>
      </View>

      {/* Location */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Home location</Text>
        <TextInput
          style={styles.input}
          value={location}
          onChangeText={setLocation}
          placeholder="Enter location"
          placeholderTextColor="#000"
        />
      </View>

      {/* Interested Field */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Interested Field</Text>
        <TextInput
          style={styles.input}
          value={interestedField}
          onChangeText={setInterestedField}
          placeholder="e.g. Web Development, Marketing"
          placeholderTextColor="#000"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#003366", 
    paddingHorizontal: 20, 
    paddingTop: 20,  
    justifyContent: "center", },

  header: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    marginBottom: 20, 
    marginTop:40 },

  headerTitle: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#fff" },

  saveText: { 
    fontSize: 16, 
    color: "#FF007F", 
    fontWeight: "500" },

  inputContainer: { 
    marginBottom: 15 },

  label: { 
    fontSize: 14, 
    color: "#fff", 
    marginBottom: 5, 
    fontWeight: "bold" },

  input: { 
    height: 50, 
    borderWidth: 1, 
    borderColor: "#ccc", 
    borderRadius: 8, 
    paddingHorizontal: 10, 
    fontSize: 16, 
    backgroundColor: "#fff", 
    color: "#000" },

  phoneInputContainer: { 
    flexDirection: "row", 
    alignItems: "center", 
    borderWidth: 1, 
    borderColor: "#ccc", 
    borderRadius: 8, 
    paddingHorizontal: 10, 
    height: 50, 
    backgroundColor: "#fff" },

  countryCode: { 
    fontSize: 16, 
    color: "#000", 
    marginRight: 10, 
    fontWeight: "bold" },

  loaderContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#003366" },
});
