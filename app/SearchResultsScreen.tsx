import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase.config";
import { useLocalSearchParams } from "expo-router"; // ✅ Correct hook for expo-router

type Job = {
  job_title: string;
  employer_name: string;
  job_location: string;
  job_description: string;
  job_apply_link: string;
};

const SearchResultScreen = () => {
  const { keywords, location } = useLocalSearchParams(); // ✅ Get route params

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);

    const position = String(keywords); // Type safety
    const city = String(location);
    const country = "pk";
    const date_posted = "all";
    const page = 1;
    const num_pages = 1;

    const apiKeys = [
      "4cb12a8120msh9c1540959aeccbap15dd1cjsn512573e883aa",
      "6b08cbf4camshb7b0dbeeef793c7p193edajsn7246191078b8",
    ];

    for (const apiKey of apiKeys) {
      const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(
        position + " jobs in " + city
      )}&page=${page}&num_pages=${num_pages}&country=${country}&date_posted=${date_posted}`;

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
          const results: Job[] = json.data || [];
          setJobs(results);
          setError(results.length ? "" : "No jobs found.");
          setLoading(false);
          return;
        } else {
          console.warn(`API key failed with status ${response.status}`);
        }
      } catch (err) {
        console.warn("API error:", err);
      }
    }

    setError("All API keys failed or no jobs found.");
    setJobs([]);
    setLoading(false);
  };

  const saveJob = async (job: Job) => {
    try {
      await addDoc(collection(db, "savedJobs"), job);
      Alert.alert("✅ Success", "Job saved successfully!");
    } catch (error: any) {
      Alert.alert("❌ Error", "Failed to save the job.");
      console.error("Firebase Save Error:", error?.message || error);
    }
  };

  const handleApply = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Error", "Invalid URL");
      }
    } catch (err) {
      Alert.alert("Error", "Unable to open the link");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Results for: {keywords} in {location}</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#fff" />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : (
        <ScrollView style={styles.resultsContainer}>
          {jobs.map((job, index) => (
            <View key={`${job.job_title}-${index}`} style={styles.jobCard}>
              <View style={styles.jobCardHeader}>
                <Text style={styles.jobTitle}>{job.job_title}</Text>
                <TouchableOpacity onPress={() => saveJob(job)}>
                  <Feather name="bookmark" size={24} color="#007bff" />
                </TouchableOpacity>
              </View>
              <Text>Company: {job.employer_name}</Text>
              <Text>Location: {job.job_location}</Text>
              <Text numberOfLines={3}>Description: {job.job_description}</Text>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={() => handleApply(job.job_apply_link)}
              >
                <Text style={styles.applyButtonText}>Apply Now</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 50,
    marginBottom: 15,
  },
  errorText: {
    color: "red",
    marginTop: 10,
  },
  resultsContainer: {
    marginTop: 10,
  },
  jobCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  jobCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  jobTitle: {
    fontWeight: "bold",
    fontSize: 16,
    flex: 1,
    paddingRight: 10,
  },
  applyButton: {
    backgroundColor: "#007bff",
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

export default SearchResultScreen;
