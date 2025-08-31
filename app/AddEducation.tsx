import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
  StatusBar,
} from "react-native";
import { db } from "../firebase.config"; // make sure your path is correct
import { collection, addDoc } from "firebase/firestore";

const AddEducation = () => {
  const [course, setCourse] = useState("");
  const [institution, setInstitution] = useState("");
  const [qualificationComplete, setQualificationComplete] = useState(false);
  const [expectedFinish, setExpectedFinish] = useState("");
  const [activities, setActivities] = useState("");

  const handleSubmit = async () => {
    if (!course.trim() || !institution.trim()) {
      Alert.alert(
        "Validation Error",
        "Please fill in the required fields: Course and Institution."
      );
      return;
    }

    try {
      await addDoc(collection(db, "education"), {
        course,
        institution,
        qualificationComplete,
        expectedFinish,
        activities,
        createdAt: new Date(),
      });
      Alert.alert("Success", "Education details saved successfully!");

      // Clear form fields
      setCourse("");
      setInstitution("");
      setQualificationComplete(false);
      setExpectedFinish("");
      setActivities("");
    } catch (error) {
      console.error("Error adding education details: ", error);
      Alert.alert("Error", "Failed to save education details.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Add Education</Text>

        <Text style={styles.label}>Course or qualification</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter course or qualification"
          placeholderTextColor="#666"
          value={course}
          onChangeText={setCourse}
        />

        <Text style={styles.label}>Institution</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter institution"
          placeholderTextColor="#666"
          value={institution}
          onChangeText={setInstitution}
        />

        <Text style={styles.label}>Expected finish</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter month/year"
          placeholderTextColor="#666"
          value={expectedFinish}
          onChangeText={setExpectedFinish}
        />

        <Text style={styles.label}>Course highlights</Text>
        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: "top" }]}
          placeholder="Add activities, projects, awards, or achievements during your study"
          placeholderTextColor="#666"
          multiline
          value={activities}
          onChangeText={setActivities}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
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
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0, // Android ke liye bhi safe space
  },
  container: {
    flexGrow: 1,
    padding: 20,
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
  button: {
    backgroundColor: "#FF007F",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default AddEducation;
