import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TailorsListScreen from "../screens/TailorsListScreen";
import UploadBodySizeScreen from "../screens/UploadBodySizeScreen";
import ConfirmationScreen from "../screens/ConfirmationScreen";
import SignupScreen from "../screens/SignupScreen";
import LoginScreen from "../screens/LoginScreen";
import DashboardScreen from "../screens/DashboardScreen";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="TailorsList"
      screenOptions={{ headerShown: false }}
    >
      {/* Client Flow */}
      <Stack.Screen name="TailorsList" component={TailorsListScreen} />
      <Stack.Screen name="UploadBodySize" component={UploadBodySizeScreen} />
      <Stack.Screen name="Confirmation" component={ConfirmationScreen} />

      {/* Auth Flow */}
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
