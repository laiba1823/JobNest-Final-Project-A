import React, { createContext, useState, useContext, ReactNode } from "react";

// Define the types for the context
interface ContextType {
  store: Record<string, any>; // Store can hold any key-value pairs
  setItem: (key: string, value: any) => void;
  getItem: (key: string) => any;
  removeItem: (key: string) => void;
  setToken: (token: string) => void;
  removeToken: () => void;
  isLoggedIn: boolean;
}

// Create the context with an initial value
const Storecontext = createContext<ContextType | undefined>(undefined);

// Props for the StoreProvider component
interface StoreProviderProps {
  children: ReactNode;
}

// StoreProvider component
export const StoreProvider: React.FC<StoreProviderProps> = ({ children }) => {
  const [store, setStore] = useState<Record<string, any>>({});
  const [isLoggedIn, setLoggedIn] = useState<boolean>(false);

  // Function to set a value by key
  const setItem = (key: string, value: any) => {
    setStore((prevStore) => ({
      ...prevStore,
      [key]: value,
    }));
    // Optionally save to AsyncStorage or SecureStore
    // AsyncStorage.setItem(key, JSON.stringify(value));
  };

  const setToken = (token: string) => {
    setItem("token", token);
    setLoggedIn(true);
  };

  const removeToken = () => {
    removeItem("token");
    setLoggedIn(false);
  };
  // Function to get a value by key
  const getItem = (key: string): any => store[key];

  // Function to remove a key
  const removeItem = (key: string) => {
    setStore((prevStore) => {
      const updatedStore = { ...prevStore };
      delete updatedStore[key];
      return updatedStore;
    });
    // Optionally remove from AsyncStorage or SecureStore
    // AsyncStorage.removeItem(key);
  };

  return (
    <Storecontext.Provider
      value={{
        store,
        setItem,
        getItem,
        removeItem,
        setToken,
        removeToken,
        isLoggedIn,
      }}
    >
      {children}
    </Storecontext.Provider>
  );
};

// Custom hook for accessing the store context
export const useStore = (): ContextType => {
  const context = useContext(Storecontext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
