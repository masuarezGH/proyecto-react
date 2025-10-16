import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HorariosScreen from "../screens/HorariosScreen";
import CalificacionesScreen from "../screens/CalificacionesScreen";

const Stack = createNativeStackNavigator();
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Horarios">
        <Stack.Screen
          name="Horarios"
          component={HorariosScreen}
          options={{ title: "Horarios" }}
        />
        <Stack.Screen
          name="Calificaciones"
          component={CalificacionesScreen}
          options={{ title: "Calificaciones" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
