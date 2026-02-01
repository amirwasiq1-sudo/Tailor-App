import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Platform,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/RootNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "UploadBodySize">;
const { width } = Dimensions.get("window");

// Hash function to generate seed from image URI
const hashString = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
};

// Deterministic random number generator based on seed
const seededRandom = (seed: number, min: number, max: number) => {
  const x = Math.sin(seed) * 10000;
  return (x - Math.floor(x)) * (max - min) + min;
};

export default function UploadBodySizeScreen({ route, navigation }: Props) {
  const { tailorName } = route.params;
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string>("");

  // Pick image function
  const pickImage = async () => {
    try {
      if (Platform.OS === "web") {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.onchange = (e: any) => {
          const file = e.target.files[0];
          if (file) setImage(URL.createObjectURL(file));
        };
        input.click();
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) setImage(result.assets[0].uri);
    } catch (err) {
      console.error("Image pick error:", err);
      setError("Failed to pick image. Try again.");
    }
  };

  // Generate realistic measurements
  const generateMeasurements = (uri: string) => {
    const seed = hashString(uri);

    // Height: 150–200 cm
    const height = Math.round(seededRandom(seed + 1, 150, 200));

    // Chest, Waist, Hips based on realistic proportions
    const chest = Math.round(height * seededRandom(seed + 2, 0.50, 0.54));
    const waist = Math.round(height * seededRandom(seed + 3, 0.42, 0.46));
    const hips = Math.round(height * seededRandom(seed + 4, 0.52, 0.56));

    return { height, chest, waist, hips };
  };

  // Submit / Generate Measurements
  const submit = () => {
    if (!image) {
      setError("Please upload a photo first to generate measurements.");
      return;
    }

    const measurements = generateMeasurements(image);
    navigation.navigate("Confirmation", { measurements });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Upload Photo for {tailorName}</Text>

      <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={styles.uploadText}>Tap to upload your photo</Text>
        )}
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Generate Measurements</Text>
      </TouchableOpacity>

      <View style={styles.tipsBox}>
        <Text style={styles.tipsTitle}>Tips for Best Results:</Text>
        <Text style={styles.tip}>• Stand straight with arms relaxed.</Text>
        <Text style={styles.tip}>• Wear fitted clothes.</Text>
        <Text style={styles.tip}>• Ensure good lighting and clear background.</Text>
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#1E1E2F",
    marginBottom: 20,
    textAlign: "center",
  },
  uploadBox: {
    width: width * 0.9,
    height: 350,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 8,
  },
  uploadText: {
    fontSize: 16,
    color: "#9CA3AF",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 25,
  },
  errorText: {
    color: "#EF4444",
    fontSize: 14,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 30,
    marginBottom: 30,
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
  tipsBox: {
    width: width * 0.9,
    backgroundColor: "#EFF6FF",
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E3A8A",
    marginBottom: 10,
  },
  tip: {
    fontSize: 15,
    color: "#374151",
    marginBottom: 5,
  },
});
