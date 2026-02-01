import React, { createContext, useState, ReactNode, useContext } from 'react';

type Measurement = {
  id: string;
  photoUri: string;
  height: number;
  chest: number;
  waist: number;
  hips: number;
  tailorId: string;
};

type Tailor = {
  id: string;
  name: string;
  shopName: string;
  rating: number;
  avatar?: string;
};

type AppContextType = {
  tailors: Tailor[];
  uploadedMeasurements: Measurement[];
  addMeasurement: (m: Measurement) => void;
};

const mockTailors: Tailor[] = [
  { id: '1', name: 'Alice', shopName: 'Alice Tailoring', rating: 4.8 },
  { id: '2', name: 'Bob', shopName: 'Bob’s Workshop', rating: 4.5 },
  { id: '3', name: 'Charlie', shopName: 'Charlie Stitch', rating: 4.2 },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [uploadedMeasurements, setUploadedMeasurements] = useState<Measurement[]>([]);

  const addMeasurement = (measurement: Measurement) => {
    setUploadedMeasurements((prev) => [...prev, measurement]);
  };

  return (
    <AppContext.Provider value={{ tailors: mockTailors, uploadedMeasurements, addMeasurement }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}
