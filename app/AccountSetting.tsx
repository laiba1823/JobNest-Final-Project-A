import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { getAuth, onAuthStateChanged, signOut, User } from "firebase/auth";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase.config"; // ✅ Correct path to your firebase config

type RootStackParamList = {
  AccountInfo: undefined;
  CreateNewPasswordScreen: undefined;
  PrivacySetting: undefined;
  EditProfileScreen: undefined;
  DeleteAccountScreen: undefined;
  signin: undefined; // For navigation after logout
};

export default function AccountSetting() {
  const [email, setEmail] = useState<string | null>(null);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        setEmail(user.email);

        // ✅ Fetch profile pic from Firestore
        const docRef = doc(db, "profilePic", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setProfilePic(data.url); // Cloudinary URL
        }
      }
    });

    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.reset({
        index: 0,
        routes: [{ name: "signin" }],
      });
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account Settings</Text>

      {profilePic && (
        <Image source={{ uri: profilePic }} style={styles.profileImage} />
      )}

      {email && (
        <View style={styles.section}>
          <Text style={styles.label}>Signed in as:</Text>
          <Text style={styles.email}>{email}</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.option}
        onPress={() => navigation.navigate("AccountInfo")}
      >
        <Text style={styles.optionText}>Account Info</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => navigation.navigate("CreateNewPasswordScreen")}
      >
        <Text style={styles.optionText}>Change Password</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() => navigation.navigate("EditProfileScreen")}
      >
        <Text style={styles.optionText}>Edit Profile</Text>
      </TouchableOpacity>

<TouchableOpacity
        style={styles.option}
        onPress={() => navigation.navigate("FeedbackScreen")}
      >
        <Text style={styles.optionText}>Feedback</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.option}
        onPress={() => navigation.navigate("DeleteAccountScreen")}
      >
        <Text style={styles.optionText}>Delete account</Text>
      </TouchableOpacity>


      {/* Pink Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    padding: 20,
    alignItems: "center", // Center profile image
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    marginTop: 40,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
    alignItems: "center",
  },
  label: {
    fontSize: 16,
    color: "#aaa",
  },
  email: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },
  option: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    width: "100%",
  },
  optionText: {
    color: "#fff",
    fontSize: 16,
  },
  logoutButton: {
    backgroundColor: "#FF007F",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
    width: "100%",
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
