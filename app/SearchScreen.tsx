import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

const SearchScreen: React.FC = () => {
  const [keywords, setKeywords] = useState("");
  const [location, setLocation] = useState("");
  const [keywordError, setKeywordError] = useState("");
  const [locationError, setLocationError] = useState("");

  const router = useRouter();

  const isCityLike = (text: string) => {
    const cityKeywords = ["lahore", "karachi", "islamabad", "multan", "peshawar"];
    return cityKeywords.some((city) => text.toLowerCase().includes(city));
  };

  const handleSearch = () => {
    let valid = true;

    if (!keywords.trim()) {
      setKeywordError("Please enter a job title.");
      valid = false;
    } else if (isCityLike(keywords)) {
      setKeywordError("This looks like a city. Please enter a job title.");
      valid = false;
    } else {
      setKeywordError("");
    }

    if (!location.trim()) {
      setLocationError("Please enter a city or region.");
      valid = false;
    } else {
      setLocationError("");
    }

    if (!valid) return;

    router.push({
      pathname: "/SearchResultsScreen",
      params: {
        keywords,
        location,
      },
    });
  };

  const handleClear = () => {
    setKeywords("");
    setLocation("");
    setKeywordError("");
    setLocationError("");
  };

  return (
    <View style={styles.container}>
      {/* Header with Clear All */}
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Search Jobs</Text>
        <TouchableOpacity onPress={handleClear}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>What (Job Title)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter keyword"
        value={keywords}
        onChangeText={(text) => {
          setKeywords(text);
          if (text.trim()) setKeywordError("");
        }}
      />
      {keywordError ? <Text style={styles.error}>{keywordError}</Text> : null}

      <Text style={styles.label}>Where (City or Region)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter city or region"
        value={location}
        onChangeText={(text) => {
          setLocation(text);
          if (text.trim()) setLocationError("");
        }}
      />
      {locationError ? <Text style={styles.error}>{locationError}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Search Jobs</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    padding: 14,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
     marginTop: 40,
    marginBottom: 10,
  },
  screenTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "white",
  },
  clearText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "white",
  },
  label: {
    color: "white",
    fontSize: 12,
    marginBottom: 5,
  },
  input: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
    fontSize: 14,
    color: "#333",
  },
  error: {
    color: "#ffcccb",
    marginBottom: 10,
    fontSize: 13,
  },
  button: {
    backgroundColor: "#FF007F",
    borderRadius: 8,
    padding: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "bold",
  },
});

export default SearchScreen;
