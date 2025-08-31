import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import RNPickerSelect from "react-native-picker-select";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

// Firebase
import { db } from "../firebase.config";
import { collection, addDoc } from "firebase/firestore";

export default function AddLanguageScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const navigation = useNavigation();

  const languages = [ { label: "English", value: "English" },
    { label: "Urdu", value: "Urdu" },
    { label: "French", value: "French" },
    { label: "Spanish", value: "Spanish" },
    { label: "German", value: "German" },
    { label: "Chinese", value: "Chinese" },
    { label: "Arabic", value: "Arabic" },];

  const handleSave = async () => {
    if (!selectedLanguage.trim()) {
      Alert.alert("Error", "Please select a language.");
      return;
    }

    try {
      await addDoc(collection(db, "languages"), {
        language: selectedLanguage,
        timestamp: new Date(),
      });

      Alert.alert("Success", `Language "${selectedLanguage}" added successfully!`);
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Failed to add language. Try again.");
      console.error("Error saving language:", error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Add Language</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        {/* Dropdown for Selecting Language */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Select a Language</Text>
          <RNPickerSelect
            onValueChange={(value) => setSelectedLanguage(value)}
            items={languages}
            placeholder={{ label: "Select a language...", value: null }}
            style={pickerSelectStyles}
            useNativeAndroidPickerStyle={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#003366",
  },
  container: {
    flex: 1,
    backgroundColor: "#003366",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  saveText: {
    fontSize: 16,
    color: "#FF007F",
    fontWeight: "500",
  },
  inputContainer: {
    marginTop: 10,
  },
  label: {
    fontSize: 14,
    color: "#fff",
    marginBottom: 5,
  },
});

const pickerSelectStyles = {
  inputAndroid: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 8,
    color: "black",
    backgroundColor: "#f6eff2ff",
  },
};
