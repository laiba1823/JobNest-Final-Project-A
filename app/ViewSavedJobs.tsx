import React from "react";
import { View, StyleSheet, Text, FlatList, Animated } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function ViewSavedJobs() {
  // Dummy job data
  const savedJobs = [
    {
      id: "1",
      title: "Software Engineer",
      company: "TechCorp",
      location: "San Francisco, CA",
      date: "2024-12-25",
    },
    {
      id: "2",
      title: "Product Manager",
      company: "Innovate Inc.",
      location: "New York, NY",
      date: "2024-12-20",
    },
    {
      id: "3",
      title: "UI/UX Designer",
      company: "Creative Studio",
      location: "Los Angeles, CA",
      date: "2024-12-15",
    },
    // Add more dummy jobs as needed
  ];

  const renderJobItem = ({ item }) => (
    <Animated.View style={[styles.jobItem, styles.shadow]}>
      <Icon name="work" size={24} color="#003366" />
      <View style={styles.jobDetails}>
        <Text style={styles.jobTitle}>{item.title}</Text>
        <Text style={styles.jobCompany}>{item.company}</Text>
        <Text style={styles.jobLocation}>{item.location}</Text>
        <Text style={styles.jobDate}>{item.date}</Text>
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={savedJobs}
        renderItem={renderJobItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8", paddingHorizontal: 15 },
  jobItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  jobDetails: { marginLeft: 10 },
  jobTitle: { fontSize: 16, fontWeight: "bold", color: "#000" },
  jobCompany: { fontSize: 14, color: "#666" },
  jobLocation: { fontSize: 14, color: "#666" },
  jobDate: { fontSize: 12, color: "#999" },
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
});
