import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { db } from "../firebase.config";
import { collection, addDoc } from "firebase/firestore";

const AddCertificate = () => {
  const [certificateName, setCertificateName] = useState("");
  const [organization, setOrganization] = useState("");
  const [completionDate, setCompletionDate] = useState("");
  const [certificateID, setCertificateID] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = async () => {
    if (!certificateName.trim() || !organization.trim()) {
      Alert.alert("Validation Error", "Please fill in the required fields: Certificate Name and Organization.");
      return;
    }

    try {
      await addDoc(collection(db, "certificates"), {
        certificateName,
        organization,
        completionDate,
        certificateID,
        description,
        createdAt: new Date(),
      });

      Alert.alert("Success", "Certificate details saved successfully!");

      setCertificateName("");
      setOrganization("");
      setCompletionDate("");
      setCertificateID("");
      setDescription("");
    } catch (error) {
      console.error("Error adding certificate details: ", error);
      Alert.alert("Error", "Failed to save certificate details.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Add Certificate</Text>

        <Text style={styles.label}>Certificate Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter certificate name"
          placeholderTextColor="#666"
          value={certificateName}
          onChangeText={setCertificateName}
        />

        <Text style={styles.label}>Issuing Organization</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter organization name"
          placeholderTextColor="#666"
          value={organization}
          onChangeText={setOrganization}
        />

        <Text style={styles.label}>Completion Date</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter month/year"
          placeholderTextColor="#666"
          value={completionDate}
          onChangeText={setCompletionDate}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 80, textAlignVertical: "top" }]}
          placeholder="Briefly describe this credential – you can also add a type."
          placeholderTextColor="#666"
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.warningText}>
          Stay safe. Don’t include sensitive personal information such as identity documents, 
          health, race, religion, or financial data.
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#003366",
  },
  container: {
    padding: 14,
    backgroundColor: "#003366",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#fff",
  },
  label: {
    color: "#fff",
    marginBottom: 5,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#fff",
    color: "#333",
    padding: 12,
    marginVertical: 8,
    borderRadius: 6,
  },
  warningText: {
    fontSize: 12,
    color: "#ffcccb",
    marginTop: 5,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#FF007F",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default AddCertificate;
