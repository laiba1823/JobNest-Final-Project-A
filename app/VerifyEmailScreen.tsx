import React, { useState, useRef, useEffect } from "react";
import { NavigationProp, RouteProp } from "@react-navigation/native";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

type RootParamList = {
  index: undefined;
  CreateNewPasswordScreen: undefined;
};

type VerifyEmailScreenParams = {
  email: string;
};

const VerifyEmailScreen = () => {
  const [code, setCode] = useState(["", "", "", ""]);
  const [error, setError] = useState(false); // State to track input errors
  const navigation = useNavigation<NavigationProp<RootParamList>>();
  const route =
    useRoute<
      RouteProp<
        { VerifyEmailScreen: VerifyEmailScreenParams },
        "VerifyEmailScreen"
      >
    >();
  const { email } = route.params;

  const inputRefs: React.RefObject<TextInput>[] = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const maskEmail = (email: string): string => {
    const [name, domain] = email.split("@");
    const maskedName = name.length > 3 ? name.slice(0, 3) + "***" : "***";
    return `${maskedName}@${domain}`;
  };

  const handleInputChange = (value: string, index: number): void => {
    const newCode = [...code];
    newCode[index] = value;

    setCode(newCode);
    setError(false); // Reset error when user starts typing

    if (value && index < 3) {
      inputRefs[index + 1]?.current?.focus();
    } else if (!value && index > 0) {
      inputRefs[index - 1]?.current?.focus();
    }
  };

  const handleVerify = (): void => {
    const enteredCode = code.join("");

    if (enteredCode.length !== 4) {
      setError(true); // Show error for incomplete input
    } else {
      setError(false); // Clear error
      navigation.navigate("CreateNewPasswordScreen");
    }
  };

  useEffect(() => {
    if (navigation.setOptions) {
      navigation.setOptions({
        headerShown: false,
      });
    }
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify Your Email</Text>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📧</Text>
      </View>
      <Text style={styles.description}>
        Please Enter The 4 Digit Code Sent To {maskEmail(email)}
      </Text>
      <View style={styles.codeInputContainer}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={inputRefs[index]}
            style={[
              styles.codeInput,
              error && !code[index] ? { borderColor: "red" } : {}, // Highlight empty fields
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(value) => handleInputChange(value, index)}
          />
        ))}
      </View>
      {error && (
        <Text style={styles.errorText}>
          Please enter all 4 digits of the code.
        </Text>
      )}
      <TouchableOpacity style={styles.resendCodeButton}>
        <Text style={styles.resendCodeText}>Resend Code</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
        <Text style={styles.verifyButtonText}>Verify</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#003366",
  },
  iconContainer: {
    backgroundColor: "#003366",
    padding: 20,
    borderRadius: 50,
    marginBottom: 20,
  },
  icon: {
    fontSize: 30,
    color: "#FFFFFF",
  },
  description: {
    textAlign: "center",
    fontSize: 14,
    color: "#003366",
    marginBottom: 20,
  },
  codeInputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "50%",
    marginBottom: 10,
  },
  codeInput: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: "#003366",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 18,
    backgroundColor: "#F0F8FF",
    color: "#003366",
  },
  errorText: {
    color: "red",
    fontSize: 14,
    marginBottom: 10,
    textAlign: "center",
  },
  resendCodeButton: {
    marginBottom: 20,
  },
  resendCodeText: {
    color: "#003366",
    textDecorationLine: "underline",
  },
  verifyButton: {
    backgroundColor: "#003366",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  verifyButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default VerifyEmailScreen;
