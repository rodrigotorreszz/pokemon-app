import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/HomeScreen";
import DetailScreen from "../screens/DetailScreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#FFCB05" },
        headerTintColor: "#3B4CCA",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Pokémon List" }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: "Detail Pokémon" }} />
    </Stack.Navigator>
  );
}
