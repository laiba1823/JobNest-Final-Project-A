import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { SafeAreaView } from "react-native-safe-area-context";

// Cloudinary config
const CLOUD_NAME = "deyqm5sw3";
const UPLOAD_PRESET = "jobnest_profile";

export default function ProfilePictureScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [imageType, setImageType] = useState<string>("jpeg");
  const [uploading, setUploading] = useState(false);

  const navigation = useNavigation();
  const auth = getAuth();
  const firestore = getFirestore();

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Please allow photo library access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setImage(asset.base64 ?? null);
      setImageType(asset.type ?? "jpeg");
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Please allow camera access.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setImage(asset.base64 ?? null);
      setImageType(asset.type ?? "jpeg");
    }
  };

  const uploadToCloudinary = async (base64Image: string, type: string) => {
    try {
      const safeId = `profile_${Date.now()}`;
      const data = {
        file: `data:image/${type};base64,${base64Image}`,
        upload_preset: UPLOAD_PRESET,
        public_id: safeId,
      };

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const json = await res.json();

      if (json.secure_url) {
        return json.secure_url;
      } else {
        console.error("Cloudinary response error:", json);
        throw new Error(json?.error?.message || "Cloudinary upload failed");
      }
    } catch (err) {
      console.error("Error in uploadToCloudinary:", err);
      throw err;
    }
  };

  const handleSave = async () => {
    if (!image) {
      Alert.alert("No Image", "Please select an image before saving.");
      return;
    }
    if (!auth.currentUser) {
      Alert.alert("Error", "User not logged in.");
      return;
    }

    try {
      setUploading(true);

      const imageUrl = await uploadToCloudinary(image, imageType);

      const userId = auth.currentUser.uid;
      await setDoc(doc(firestore, "profilePic", userId), {
        url: imageUrl,
        uploadedAt: new Date(),
      });

      Alert.alert("Success", "Profile picture updated.");
      navigation.goBack();
    } catch (error) {
      console.error("Error uploading profile picture:", error);
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile Picture</Text>
          <TouchableOpacity onPress={handleSave} disabled={uploading}>
            <Text style={[styles.saveText, uploading && { opacity: 0.5 }]}>
              {uploading ? "Uploading..." : "Save"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.imageContainer}>
          {image ? (
            <Image
              source={{ uri: `data:image/${imageType};base64,${image}` }}
              style={styles.image}
            />
          ) : (
            <View style={styles.placeholder}>
              <Icon name="person" size={80} color="#003366" />
            </View>
          )}
        </View>

        {uploading && <ActivityIndicator size="large" color="#FF007F" />}

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={pickImage}
            disabled={uploading}
          >
            <Icon name="photo-library" size={24} color="#fff" />
            <Text style={styles.buttonText}>Choose from Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={takePhoto}
            disabled={uploading}
          >
            <Icon name="camera-alt" size={24} color="#fff" />
            <Text style={styles.buttonText}>Take a Photo</Text>
          </TouchableOpacity>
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
    paddingTop: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "#003366",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  saveText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#FF007F",
  },
  imageContainer: {
    alignItems: "center",
    marginVertical: 30,
  },
  image: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 3,
    borderColor: "#FF007F",
  },
  placeholder: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonContainer: {
    marginTop: 40,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FF007F",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 20,
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
  },
});
