import React from "react";
import { View, StyleSheet, Pressable } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { ChartColors, Spacing, BorderRadius } from "@/constants/theme";

interface LegendItem {
  label: string;
  value: number;
  color?: string;
}

interface CategoryLegendProps {
  data: LegendItem[];
  onItemPress?: (item: LegendItem, index: number) => void;
  showValues?: boolean;
  showPercentages?: boolean;
  horizontal?: boolean;
}

export function CategoryLegend({
  data,
  onItemPress,
  showValues = true,
  showPercentages = true,
  horizontal = false,
}: CategoryLegendProps) {
  const { theme } = useTheme();
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <View style={[styles.container, horizontal && styles.horizontal]}>
      {data.map((item, index) => {
        const color = item.color || ChartColors[index % ChartColors.length];
        const percent = total > 0 ? ((item.value / total) * 100).toFixed(1) : "0";

        return (
          <Pressable
            key={index}
            style={({ pressed }) => [
              styles.item,
              horizontal && styles.itemHorizontal,
              pressed && { opacity: 0.7 },
            ]}
            onPress={() => onItemPress?.(item, index)}
          >
            <View style={[styles.colorDot, { backgroundColor: color }]} />
            <View style={styles.labelContainer}>
              <ThemedText type="small" numberOfLines={1} style={styles.label}>
                {item.label}
              </ThemedText>
              {showPercentages && (
                <ThemedText
                  type="small"
                  style={{ color: theme.textSecondary }}
                >
                  {percent}%
                </ThemedText>
              )}
            </View>
            {showValues && (
              <ThemedText type="small" style={styles.value}>
                ${item.value.toLocaleString()}
              </ThemedText>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  horizontal: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.xs,
  },
  itemHorizontal: {
    width: "48%",
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
  },
  labelContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  label: {
    fontWeight: "500",
  },
  value: {
    fontWeight: "600",
  },
});
