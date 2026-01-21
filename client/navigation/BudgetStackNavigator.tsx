import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import StatsScreen from "@/screens/StatsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type BudgetStackParamList = {
  Stats: undefined;
};

const Stack = createNativeStackNavigator<BudgetStackParamList>();

export default function BudgetStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          headerTitle: "Stats",
          headerTintColor: "#FFFFFF",
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
}
