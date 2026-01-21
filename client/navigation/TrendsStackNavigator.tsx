import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TrendsScreen from "@/screens/TrendsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type TrendsStackParamList = {
  Trends: undefined;
};

const Stack = createNativeStackNavigator<TrendsStackParamList>();

export default function TrendsStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Trends"
        component={TrendsScreen}
        options={{
          headerTitle: "Trends",
          headerTintColor: "#FFFFFF",
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
}
