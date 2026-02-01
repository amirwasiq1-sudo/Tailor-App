import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Platform,
  Linking,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAppContext } from "../context/AppContext";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const { setLoggedInUser, setUserId } = useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "All fields are required!");
      return;
    }

    // Mock login
    setLoggedInUser("tailor");
    setUserId("tailor-" + Date.now());
    navigation.replace("Dashboard");
  };

  const goToOnlineTailor = () => {
    if (Platform.OS === "web") {
      window.location.href = "http://localhost:8081/";
    } else {
      Linking.openURL("http://localhost:8081/");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Online Tailor Button */}
      <TouchableOpacity style={styles.onlineButton} onPress={goToOnlineTailor}>
        <Text style={styles.onlineButtonText}>Online Tailor</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Login</Text>
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>Don't have an account? Signup</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#F0F4F8" },
  onlineButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  onlineButtonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 16 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 30, color: "#FF6B6B" },
  input: { width: "100%", backgroundColor: "#fff", padding: 15, borderRadius: 12, marginBottom: 15, fontSize: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  button: { backgroundColor: "#FF6B6B", paddingVertical: 15, width: "100%", borderRadius: 30, alignItems: "center", marginBottom: 15 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  link: { color: "#4ECDC4", fontWeight: "bold", fontSize: 16, marginTop: 10 }
});
