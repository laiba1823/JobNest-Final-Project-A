import React from "react";
import { StyleSheet, View, Text, ScrollView } from "react-native";
import CustomHeader from "@/components/CustomHeader";
import { useNavigation } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

const advicePoints = [
  "Research average salaries for your role and location before applying.",
  "Customize your resume and cover letter for each job.",
  "Network actively through LinkedIn and industry events.",
  "Prepare well for interviews by practicing common questions.",
  "Keep upgrading your skills with online courses and certifications.",
];

export default function CareerAdviceScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <CustomHeader title="Career Advice" navigation={navigation} />

      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Salary Insights & Career Tips</Text>

        {advicePoints.map((point, index) => (
          <View key={index} style={styles.card}>
            <MaterialIcons name="lightbulb" size={28} color="#ffb300" />
            <Text style={styles.cardText}>{point}</Text>
          </View>
        ))}

        <Text style={styles.footerText}>
          For more detailed resources, visit trusted career advice websites or
          reach out to career counselors.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366", // dark navy blue background
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#fff", // white text for title
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff", // white background for card
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    alignItems: "center",
  },
  cardText: {
    fontSize: 16,
    color: "#333", // dark gray text inside cards
    marginLeft: 15,
    flex: 1,
  },
  footerText: {
    fontSize: 15,
    color: "#ffcccb", // light pink/red for footer text
    marginTop: 20,
    fontStyle: "italic",
    textAlign: "center",
  },
});
