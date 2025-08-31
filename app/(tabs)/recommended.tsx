// @ts-nocheck
import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  Linking,
  Alert,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import CustomHeader from "@/components/CustomHeader";
import LoginRequired from "@/components/LoginRequired";
import { useStore } from "@/context/context";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { FontAwesome } from "@expo/vector-icons";

export default function Recommended() {
  const route = useRoute();
  const navigation = useNavigation();
  const { isLoggedIn, removeToken } = useStore();

  const [jobs, setJobs] = useState([]);
  const db = getFirestore();
  const auth = getAuth();

  useEffect(() => {
    const fetchJobs = async () => {
      if (!isLoggedIn) return;

      // agar jobs route params me aayi hain to directly set kar do
      if (route.params?.jobs) {
        try {
          const parsedJobs = JSON.parse(route.params.jobs);
          setJobs(parsedJobs);
          return;
        } catch (e) {
          console.log("Failed to parse jobs from route params");
        }
      }

      try {
        const uid = auth.currentUser?.uid;
        if (!uid) return;

        const userDoc = await getDoc(doc(db, "users", uid));
        if (!userDoc.exists) return;

        const userData = userDoc.data();
        const userLocation = userData.location || "Pakistan";
        const userKeyword = userData.interestedField?.trim().toLowerCase();
        const query = `${userKeyword} jobs in ${userLocation}`;

        const apiKeys = [
          "4cb12a8120msh9c1540959aeccbap15dd1cjsn512573e883aa",
          "6b08cbf4camshb7b0dbeeef793c7p193edajsn7246191078b8",
        ];

        const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(
          query
        )}&page=1&num_pages=1&country=pk&date_posted=all`;

        for (const apiKey of apiKeys) {
          try {
            const response = await fetch(url, {
              method: "GET",
              headers: {
                "x-rapidapi-key": apiKey,
                "x-rapidapi-host": "jsearch.p.rapidapi.com",
              },
            });

            if (response.ok) {
              const json = await response.json();
              // loader skip karne ke liye sidha data set kar do
              setJobs(json.data || []);
              return;
            }
          } catch (err) {
            console.warn("API key failed", err);
          }
        }

        setJobs([]);
      } catch (err) {
        console.error("Error fetching fallback jobs:", err);
        setJobs([]);
      }
    };

    fetchJobs();
  }, [route.params, isLoggedIn]);

  const saveJob = async (job) => {
    if (!isLoggedIn) {
      Alert.alert("Login required", "Please login to save jobs.");
      return;
    }

    try {
      const uid = auth.currentUser?.uid;
      if (!uid) {
        Alert.alert("Error", "User not authenticated.");
        return;
      }

      const jobId =
        job.job_id ||
        job.job_title.replace(/\s+/g, "_") +
          "_" +
          job.employer_name.replace(/\s+/g, "_");

      await setDoc(doc(db, "savedJobs", jobId), {
        userId: uid,
        job_title: job.job_title,
        employer_name: job.employer_name,
        job_location: job.job_location,
        job_description: job.job_description || "",
        job_apply_link:
          job.job_apply_link || job.job_google_link || job.job_id_link || "",
        saved_at: new Date(),
      });

      Alert.alert("Success", "Job saved to My Activity!");
    } catch (error) {
      Alert.alert("Error", "Failed to save job.");
      console.error("Save job error:", error);
    }
  };

  const applyNow = async (url) => {
    if (!url) {
      Alert.alert("No URL", "No application link available for this job.");
      return;
    }
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert("Error", "Cannot open the job link.");
    }
  };

  const handleLogout = () => {
    removeToken();
  };

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor="#003366" barStyle="light-content" />
        <LoginRequired
          title="Let us do the work"
          description="Sign in to get new job recommendations tailored to you"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#003366" barStyle="light-content" />
      <CustomHeader navigation={navigation} onLogout={handleLogout} />

      {jobs.length === 0 ? (
        <View style={styles.noJobsSection}>
          <Text style={styles.noJobsTitle}>No recommended jobs yet</Text>
          <Text style={styles.noJobsDescription}>
            Discover new opportunities based on your profile and activity.
          </Text>
        </View>
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item, index) =>
            item.job_id ? item.job_id.toString() : index.toString()
          }
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.jobCard}>
              <View style={styles.jobHeader}>
                <Text style={styles.jobTitle}>{item.job_title}</Text>
                <TouchableOpacity onPress={() => saveJob(item)}>
                  <FontAwesome name="bookmark-o" size={24} color="#FF007F" />
                </TouchableOpacity>
              </View>
              <Text style={styles.jobCompany}>{item.employer_name}</Text>
              <Text style={styles.jobLocation}>{item.job_location}</Text>

              <Text style={styles.jobDescription}>
                {item.job_description
                  ? item.job_description.length > 200
                    ? item.job_description.substring(0, 200) + "..."
                    : item.job_description
                  : "No description available."}
              </Text>

              <View style={styles.footerRow}>
                <TouchableOpacity
                  style={styles.applyButton}
                  onPress={() =>
                    applyNow(
                      item.job_apply_link ||
                        item.job_google_link ||
                        item.job_id_link
                    )
                  }
                >
                  <Text style={styles.applyButtonText}>Apply Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    height: "100%",
  },
  noJobsSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  noJobsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF007F",
    marginBottom: 10,
    textAlign: "center",
  },
  noJobsDescription: {
    fontSize: 16,
    color: "#cccccc",
    textAlign: "center",
  },
  jobCard: {
    backgroundColor: "#004080",
    borderRadius: 10,
    padding: 14,
    marginTop: 10,
    marginBottom: 6,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  jobTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    flex: 1,
    paddingRight: 10,
  },
  jobCompany: {
    color: "#ccc",
    fontSize: 14,
    marginBottom: 4,
  },
  jobLocation: {
    color: "#ccc",
    fontSize: 14,
    marginBottom: 6,
  },
  jobDescription: {
    color: "#ddd",
    fontSize: 13,
    marginBottom: 10,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "left",
  },
  applyButton: {
    backgroundColor: "#FF007F",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignItems: "center",
  },
  applyButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
