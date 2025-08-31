import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { useNavigation } from "@react-navigation/native";
import { db, storage } from "../firebase.config"; 
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function UploadResumeScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const navigation = useNavigation();

  const handleUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "text/plain",
          "application/rtf",
        ],
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        Alert.alert("Upload canceled");
        return;
      }

      const file = result.assets[0];
      setSelectedFile(file);
      setModalVisible(false);

      const response = await fetch(file.uri);
      const blob = await response.blob();

      const storageRef = ref(storage, `resumes/${file.name}`);
      await uploadBytes(storageRef, blob);

      const downloadURL = await getDownloadURL(storageRef);

      await addDoc(collection(db, "resumes"), {
        name: file.name,
        url: downloadURL,
        size: file.size,
        type: file.mimeType || "unknown",
        uploadedAt: new Date(),
      });

      Alert.alert("Success", `Uploaded: ${file.name}`);

    } catch (error) {
      console.error("Error uploading file: ", error);
      Alert.alert("Error", "Failed to upload file.");
    }
  };

  return (
    <View style={styles.container}>
      

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Stay safe. Don’t include sensitive information in your documents.
        </Text>
        <Text style={styles.linkText}>More about privacy and data use</Text>
      </View>

      <TouchableOpacity
        style={styles.uploadButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.uploadButtonText}>Upload a résumé</Text>
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Upload requirements</Text>
            <Text style={styles.modalText}>
              Add up to 10 resumés. Accepted file types: doc, docx, pdf, txt, and rtf (2MB limit).
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleUpload}
                style={styles.uploadModalButton}
              >
                <Text style={styles.uploadModalButtonText}>Upload</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",  // dark navy blue bg
    padding: 20,
  },
  backText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff", // white text
  },
  infoBox: {
    backgroundColor: "#fff", // white input background style for info box
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  infoText: {
    color: "#333", // dark gray text on white
    fontSize: 14,
  },
  linkText: {
    color: "#FF007F", // bright pink link
    fontWeight: "bold",
    marginTop: 5,
  },
  uploadButton: {
    backgroundColor: "#FF007F", // bright pink button
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 30,
  },
  uploadButtonText: {
    color: "#fff", // white text on pink button
    fontSize: 16,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  modalText: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  cancelButton: {
    padding: 10,
  },
  cancelText: {
    fontSize: 16,
    color: "#FF007F",
  },
  uploadModalButton: {
    backgroundColor: "#003366", // navy blue button in modal
    padding: 10,
    borderRadius: 5,
  },
  uploadModalButtonText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
  // For inputs, if any:
  input: {
    backgroundColor: "#fff",
    color: "#333",
    padding: 10,
    borderRadius: 5,
    marginVertical: 8,
  },
  errorText: {
    color: "#ffcccb", // light pink/red error text
    marginTop: 5,
  },
});
