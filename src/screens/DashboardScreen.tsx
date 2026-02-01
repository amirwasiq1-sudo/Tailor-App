import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  TextInput,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useAppContext, MeasurementType } from "../context/AppContext";
import { v4 as uuidv4 } from "uuid";

const { width } = Dimensions.get("window");

export default function DashboardScreen() {
  const { measurements, addMeasurement, userId } = useAppContext();

  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [height, setHeight] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [hip, setHip] = useState("");

  const handleAddClient = () => {
    if (!name || !phone || !height || !chest || !waist || !hip) {
      alert("Please fill all fields");
      return;
    }

    const newClient: MeasurementType = {
      id: uuidv4(),
      tailorId: userId || "unknown",
      userId: phone, // keep phone here
      name,          // store client name
      photoUri: "",
      height: Number(height),
      chest: Number(chest),
      waist: Number(waist),
      hip: Number(hip),
    };

    addMeasurement(newClient);
    setModalVisible(false);
    setName("");
    setPhone("");
    setHeight("");
    setChest("");
    setWaist("");
    setHip("");
  };

  const renderClient = ({ item }: { item: MeasurementType }) => (
    <View style={styles.clientCard}>
      <Text style={styles.clientName}>{item.name}</Text>
      <Text style={styles.clientPhone}>{item.userId}</Text>
      <Text>Height: {item.height} in</Text>
      <Text>Chest: {item.chest} in</Text>
      <Text>Waist: {item.waist} in</Text>
      <Text>Hip: {item.hip} in</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      {measurements.length > 0 ? (
        <FlatList
          data={measurements}
          keyExtractor={(item) => item.id}
          renderItem={renderClient}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      ) : (
        <Text style={{ marginTop: 20 }}>No clients yet. Add a new client below.</Text>
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addButtonText}>+ Add New Client</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.modalContainer}
        >
          <ScrollView contentContainerStyle={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Client</Text>

            <TextInput
              style={styles.input}
              placeholder="Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={phone}
              keyboardType="phone-pad"
              onChangeText={setPhone}
            />
            <TextInput
              style={styles.input}
              placeholder="Height (in)"
              value={height}
              keyboardType="numeric"
              onChangeText={setHeight}
            />
            <TextInput
              style={styles.input}
              placeholder="Chest (in)"
              value={chest}
              keyboardType="numeric"
              onChangeText={setChest}
            />
            <TextInput
              style={styles.input}
              placeholder="Waist (in)"
              value={waist}
              keyboardType="numeric"
              onChangeText={setWaist}
            />
            <TextInput
              style={styles.input}
              placeholder="Hip (in)"
              value={hip}
              keyboardType="numeric"
              onChangeText={setHip}
            />

            <TouchableOpacity style={styles.submitButton} onPress={handleAddClient}>
              <Text style={styles.submitButtonText}>Add Client</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.submitButton, { backgroundColor: "#aaa", marginTop: 10 }]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.submitButtonText}>Cancel</Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F6FA", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  clientCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  clientName: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  clientPhone: { fontSize: 14, color: "#555", marginBottom: 10 },
  addButton: {
    backgroundColor: "#4ECDC4",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },
  addButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },

  modalContainer: { flex: 1, justifyContent: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    width: width * 0.8,
    backgroundColor: "#F0F0F0",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  submitButton: {
    backgroundColor: "#FF6B6B",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 10,
    width: width * 0.8,
  },
  submitButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
