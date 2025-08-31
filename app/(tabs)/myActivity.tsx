// @ts-nocheck
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Linking,
  Alert,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { collection, onSnapshot, deleteDoc, doc, query, where } from "firebase/firestore";
import { db } from "../../firebase.config";

import LoginRequired from "@/components/LoginRequired";
import { getData } from "@/utils/storage";
import { useStore } from "@/context/context";

export default function MyActivity() {
  const { getItem, isLoggedIn } = useStore();
  const userToken = getItem("token");
  const [token, setToken] = useState(isLoggedIn);
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const fetchToken = async () => {
      const savedToken = await getData("token");
      setToken(savedToken);
    };
    fetchToken();
  }, [userToken]);

  useEffect(() => {
    if (!token) return;

    // ✅ Real-time listener for saved jobs
    const q = query(collection(db, "savedJobs"), where("userId", "==", token)); 
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const jobs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setSavedJobs(jobs);
      },
      (error) => {
        console.error("Error fetching saved jobs:", error);
        Alert.alert("Error", "Failed to load saved jobs.");
      }
    );

    // Cleanup listener when screen unmounts
    return () => unsubscribe();
  }, [token]);

  const handleUnsaveJob = async (jobId) => {
    try {
      await deleteDoc(doc(db, "savedJobs", jobId));
      // ✅ No need to manually update state, snapshot will auto update
      Alert.alert("Removed", "Job unsaved successfully.");
    } catch (error) {
      console.error("Error unsaving job:", error);
      Alert.alert("Error", "Failed to unsave the job.");
    }
  };

  const renderSavedJob = ({ item }) => (
    <View style={styles.jobCard}>
      <View style={styles.headerRow}>
        <Text style={styles.jobTitle}>{item.job_title}</Text>
        <TouchableOpacity onPress={() => handleUnsaveJob(item.id)}>
          <FontAwesome
            name="bookmark"
            size={24}
            color="#FF007F"
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.jobDetailText}>Company: {item.employer_name}</Text>
      <Text style={styles.jobDetailText}>Location: {item.job_location}</Text>
      <Text style={styles.jobDetailText} numberOfLines={2}>
        Description: {item.job_description}
      </Text>
      <TouchableOpacity
        style={styles.applyButton}
        onPress={() => Linking.openURL(item.job_apply_link)}
      >
        <Text style={styles.applyButtonText}>Apply Now</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {!isLoggedIn ? (
        <LoginRequired
          title="Keep track of your jobs"
          description="Save your favourites for later."
        />
      ) : savedJobs.length === 0 ? (
        <View style={styles.contentContainer}>
          <Text style={styles.noJobsTitle}>You have no saved jobs</Text>
          <Text style={styles.noJobsDescription}>
            Like the look of a job? Save it using the star so you can apply
            later.
          </Text>
        </View>
      ) : (
        <FlatList
          data={savedJobs}
          keyExtractor={(item) => item.id}
          renderItem={renderSavedJob}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    height: "100%",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 2,
  },
  noJobsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  noJobsDescription: {
    fontSize: 14,
    color: "#fff",
    textAlign: "center",
    marginHorizontal: 20,
  },
  listContainer: {
    padding: 15,
    marginTop: 10,
    paddingTop: 50,
  },
  jobCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 6,
    width: "100%",
    elevation: 2,
  },
  jobTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
    color: "#003366",
  },
  jobDetailText: {
    color: "#333",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  applyButton: {
    backgroundColor: "#FF007F",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginTop: 8,
    alignItems: "center",
    alignSelf: "flex-start",
  },
  applyButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
