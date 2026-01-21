import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CashFlowScreen from "@/screens/CashFlowScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type CashFlowStackParamList = {
  CashFlow: undefined;
};

const Stack = createNativeStackNavigator<CashFlowStackParamList>();

export default function CashFlowStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="CashFlow"
        component={CashFlowScreen}
        options={{
          headerTitle: "Cash Flow",
          headerTintColor: "#FFFFFF",
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
}
