import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { G, Path, Circle } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { ChartColors, Spacing } from "@/constants/theme";

interface DonutChartProps {
  data: { label: string; value: number; color?: string }[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerValue?: string;
}

export function DonutChart({
  data,
  size = 200,
  strokeWidth = 40,
  centerLabel,
  centerValue,
}: DonutChartProps) {
  const { theme } = useTheme();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let cumulativePercent = 0;

  const segments = data.map((item, index) => {
    const percent = total > 0 ? item.value / total : 0;
    const strokeDasharray = `${circumference * percent} ${circumference * (1 - percent)}`;
    const rotation = cumulativePercent * 360 - 90;
    cumulativePercent += percent;

    return {
      ...item,
      percent,
      strokeDasharray,
      rotation,
      color: item.color || ChartColors[index % ChartColors.length],
    };
  });

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={theme.backgroundSecondary}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <G>
          {segments.map((segment, index) => (
            <Circle
              key={index}
              cx={center}
              cy={center}
              r={radius}
              stroke={segment.color}
              strokeWidth={strokeWidth}
              strokeDasharray={segment.strokeDasharray}
              strokeLinecap="round"
              fill="none"
              transform={`rotate(${segment.rotation} ${center} ${center})`}
            />
          ))}
        </G>
      </Svg>
      {(centerLabel || centerValue) && (
        <View style={[styles.centerContent, { width: size, height: size }]}>
          {centerValue && (
            <ThemedText type="h2" style={styles.centerValue}>
              {centerValue}
            </ThemedText>
          )}
          {centerLabel && (
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {centerLabel}
            </ThemedText>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  centerContent: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  centerValue: {
    fontWeight: "700",
  },
});
