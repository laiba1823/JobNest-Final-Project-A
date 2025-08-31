import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import LoginRequired from "@/components/LoginRequired";
import { useStore } from "@/context/context";

export default function Profile() {
  const { isLoggedIn } = useStore();
  const [activeTab, setActiveTab] = useState("Suggested");
  const navigation = useNavigation();

  const renderTabContent = () => {
    if (activeTab === "Suggested") {
      return (
        <View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Let’s make sure employers can get in touch with you.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("PersonalDetailsScreen")}
            >
              <Text style={styles.cardLink}>Add personal details</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Update your profile picture</Text>
            <Text style={styles.cardDescription}>
              Add a professional profile picture to make a great first impression.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("ProfilePicture")}
            >
              <Text style={styles.cardLink}>Add profile picture</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    } else if (activeTab === "Languages") {
      return (
        <View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Languages</Text>
            <Text style={styles.cardDescription}>
              Add languages to appeal to more companies and employers.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("AddLanguageScreen")}
            >
              <Text style={styles.cardLink}>Add language</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    } else if (activeTab === "Education") {
      return (
        <View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Education</Text>
            <Text style={styles.cardDescription}>
              Add your education details to showcase your academic background.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("AddEducation")}
            >
              <Text style={styles.cardLink}>Add education</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Certificates</Text>
            <Text style={styles.cardDescription}>
              Highlight your achievements by adding certifications or courses.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("AddCertificate")}
            >
              <Text style={styles.cardLink}>Add certifications</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }
  };

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <LoginRequired
          title="Let's create profile"
          description="Please log in to access your profile"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{ paddingBottom: 30 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Tabs */}
          <View style={styles.tabContainer}>
            {["Suggested", "Languages", "Education"].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.tabButton,
                  activeTab === tab && styles.activeTabButton,
                ]}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab && styles.activeTabText,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Tab Content */}
          <View style={styles.contentContainer}>{renderTabContent()}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#003366" },

  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#003366",
    paddingTop: 0,
    borderBottomWidth: 1,
    borderBottomColor: "#002244",
  },
  tabButton: { 
    flex: 1, 
    paddingVertical: 12, 
    alignItems: "center" },
  activeTabButton: { 
    borderBottomWidth: 3, 
    borderBottomColor: "#FF007F" },

  tabText: { 
    fontSize: 14, 
    color: "#fff" },

  activeTabText: { 
    fontSize: 14, 
    fontWeight: "bold", 
    color: "#FF007F" },

  contentContainer: { 
    padding: 20 },

  card: {
    backgroundColor: "#004080",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 6,
  },
  
  cardDescription: {
    fontSize: 14,
    color: "#cccccc",
    marginBottom: 10,
  },
  cardLink: { fontSize: 14, color: "#FF007F", fontWeight: "bold" },
});
