// HomeScreen.tsx
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Pressable,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { useNavigation } from "expo-router";
import LoginRequired from "@/components/LoginRequired";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "@/firebase.config";
import { onAuthStateChanged } from "firebase/auth";
import { useStore } from "@/context/context";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";

export default function HomeScreen() {
  const { isLoggedIn } = useStore();
  const [token, setToken] = useState<string | null>(null);
  const navigation = useNavigation();

  const [greeting, setGreeting] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [currentDay, setCurrentDay] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  const db = getFirestore();
  const authInstance = getAuth();

  const [recommendedJobs, setRecommendedJobs] = useState<any[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [profileIncomplete, setProfileIncomplete] = useState(false);

  useEffect(() => {
    const getToken = async () => {
      const loginToken = await AsyncStorage.getItem("token");
      if (loginToken) setToken(loginToken);
    };
    getToken();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userToken = user.uid;
        await AsyncStorage.setItem("token", userToken);
        setToken(userToken);
      } else {
        setToken(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchRecommendedJobs = async () => {
      try {
        const uid = authInstance.currentUser?.uid;
        if (!uid) return;

        const userDoc = await getDoc(doc(db, "users", uid));
        if (!userDoc.exists()) return;

        const userData = userDoc.data();
        const userLocation = userData.location;
        const userKeyword = userData.interestedField?.trim().toLowerCase();

        // ✅ Profile incomplete: jobs skip
        if (!userLocation || !userKeyword) {
          setProfileIncomplete(true);
          setRecommendedJobs([]);
          setLoadingJobs(false);
          return;
        }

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
              const results = json.data || [];
              setRecommendedJobs(results);
              setLoadingJobs(false);
              return;
            }
          } catch (err) {
            console.warn("API error:", err);
          }
        }

        setRecommendedJobs([]);
        setLoadingJobs(false);
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setLoadingJobs(false);
      }
    };

    fetchRecommendedJobs();
  }, []);

  const getCurrentDateTime = () => {
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const day = date.toLocaleString("en-us", { weekday: "long" });
    const dateString = date.toLocaleDateString("en-GB");
    setCurrentDay(day);
    setCurrentTime(
      `${hours % 12 || 12}:${minutes < 10 ? "0" : ""}${minutes} ${
        hours >= 12 ? "PM" : "AM"
      }`
    );
    setCurrentDate(dateString);
  };

  const getGreeting = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) return "Good Morning";
    if (currentHour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  useEffect(() => {
    getCurrentDateTime();
    setGreeting(getGreeting());
    const interval = setInterval(() => getCurrentDateTime(), 60000);
    return () => clearInterval(interval);
  }, []);

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <LoginRequired
          title="Manage your JobNest profile"
          description="View recommended jobs and save jobs."
          image={""}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#003366" }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}>
        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingText}>{greeting}</Text>
          <Text style={styles.dateTimeText}>
            {currentDay}, {currentDate} - {currentTime}
          </Text>
        </View>

        {/* Search Bar */}
        <Pressable
          style={styles.searchSection}
          onPress={() => navigation.navigate("SearchScreen" as never)}
        >
          <View style={styles.searchBar}>
            <TextInput
              placeholder="Start your job search"
              placeholderTextColor="#333"
              style={styles.searchInput}
              editable={false}
              pointerEvents="none"
            />
            <Text style={styles.searchIcon}>🔍</Text>
          </View>
        </Pressable>

        {/* Recommended Jobs */}
        <View style={styles.noJobsSection}>
          <Text style={styles.noJobsTitle}>Recommended Jobs</Text>
          {loadingJobs ? (
            <ActivityIndicator color="#fff" />
          ) : profileIncomplete ? (
            <Text style={styles.noJobsDescription}>
              Please complete your profile to see recommended jobs.
            </Text>
          ) : recommendedJobs.length === 0 ? (
            <Text style={styles.noJobsDescription}>
              No jobs found for your profile.
            </Text>
          ) : (
            <>
              {recommendedJobs.slice(0, 3).map((job, index) => (
                <View key={index} style={{ marginBottom: 15 }}>
                  <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
                    {job.job_title}
                  </Text>
                  <Text style={{ color: "#ccc", marginBottom: 4 }}>
                    {job.employer_name} - {job.job_location}
                  </Text>
                  <Text style={{ color: "#ccc", marginBottom: 6 }}>
                    {job.job_description
                      ? job.job_description.substring(0, 100) + "..."
                      : "No description available."}
                  </Text>
                </View>
              ))}
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate(
                    "recommended" as never,
                    { jobs: JSON.stringify(recommendedJobs) } as never
                  )
                }
              >
                <Text style={{ color: "#FF007F", fontWeight: "bold", marginTop: 10 }}>
                  See More
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Career Advice */}
        <View style={styles.careerAdviceSection}>
          <Text style={styles.careerAdviceText}>
            Want salary insights and free career resources?
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("CareerAdviceScreen" as never)}
          >
            <Text style={styles.exploreCareerAdviceText}>
              Explore Career Advice
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
  },
  greetingSection: {
    marginTop: 40,
    marginBottom: 20,
  },
  greetingText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ffffff",
  },
  dateTimeText: {
    fontSize: 14,
    color: "#ffffff",
    marginTop: 4,
  },
  searchSection: {
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  searchIcon: {
    fontSize: 20,
    color: "#333",
    marginLeft: 10,
  },
  noJobsSection: {
    backgroundColor: "#004080",
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
  },
  noJobsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
  },
  noJobsDescription: {
    fontSize: 14,
    color: "#e0e0e0",
  },
  careerAdviceSection: {
    backgroundColor: "#FF007F",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  careerAdviceText: {
    fontSize: 16,
    color: "#ffffff",
    marginBottom: 8,
  },
  exploreCareerAdviceText: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "bold",
  },
});
