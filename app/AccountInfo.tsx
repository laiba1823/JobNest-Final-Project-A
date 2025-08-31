import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { getAuth, User } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { MaterialIcons } from "@expo/vector-icons";

const PINK_COLOR = "#FF007F";
const BLUE_BG = "#003366";
const WHITE = "#fff";

export default function AccountInfo() {
  const [userAuth, setUserAuth] = useState<User | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const auth = getAuth();
  const db = getFirestore();

  const getValue = (...fields: any[]) => {
    for (let val of fields) {
      if (val !== undefined && val !== null && val !== "") return val;
    }
    return "Not provided";
  };

  const fetchUserData = async () => {
    if (!auth.currentUser) {
      setUserAuth(null);
      setUserData(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setUserAuth(auth.currentUser);

      const userId = auth.currentUser.uid;
      const usersDocRef = doc(db, "users", userId);
      const usersSnap = await getDoc(usersDocRef);

      if (usersSnap.exists()) {
        setUserData(usersSnap.data());
      } else {
        setUserData(null);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={PINK_COLOR} />
      </View>
    );
  }

  if (!userAuth) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No user logged in.</Text>
      </View>
    );
  }

  const {
    email,
    firstName,
    lastName,
    interestedField,
    location,
    phoneNumber,
    timestamp,
  } = userData || {};

  const displayName = getValue(
    `${firstName || ""} ${lastName || ""}`.trim(),
    userAuth.displayName
  );

  const createdAt = timestamp
    ? new Date(timestamp.seconds * 1000)
    : userAuth.metadata.creationTime
    ? new Date(userAuth.metadata.creationTime)
    : null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Account Information</Text>

      <View style={styles.card}>
        <View style={styles.infoRow}>
          <MaterialIcons name="person" size={20} color={BLUE_BG} />
          <Text style={styles.label}>Name:</Text>
        </View>
        <Text style={styles.value}>{displayName || "Not provided"}</Text>

        <View style={styles.infoRow}>
          <MaterialIcons name="email" size={20} color={BLUE_BG} />
          <Text style={styles.label}>Email:</Text>
        </View>
        <Text style={styles.value}>{email || "Not provided"}</Text>

        <View style={styles.infoRow}>
          <MaterialIcons name="location-on" size={20} color={BLUE_BG} />
          <Text style={styles.label}>Location:</Text>
        </View>
        <Text style={styles.value}>{location || "Not provided"}</Text>

        <View style={styles.infoRow}>
          <MaterialIcons name="work" size={20} color={BLUE_BG} />
          <Text style={styles.label}>Interested Field:</Text>
        </View>
        <Text style={styles.value}>{interestedField || "Not provided"}</Text>

        <View style={styles.infoRow}>
          <MaterialIcons name="phone" size={20} color={BLUE_BG} />
          <Text style={styles.label}>Phone Number:</Text>
        </View>
        <Text style={styles.value}>{phoneNumber || "Not provided"}</Text>

        <View style={styles.infoRow}>
          <MaterialIcons name="calendar-today" size={20} color={BLUE_BG} />
          <Text style={styles.label}>Account Created:</Text>
        </View>
        <Text style={styles.value}>
          {createdAt ? createdAt.toLocaleDateString() : "Not provided"}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: BLUE_BG,
    flexGrow: 1,
     justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: WHITE,
    marginBottom: 20,
    marginTop: 50,
    
  },
  card: {
    backgroundColor: WHITE,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  label: {
    fontWeight: "600",
    fontSize: 16,
  },
  value: {
    fontSize: 16,
    color: "#555",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: BLUE_BG,
  },
  errorText: {
    color: WHITE,
    fontSize: 16,
  },
});
