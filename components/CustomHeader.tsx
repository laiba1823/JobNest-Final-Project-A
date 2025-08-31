import React, { useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getData } from "@/utils/storage";

interface CustomHeaderProps {
  navigation: any;
  showSearchBar?: boolean;
  showBackButton?: boolean;
  showSettingsIcon?: boolean;
  onSearch?: (text: string) => void;
}

const CustomHeader: React.FC<CustomHeaderProps> = ({
  navigation,
  showSearchBar = false,
  showBackButton = false,
  showSettingsIcon = false,
  onSearch,
}) => {
  const [token, setToken] = useState("");

  useEffect(() => {
    const getToken = async () => {
      const loginToken = await getData("token");
      loginToken && setToken(loginToken);
    };
    getToken();
  }, []);

  return (
    <View style={styles.headerContainer}>
      <View style={styles.leftContainer}>
        {showBackButton && (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.centerContainer}>
        {showSearchBar && (
          <TextInput
            style={styles.searchBar}
            placeholder="Search..."
            placeholderTextColor="#666"
            onChangeText={onSearch}
          />
        )}
      </View>

      <View style={styles.rightContainer}>
        {showSettingsIcon && (
          <TouchableOpacity onPress={() => navigation.navigate("AccountSetting")}>
            <Ionicons name="settings-outline" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 60,
    paddingHorizontal: 15,
    backgroundColor: "#003366",
    borderBottomWidth: 1,
    borderBottomColor: "#002244",
  },
  leftContainer: {
    flex: 1,
    alignItems: "flex-start",
  },
  centerContainer: {
    flex: 2,
    alignItems: "center",
  },
  rightContainer: {
    flex: 1,
    alignItems: "flex-end",
  },
  searchBar: {
    height: 40,
    width: "100%",
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 10,
  },
});

export default CustomHeader;
