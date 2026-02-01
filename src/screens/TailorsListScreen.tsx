import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAppContext } from "../context/AppContext";

type Props = NativeStackScreenProps<RootStackParamList, "TailorsList">;

export default function TailorsListScreen({ navigation }: Props) {
  const { tailors } = useAppContext();

  const renderTailor = ({ item }: { item: typeof tailors[0] }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("UploadBodySize", { tailorName: item.name })}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.shop}>{item.shopName}</Text>
      <Text style={styles.email}>{item.email}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>✂️ TailorPro</Text>
        <View style={styles.authButtons}>
          <TouchableOpacity
            style={styles.authButton}
            onPress={() => navigation.navigate("Signup")}
          >
            <Text style={styles.authButtonText}>Signup</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.authButton}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.authButtonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.title}>Available Tailors</Text>

      <FlatList
        data={tailors}
        keyExtractor={(item) => item.id}
        renderItem={renderTailor}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F4F8" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  logo: { fontSize: 24, fontWeight: "bold", color: "#FF6B6B" },
  authButtons: { flexDirection: "row" },
  authButton: {
    backgroundColor: "#4ECDC4",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginLeft: 10,
  },
  authButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginLeft: 20, marginTop: 20, marginBottom: 10, color: "#333" },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  name: { fontSize: 18, fontWeight: "bold", color: "#FF6B6B" },
  shop: { fontSize: 16, color: "#333", marginTop: 5 },
  email: { fontSize: 14, color: "#777", marginTop: 3 },
});
