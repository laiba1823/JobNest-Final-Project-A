// import AsyncStorage from "@react-native-async-storage/async-storage";

// export const saveData = async (key, value) => {
//   try {
//     await AsyncStorage.setItem(key, value);
//   } catch (e) {
//     console.error("Failed to save data", e);
//   }
// };

// export const getData = async (key) => {
//   try {
//     const value = AsyncStorage.getItem(key);
//     console.log("Retrieved value:", value);
//     return value;
//   } catch (e) {
//     console.error("Failed to fetch data", e);
//   }
// };

// export const removeItem = async (key) => {
//   try {
//     const value = await AsyncStorage.removeItem(key);
//     console.log("Retrieved value:", value);
//   } catch (e) {
//     console.error("Failed to fetch data", e);
//   }
// };
// export const clearAllData = async () => {
//   try {
//     await AsyncStorage.clear();
//     console.log("All data cleared");
//   } catch (e) {
//     console.error("Failed to clear data", e);
//   }
// };

import AsyncStorage from "@react-native-async-storage/async-storage";

const isWeb = typeof window !== "undefined";

const NoopStorage = {
  getItem: async () => null,
  setItem: async () => {},
  removeItem: async () => {},
  clear: async () => {},
};

// Use `AsyncStorage` for React Native and `NoopStorage` for SSR or unsupported environments
const Storage = isWeb ? AsyncStorage : NoopStorage;

export const saveData = async (key, value) => {
  try {
    await Storage.setItem(key, value);
    console.log(`Data saved: { key: ${key}, value: ${value} }`);
  } catch (e) {
    console.error("Failed to save data", e);
  }
};

export const getData = async (key) => {
  try {
    const value = await Storage.getItem(key);
    console.log(`Retrieved value for key "${key}":`, value);
    return value;
  } catch (e) {
    console.error("Failed to fetch data", e);
  }
};

export const removeItem = async (key) => {
  try {
    await Storage.removeItem(key);
    console.log(`Removed item with key "${key}"`);
  } catch (e) {
    console.error("Failed to remove data", e);
  }
};

export const clearAllData = async () => {
  try {
    await Storage.clear();
    console.log("All data cleared");
  } catch (e) {
    console.error("Failed to clear data", e);
  }
};
