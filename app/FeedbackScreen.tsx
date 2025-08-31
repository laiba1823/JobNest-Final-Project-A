import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { db } from "../firebase.config"; // ⚠️ Adjust path based on your project
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // ✅ For getting logged-in user info

export default function FeedbackScreen() {
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const submitFeedback = async () => {
    if (feedback.trim().length < 5) {
      Alert.alert("Error", "Please enter at least 5 characters.");
      return;
    }

    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      Alert.alert("Login Required", "Please login to submit feedback.");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "feedbacks"), {
        userId: user.uid,
        email: user.email,
        text: feedback,
        createdAt: serverTimestamp(),
      });

      Alert.alert("Thank you!", "Your feedback has been submitted.");
      setFeedback("");
    } catch (error) {
      console.error("Error saving feedback:", error);
      Alert.alert("Error", "Failed to send feedback. Please try again.");
    }

    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Send us your Feedback</Text>

      <TextInput
        style={styles.input}
        placeholder="Type your feedback here..."
        placeholderTextColor="#aaa"
        multiline
        numberOfLines={4}
        value={feedback}
        onChangeText={setFeedback}
        editable={!loading}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={submitFeedback}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Submitting..." : "Submit"}
        </Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: "#000",
    minHeight: 100,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#ff007f", // Bright pink as per your UI theme
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#cc0066",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
