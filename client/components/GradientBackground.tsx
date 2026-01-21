import React, { ReactNode } from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface GradientBackgroundProps {
  children?: ReactNode;
  colors?: string[];
  style?: ViewStyle;
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export const GradientPresets = {
  peach: ["#FFD4C4", "#FFAB91", "#FF8A65"],
  peachLight: ["#FFF5F0", "#FFE8E0", "#FFD4C4"],
  coral: ["#FFAD9F", "#FFE0D9"],
  lavender: ["#E3C5FF", "#F5E8FF"],
  mint: ["#A8E6CF", "#D4F1E8"],
  sunset: ["#FFB299", "#FF9B7D", "#E6826A"],
};

export function GradientBackground({
  children,
  colors = GradientPresets.peach,
  style,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
}: GradientBackgroundProps) {
  return (
    <LinearGradient
      colors={colors}
      start={start}
      end={end}
      style={[styles.gradient, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});
