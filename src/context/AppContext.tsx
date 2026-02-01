import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserType = "tailor" | "user" | null;

export type TailorType = {
  id: string;
  name: string;
  shopName: string;
  email: string;
};

export type MeasurementType = {
  id: string;
  tailorId: string; // Owner tailor ID
  userId: string;
  name: string;      // Client name
  phone: string;     // Client phone
  photoUri: string;
  height: number;
  chest: number;
  waist: number;
  hip: number;
};

type AppContextType = {
  loggedInUser: UserType;
  setLoggedInUser: (user: UserType) => void;
  userId: string | null;
  setUserId: (id: string) => void;
  tailors: TailorType[];
  measurements: MeasurementType[];
  addMeasurement: (m: MeasurementType) => void;
  getTailorMeasurements: () => MeasurementType[]; // NEW: Only this tailor's data
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [loggedInUser, setLoggedInUser] = useState<UserType>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [tailors] = useState<TailorType[]>([
    { id: "1", name: "Alice", shopName: "Alice Tailoring", email: "alice@mail.com" },
    { id: "2", name: "Bob", shopName: "Bob Workshop", email: "bob@mail.com" },
    { id: "3", name: "Charlie", shopName: "Charlie Stitch", email: "charlie@mail.com" },
  ]);

  const [measurements, setMeasurements] = useState<MeasurementType[]>([]);

  // Load measurements from storage
  useEffect(() => {
    const loadMeasurements = async () => {
      try {
        const saved = await AsyncStorage.getItem("@measurements");
        if (saved) setMeasurements(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to load measurements:", err);
      }
    };
    loadMeasurements();
  }, []);

  // Save measurements whenever they change
  useEffect(() => {
    const saveMeasurements = async () => {
      try {
        await AsyncStorage.setItem("@measurements", JSON.stringify(measurements));
      } catch (err) {
        console.error("Failed to save measurements:", err);
      }
    };
    saveMeasurements();
  }, [measurements]);

  const addMeasurement = (m: MeasurementType) => setMeasurements((prev) => [...prev, m]);

  // NEW: Return only measurements for the currently logged-in tailor
  const getTailorMeasurements = () => {
    if (!userId) return [];
    return measurements.filter((m) => m.tailorId === userId);
  };

  return (
    <AppContext.Provider
      value={{
        loggedInUser,
        setLoggedInUser,
        userId,
        setUserId,
        tailors,
        measurements,
        addMeasurement,
        getTailorMeasurements,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used inside AppProvider");
  return context;
}
