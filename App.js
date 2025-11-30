import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import ImageListScreen from "./src/screens/ImageListScreen";
import DetailFormScreen from "./src/screens/DetailFormScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Images" component={ImageListScreen} />
        <Stack.Screen name="Details" component={DetailFormScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
