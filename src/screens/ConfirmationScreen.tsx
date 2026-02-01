import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Confirmation">;
const { width } = Dimensions.get("window");

export default function ConfirmationScreen({ route, navigation }: Props) {
  const { measurements } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Measurements</Text>

      {Object.entries(measurements).map(([key, value]) => (
        <View key={key} style={styles.card}>
          <Text style={styles.measurementName}>{key.toUpperCase()}</Text>
          <Text style={styles.measurementValue}>{value} inches</Text>
        </View>
      ))}

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#4F46E5" }]}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.buttonText}>Done</Text>
      </TouchableOpacity>

      <View style={styles.notesBox}>
        <Text style={styles.notesTitle}>Notes:</Text>
        <Text style={styles.note}>
          • Measurements are approximate. For best fit, consult your tailor.
        </Text>
        <Text style={styles.note}>
          • You can re-upload your photo to get updated measurements.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E1E2F",
    marginBottom: 30,
    textAlign: "center",
  },
  card: {
    width: width * 0.9,
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 25,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 6,
    alignItems: "center",
  },
  measurementName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4B5563",
    marginBottom: 8,
  },
  measurementValue: {
    fontSize: 18,
    color: "#111827",
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 30,
    marginTop: 20,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  notesBox: {
    width: width * 0.9,
    backgroundColor: "#EFF6FF",
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  notesTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E3A8A",
    marginBottom: 10,
  },
  note: {
    fontSize: 15,
    color: "#374151",
    marginBottom: 5,
  },
});
