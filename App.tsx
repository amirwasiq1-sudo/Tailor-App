// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import { AppProvider } from './src/context/AppContext';

// Linking config for web support
const linking = {
  prefixes: ['http://localhost:8081'], // your web URL
  config: {
    screens: {
      TailorsList: '',
      UploadBodySize: 'upload-body-size',
      Confirmation: 'confirmation',
      Login: 'login',
      Signup: 'signup',
      Dashboard: 'dashboard',
    },
  },
};

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer linking={linking}>
        <RootNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}
